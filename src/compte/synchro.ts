// Synchro avec le compte : la progression dans les deux sens, entre l'appareil et la base
// en ligne (Firestore).
//
// Fonctionnement :
//   - l'appareil garde toujours sa copie (localStorage) : l'appli marche hors ligne ;
//   - à chaque synchro, on lit la copie en ligne, on FUSIONNE avec celle de l'appareil,
//     puis on enregistre le résultat des deux côtés (rien n'est perdu) ;
//   - on synchronise : à la connexion, à l'ouverture de l'appli, après chaque changement
//     (regroupés), quand on revient dans l'appli et quand le réseau revient.
//
// Règles de fusion :
//   - kana : on additionne (voir fusionnerProgressions dans progression.ts) ;
//   - flashcards : meilleure carte par mot, thèmes de la copie la plus récente (fusionnerVocab) ;
//   - série de jours : on additionne les jours (fusionnerActivite) ;
//   - démarches cochées et profil : la copie modifiée le plus récemment gagne ;
//   - premier lien d'un appareil avec le compte : le profil en ligne gagne,
//     et les démarches cochées des deux côtés s'additionnent.
//
// Ce fichier ne charge Firebase que si quelqu'un est connecté.
// On utilise « Firestore Lite » : plus léger, il suffit pour lire et écrire un document.

import type { Firestore } from 'firebase/firestore/lite'
import { fusionnerActivite } from '../activite'
import { commeVocab, fusionnerVocab } from '../flashcards'
import { commeProgression, fusionnerProgressions } from '../progression'
import { EMULATEURS, chargerAuth } from './compte'
import {
  BLOCS,
  CLES_SYNCHRO,
  CLE_EN_ATTENTE,
  EVENEMENT_MODIFICATION,
  enregistrerDates,
  lireDates,
  type Bloc,
  type Dates,
} from './modifications'

const CLE_DERNIERE = 'pvt.synchro.derniere' // date de la dernière synchro réussie
const CLE_LIE_A = 'pvt.synchro.lieA' // identifiant du compte avec lequel cet appareil est déjà synchronisé

export const EVENEMENT_ETAT = 'pvt:synchro-etat'
export const EVENEMENT_DONNEES_RECUES = 'pvt:donnees-recues'

const ATTENTE_MS = 1500 // on regroupe les changements faits en moins d'1,5 s
const PAUSE_RETOUR_MS = 30_000 // en revenant dans l'appli, au plus une synchro toutes les 30 s
const ECHEC_MIN_MS = 15_000 // après un échec, on réessaie dans 15 s…
const ECHEC_MAX_MS = 5 * 60_000 // … puis de plus en plus tard, jusqu'à 5 min

type Outils = {
  db: Firestore
  mod: typeof import('firebase/firestore/lite')
}

type Donnees = Record<Bloc, unknown>

let outils: Promise<Outils> | null = null
let uid: string | null = null
let minuteur: ReturnType<typeof setTimeout> | undefined
let enCours = false
let ecouteursPoses = false
let derniereTentative = 0
let delaiEchec = 0 // 0 = la dernière synchro a réussi

function chargerFirestore(): Promise<Outils> {
  if (!outils) {
    outils = (async () => {
      const [{ auth }, mod] = await Promise.all([chargerAuth(), import('firebase/firestore/lite')])
      const db = mod.getFirestore(auth.app)
      if (EMULATEURS) mod.connectFirestoreEmulator(db, '127.0.0.1', 8080)
      return { db, mod }
    })()
    outils.catch(() => {
      outils = null
    })
  }
  return outils
}

// ---- Petits outils de stockage ----

function lire(cle: string): string | null {
  try {
    return localStorage.getItem(cle)
  } catch {
    return null
  }
}

function ecrire(cle: string, valeur: string | null): void {
  try {
    if (valeur === null) localStorage.removeItem(cle)
    else localStorage.setItem(cle, valeur)
  } catch {
    // stockage indisponible
  }
}

function lireJson(cle: string): unknown {
  try {
    const brut = lire(cle)
    return brut ? JSON.parse(brut) : null
  } catch {
    return null
  }
}

