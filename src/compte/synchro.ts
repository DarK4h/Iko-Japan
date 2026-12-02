// Synchro avec le compte : envoie la progression dans la base en ligne (Firestore).
//
// Fonctionnement :
//   - l'appareil garde toujours sa copie (localStorage) : l'appli marche hors ligne ;
//   - à chaque changement, on attend un peu (pour regrouper), puis on envoie tout en ligne ;
//   - sans réseau, on note « à envoyer » et on réessaie dès que le réseau revient.
//
// Ce fichier n'est chargé que si quelqu'un est connecté.
// On utilise « Firestore Lite » : plus léger, il suffit pour lire et écrire un document.

import type { Firestore } from 'firebase/firestore/lite'
import { chargerAuth } from './compte'
import { CLES_SYNCHRO, CLE_EN_ATTENTE, EVENEMENT_MODIFICATION } from './modifications'

const CLE_DERNIERE = 'pvt.synchro.derniere' // date du dernier envoi réussi
export const EVENEMENT_ETAT = 'pvt:synchro-etat'

const ATTENTE_MS = 1500 // on regroupe les changements faits en moins d'1,5 s

type Outils = {
  db: Firestore
  mod: typeof import('firebase/firestore/lite')
}

let outils: Promise<Outils> | null = null
let uid: string | null = null
let minuteur: ReturnType<typeof setTimeout> | undefined
let envoiEnCours = false
let ecouteursPoses = false

function chargerFirestore(): Promise<Outils> {
  if (!outils) {
    outils = (async () => {
      const [{ auth }, mod] = await Promise.all([chargerAuth(), import('firebase/firestore/lite')])
      return { db: mod.getFirestore(auth.app), mod }
    })()
    outils.catch(() => {
      outils = null
    })
  }
  return outils
}

function lireJson(cle: string): unknown {
  try {
    const brut = localStorage.getItem(cle)
    return brut ? JSON.parse(brut) : null
  } catch {
    return null
  }
}

function enAttente(): boolean {
  try {
    return localStorage.getItem(CLE_EN_ATTENTE) === '1'
  } catch {
    return false
  }
}

function prevenirChangementEtat() {
  window.dispatchEvent(new Event(EVENEMENT_ETAT))
}

// Envoie toutes les données synchronisées en une fois (un seul document par personne).
async function envoyer(): Promise<void> {
  if (!uid || envoiEnCours) return
  if (!navigator.onLine) return // on réessaiera à l'événement « online »
  envoiEnCours = true
  const pourQui = uid
  try {
    const { db, mod } = await chargerFirestore()
    // On retire le drapeau AVANT de lire : un changement fait pendant l'envoi le remettra.
    localStorage.removeItem(CLE_EN_ATTENTE)
    await mod.setDoc(mod.doc(db, 'utilisateurs', pourQui), {
      version: 1,
      profil: lireJson(CLES_SYNCHRO.profil),
      kana: lireJson(CLES_SYNCHRO.kana),
      arrivee: lireJson(CLES_SYNCHRO.arrivee),
      misAJourLe: mod.serverTimestamp(),
    })
    localStorage.setItem(CLE_DERNIERE, new Date().toISOString())
  } catch (e) {
    // Échec (réseau coupé, règles…) : on garde « à envoyer » pour réessayer plus tard.
    try {
      localStorage.setItem(CLE_EN_ATTENTE, '1')
    } catch {
      // rien
    }
    console.warn('Synchro : envoi impossible pour le moment', e)
  } finally {
    envoiEnCours = false
    prevenirChangementEtat()
    // Si quelque chose a changé pendant l'envoi, on renvoie.
    if (uid && enAttente() && navigator.onLine) planifierEnvoi()
  }
}

function planifierEnvoi() {
  clearTimeout(minuteur)
  minuteur = setTimeout(envoyer, ATTENTE_MS)
}

function poserEcouteurs() {
  if (ecouteursPoses) return
  ecouteursPoses = true
  window.addEventListener(EVENEMENT_MODIFICATION, () => {
    prevenirChangementEtat()
    if (uid) planifierEnvoi()
  })
  window.addEventListener('online', () => {
    if (uid && enAttente()) planifierEnvoi()
  })
  // Quand on quitte l'appli (ou change d'onglet), on envoie tout de suite ce qui reste.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && uid && enAttente()) {
      clearTimeout(minuteur)
      void envoyer()
    }
  })
}

// Appelé quand quelqu'un se connecte (ou à l'ouverture de l'appli, s'il était déjà connecté).
export function surConnexion(id: string): void {
  poserEcouteurs()
  const nouveau = uid !== id
  uid = id
  // Étape J2 : on envoie la copie de l'appareil. (La fusion entre appareils arrive à l'étape J3.)
  if (nouveau || enAttente()) planifierEnvoi()
}

export function surDeconnexion(): void {
  uid = null
  clearTimeout(minuteur)
  try {
    localStorage.removeItem(CLE_DERNIERE)
    localStorage.removeItem(CLE_EN_ATTENTE)
  } catch {
    // rien
  }
  prevenirChangementEtat()
}

export type EtatSynchro =
  | { statut: 'a-envoyer'; horsLigne: boolean }
  | { statut: 'a-jour'; derniere: Date | null }

export function lireEtatSynchro(): EtatSynchro {
  if (enAttente()) return { statut: 'a-envoyer', horsLigne: !navigator.onLine }
  let derniere: Date | null = null
  try {
    const brut = localStorage.getItem(CLE_DERNIERE)
    if (brut) derniere = new Date(brut)
  } catch {
    // rien
  }
  return { statut: 'a-jour', derniere }
}