function enAttente(): boolean {
  return lire(CLE_EN_ATTENTE) === '1'
}

function prevenirChangementEtat() {
  window.dispatchEvent(new Event(EVENEMENT_ETAT))
}

// ---- Fusion ----

function etapesFaites(x: unknown): string[] {
  const f = (x as { faites?: unknown } | null)?.faites
  return Array.isArray(f) ? f.filter((e): e is string => typeof e === 'string') : []
}

function estProfil(x: unknown): boolean {
  return (x as { version?: unknown } | null)?.version === 1
}

function fusionner(
  local: Donnees,
  datesLocales: Dates,
  enLigne: Donnees,
  datesEnLigne: Dates,
  premierLien: boolean,
): Donnees {
  const plusRecentEnLigne = (b: Bloc) => (datesEnLigne[b] ?? 0) > (datesLocales[b] ?? 0)

  // Profil
  let profil: unknown
  if (!estProfil(enLigne.profil)) profil = local.profil
  else if (!estProfil(local.profil)) profil = enLigne.profil
  else if (premierLien) profil = enLigne.profil
  else profil = plusRecentEnLigne('profil') ? enLigne.profil : local.profil

  // Démarches cochées
  let arrivee: unknown
  if (enLigne.arrivee === null) arrivee = local.arrivee
  else if (local.arrivee === null) arrivee = enLigne.arrivee
  else if (premierLien) {
    arrivee = {
      faites: [...new Set([...etapesFaites(local.arrivee), ...etapesFaites(enLigne.arrivee)])],
    }
  } else arrivee = plusRecentEnLigne('arrivee') ? enLigne.arrivee : local.arrivee

  // Kana
  const kana = fusionnerProgressions(
    commeProgression(local.kana),
    commeProgression(enLigne.kana),
    plusRecentEnLigne('kana'),
  )

  // Flashcards du vocabulaire
  const vocabulaire = fusionnerVocab(
    commeVocab(local.vocabulaire),
    commeVocab(enLigne.vocabulaire),
    plusRecentEnLigne('vocabulaire'),
    premierLien,
  )

  // Série de jours
  const activite = fusionnerActivite(local.activite, enLigne.activite)

  return {
    profil: profil ?? null,
    kana: kana ?? null,
    arrivee: arrivee ?? null,
    vocabulaire: vocabulaire ?? null,
    activite,
  }
}

// ---- Synchro ----

function avecLimite<T>(ms: number, promesse: Promise<T>): Promise<T> {
  let minuterie: ReturnType<typeof setTimeout> | undefined
  const limite = new Promise<never>((_, refuser) => {
    minuterie = setTimeout(() => refuser(new Error('Pas de réponse de Firebase')), ms)
  })
  return Promise.race([promesse, limite]).finally(() => clearTimeout(minuterie))
}

async function synchroniser(): Promise<void> {
  if (!uid || enCours) return
  if (!navigator.onLine) return // on réessaiera à l'événement « online »
  enCours = true
  derniereTentative = Date.now()
  const pourQui = uid
  try {
    const { db, mod } = await chargerFirestore()
    const ref = mod.doc(db, 'utilisateurs', pourQui)

    // On retire le drapeau AVANT de lire : un changement fait pendant la synchro le remettra.
    ecrire(CLE_EN_ATTENTE, null)
    const local = Object.fromEntries(BLOCS.map((b) => [b, lireJson(CLES_SYNCHRO[b])])) as Donnees
    const datesLocales = lireDates()
    const premierLien = lire(CLE_LIE_A) !== pourQui

    // Transaction : lire puis écrire d'un seul coup, même si un autre appareil écrit en même temps.
    // Limite de 30 s : si Firebase ne répond jamais, on abandonne et on réessaiera plus tard
    // (sinon la synchro resterait bloquée jusqu'au redémarrage de l'appli).
    const { resultat, dates } = await avecLimite(
      30_000,
      mod.runTransaction(db, async (tx) => {
        const doc = await tx.get(ref)
        let resultat = local
        let dates: Dates = datesLocales
        if (doc.exists()) {
          const d = doc.data()
          const enLigne = Object.fromEntries(BLOCS.map((b) => [b, d[b] ?? null])) as Donnees
          const datesEnLigne: Dates = d.dates && typeof d.dates === 'object' ? d.dates : {}
          resultat = fusionner(local, datesLocales, enLigne, datesEnLigne, premierLien)
          dates = {}
          for (const b of BLOCS) dates[b] = Math.max(datesLocales[b] ?? 0, datesEnLigne[b] ?? 0)
        }
        tx.set(ref, {
          version: 1,
          ...resultat,
          dates,
          misAJourLe: mod.serverTimestamp(),
        })
        return { resultat, dates }
      }),
    )

    // Si quelque chose a changé sur l'appareil pendant la synchro, on n'écrase rien :
    // une nouvelle synchro va refusionner.
    if (!enAttente()) {
      let recu = false
      for (const b of BLOCS) {
        const nouveau = resultat[b] === null ? null : JSON.stringify(resultat[b])
        if (nouveau !== null && nouveau !== JSON.stringify(local[b])) {
          ecrire(CLES_SYNCHRO[b], nouveau)
          recu = true
        }
      }
      enregistrerDates(dates)
      ecrire(CLE_LIE_A, pourQui)
      if (recu) window.dispatchEvent(new Event(EVENEMENT_DONNEES_RECUES))
    }
    ecrire(CLE_DERNIERE, new Date().toISOString())
    delaiEchec = 0
  } catch (e) {
    // Échec (réseau coupé, règles…) : on garde « à envoyer » pour réessayer plus tard.
    ecrire(CLE_EN_ATTENTE, '1')
    delaiEchec = delaiEchec ? Math.min(delaiEchec * 2, ECHEC_MAX_MS) : ECHEC_MIN_MS
    console.warn(`Synchro impossible pour le moment, nouvel essai dans ${delaiEchec / 1000} s`, e)
  } finally {
    enCours = false
    prevenirChangementEtat()
    // Si quelque chose a changé pendant la synchro, on recommence.
    if (uid && enAttente() && navigator.onLine) planifier(delaiEchec || ATTENTE_MS)
  }
}

function planifier(delai = ATTENTE_MS) {
  clearTimeout(minuteur)
  minuteur = setTimeout(synchroniser, delai)
}

function poserEcouteurs() {
  if (ecouteursPoses) return
  ecouteursPoses = true
  window.addEventListener(EVENEMENT_MODIFICATION, () => {
    prevenirChangementEtat()
    if (uid) planifier()
  })
  window.addEventListener('online', () => {
    if (uid) planifier()
  })
  document.addEventListener('visibilitychange', () => {
    if (!uid) return
    if (document.visibilityState === 'hidden') {
      // On quitte l'appli : on envoie tout de suite ce qui reste.
      if (enAttente()) {
        clearTimeout(minuteur)
        void synchroniser()
      }
    } else if (Date.now() - derniereTentative > PAUSE_RETOUR_MS) {
      // On revient dans l'appli : on récupère ce qui a pu changer sur un autre appareil.
      planifier()
    }
  })
}

// Appelé quand quelqu'un se connecte (ou à l'ouverture de l'appli, s'il était déjà connecté).
export function surConnexion(id: string): void {
  poserEcouteurs()
  uid = id
  delaiEchec = 0
  planifier()
}

export function surDeconnexion(): void {
  uid = null
  clearTimeout(minuteur)
  ecrire(CLE_DERNIERE, null)
  ecrire(CLE_EN_ATTENTE, null)
  prevenirChangementEtat()
}

export type EtatSynchro =
  { statut: 'a-envoyer'; horsLigne: boolean } | { statut: 'a-jour'; derniere: Date | null }

export function lireEtatSynchro(): EtatSynchro {
  if (enAttente()) return { statut: 'a-envoyer', horsLigne: !navigator.onLine }
  const brut = lire(CLE_DERNIERE)
  return { statut: 'a-jour', derniere: brut ? new Date(brut) : null }
}
