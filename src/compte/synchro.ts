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
//   - démarches cochées, dossier PVT et profil : la copie modifiée le plus récemment gagne ;
//   - premier lien d'un appareil avec le compte : le profil en ligne gagne,
//     et les démarches cochées des deux côtés s'additionnent.
//
// Ce fichier ne charge Firebase que si quelqu'un est connecté.
// On utilise « Firestore Lite » : plus léger, il suffit pour lire et écrire un document.

import type { Firestore } from 'firebase/firestore/lite'
import { fusionnerActivite } from '../activite'
import { commeDossier, fusionnerDossier } from '../data/dossierPvt'
import { commeVocab, fusionnerVocab } from '../flashcards'
import { commeProgression, fusionnerProgressions } from '../progression'
import { EMULATEURS, chargerAuth } from './compte'
import {
  BLOCS,
  SYNCHRO_ITINERAIRE,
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
// Heure de la dernière « remise à zéro » déjà appliquée sur cet appareil.
const CLE_REMISE_VUE = 'pvt.synchro.remiseVue'

// Blocs effacés par « Remettre ma progression à zéro » (le profil, lui, est gardé).
export const BLOCS_PROGRESSION: Bloc[] = ['kana', 'arrivee', 'vocabulaire', 'activite', 'dossier']

// Les dates en ligne contiennent aussi « remiseAZero » : l'heure de la dernière remise à zéro.
// Les autres appareils la voient à leur synchro suivante et effacent alors leur copie
// (sinon la fusion, qui additionne, ferait revenir l'ancienne progression).
type DatesEnLigne = Dates & { remiseAZero?: number }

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

  // Dossier PVT (étapes et pièces cochées)
  const dossier = fusionnerDossier(
    commeDossier(local.dossier),
    commeDossier(enLigne.dossier),
    plusRecentEnLigne('dossier'),
    premierLien,
  )

  // Itinéraire de voyage : la copie modifiée le plus récemment gagne
  // (seulement quand sa synchro est allumée, voir SYNCHRO_ITINERAIRE)
  let itineraire: unknown = null
  if (SYNCHRO_ITINERAIRE) {
    if (enLigne.itineraire === null || enLigne.itineraire === undefined)
      itineraire = local.itineraire
    else if (local.itineraire === null) itineraire = enLigne.itineraire
    else itineraire = plusRecentEnLigne('itineraire') ? enLigne.itineraire : local.itineraire
  }

  return {
    profil: profil ?? null,
    kana: kana ?? null,
    arrivee: arrivee ?? null,
    vocabulaire: vocabulaire ?? null,
    activite,
    dossier: dossier ?? null,
    ...(SYNCHRO_ITINERAIRE ? { itineraire: itineraire ?? null } : {}),
  } as Donnees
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
    const remiseVue = Number(lire(CLE_REMISE_VUE)) || 0

    // Transaction : lire puis écrire d'un seul coup, même si un autre appareil écrit en même temps.
    // Limite de 30 s : si Firebase ne répond jamais, on abandonne et on réessaiera plus tard
    // (sinon la synchro resterait bloquée jusqu'au redémarrage de l'appli).
    const { resultat, dates, remiseEnLigne, remiseAppliquee, supprimeAilleurs } = await avecLimite(
      30_000,
      mod.runTransaction(db, async (tx) => {
        const doc = await tx.get(ref)
        // Cet appareil était déjà synchronisé, mais plus rien en ligne : le compte a été
        // supprimé depuis un autre appareil. On n'écrit rien (sinon on recréerait les données).
        if (!doc.exists() && !premierLien) {
          return {
            resultat: local,
            dates: datesLocales,
            remiseEnLigne: 0,
            remiseAppliquee: false,
            supprimeAilleurs: true,
          }
        }
        let resultat = local
        let dates: DatesEnLigne = datesLocales
        let remiseEnLigne = 0
        let remiseAppliquee = false
        if (doc.exists()) {
          const d = doc.data()
          const enLigne = Object.fromEntries(BLOCS.map((b) => [b, d[b] ?? null])) as Donnees
          const datesEnLigne: DatesEnLigne = d.dates && typeof d.dates === 'object' ? d.dates : {}
          remiseEnLigne =
            typeof datesEnLigne.remiseAZero === 'number' ? datesEnLigne.remiseAZero : 0

          // Progression remise à zéro depuis un autre appareil : on oublie celle de cet appareil.
          // (Pas au premier lien : la progression de cet appareil n'a jamais fait partie du compte.)
          let localUtilise = local
          let datesUtilisees = datesLocales
          if (!premierLien && remiseEnLigne > remiseVue) {
            localUtilise = { ...local }
            datesUtilisees = { ...datesLocales }
            for (const b of BLOCS_PROGRESSION) {
              localUtilise[b] = null
              delete datesUtilisees[b]
            }
            remiseAppliquee = true
          }

          resultat = fusionner(localUtilise, datesUtilisees, enLigne, datesEnLigne, premierLien)
          dates = {}
          for (const b of BLOCS) dates[b] = Math.max(datesUtilisees[b] ?? 0, datesEnLigne[b] ?? 0)
          if (remiseEnLigne) dates.remiseAZero = remiseEnLigne
        }
        tx.set(ref, {
          version: 1,
          ...resultat,
          dates,
          misAJourLe: mod.serverTimestamp(),
        })
        return { resultat, dates, remiseEnLigne, remiseAppliquee, supprimeAilleurs: false }
      }),
    )

    if (supprimeAilleurs) {
      // On se déconnecte ; la progression reste sur l'appareil, utilisable sans compte.
      uid = null
      ecrire(CLE_LIE_A, null)
      ecrire(CLE_EN_ATTENTE, null)
      const { auth } = await chargerAuth()
      const { signOut } = await import('firebase/auth')
      await signOut(auth)
      return
    }

    // Si quelque chose a changé sur l'appareil pendant la synchro, on n'écrase rien :
    // une nouvelle synchro va refusionner.
    if (!enAttente()) {
      let recu = false
      for (const b of BLOCS) {
        const nouveau = resultat[b] === null ? null : JSON.stringify(resultat[b])
        if (nouveau !== null && nouveau !== JSON.stringify(local[b])) {
          ecrire(CLES_SYNCHRO[b], nouveau)
          recu = true
        } else if (nouveau === null && remiseAppliquee && local[b] !== null) {
          ecrire(CLES_SYNCHRO[b], null) // effacé par la remise à zéro
          recu = true
        }
      }
      enregistrerDates(sansRemise(dates))
      ecrire(CLE_LIE_A, pourQui)
      if (remiseEnLigne) ecrire(CLE_REMISE_VUE, String(remiseEnLigne))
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

// Sur l'appareil, on ne garde que les dates des blocs (pas « remiseAZero »).
function sansRemise(dates: DatesEnLigne): Dates {
  const resultat: Dates = {}
  for (const b of BLOCS) if (dates[b] !== undefined) resultat[b] = dates[b]
  return resultat
}

// Attend la fin d'une synchro en cours, puis bloque les suivantes (enCours = true)
// le temps d'une opération spéciale (remise à zéro, suppression du compte).
async function prendreLaMain(): Promise<void> {
  clearTimeout(minuteur)
  while (enCours) await new Promise((r) => setTimeout(r, 200))
  enCours = true
}

// Identifiant du compte connecté (attend que Firebase sache qui est connecté).
async function compteConnecte(): Promise<string | null> {
  if (uid) return uid
  const { auth } = await chargerAuth()
  await auth.authStateReady()
  return auth.currentUser?.uid ?? null
}

// « Remettre ma progression à zéro » : kana, flashcards, série de jours, démarches cochées.
// Garde le profil, le compte et les documents. Avec un compte, la copie en ligne est
// remise à zéro aussi, et les autres appareils suivront à leur prochaine synchro.
export async function remettreProgressionAZero(avecCompte: boolean): Promise<void> {
  const maintenant = Date.now()
  if (avecCompte) {
    if (!navigator.onLine) throw Object.assign(new Error('hors ligne'), { code: 'hors-ligne' })
    const id = await compteConnecte()
    if (id) {
      await prendreLaMain()
      try {
        const { db, mod } = await chargerFirestore()
        const ref = mod.doc(db, 'utilisateurs', id)
        await avecLimite(
          30_000,
          mod.runTransaction(db, async (tx) => {
            const doc = await tx.get(ref)
            const d = doc.exists() ? doc.data() : {}
            const dates: DatesEnLigne = {
              ...(d.dates && typeof d.dates === 'object' ? d.dates : {}),
              remiseAZero: maintenant,
            }
            for (const b of BLOCS_PROGRESSION) dates[b] = maintenant
            tx.set(ref, {
              version: 1,
              profil: d.profil ?? lireJson(CLES_SYNCHRO.profil),
              kana: null,
              arrivee: null,
              vocabulaire: null,
              activite: null,
              dossier: null,
              dates,
              misAJourLe: mod.serverTimestamp(),
            })
          }),
        )
        ecrire(CLE_REMISE_VUE, String(maintenant))
        ecrire(CLE_LIE_A, id)
      } finally {
        enCours = false
      }
    }
  }
  for (const b of BLOCS_PROGRESSION) ecrire(CLES_SYNCHRO[b], null)
  const dates = lireDates()
  for (const b of BLOCS_PROGRESSION) dates[b] = maintenant
  enregistrerDates(dates)
  // Pas d'événement « données reçues » ici : il recréerait l'écran des réglages et
  // effacerait le message « C'est fait ». Les autres écrans relisent tout en s'ouvrant.
  prevenirChangementEtat()
}

// Avant de supprimer le compte : arrête la synchro (pour qu'elle ne recrée rien),
// puis supprime la copie en ligne.
export async function supprimerDonneesEnLigne(id: string): Promise<void> {
  await prendreLaMain()
  try {
    uid = null
    const { db, mod } = await chargerFirestore()
    await avecLimite(30_000, mod.deleteDoc(mod.doc(db, 'utilisateurs', id)))
  } finally {
    enCours = false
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

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))

// Juste après la connexion : attend que Firebase ait prévenu la synchro, puis fait une synchro
// complète tout de suite (au plus maxMs). L'écran de chargement attend ce moment pour
// recharger l'appli avec la progression du compte.
export async function synchroniserMaintenant(maxMs = 10_000): Promise<void> {
  const fin = Date.now() + maxMs
  while (!uid && Date.now() < fin) await pause(100)
  if (!uid) return
  clearTimeout(minuteur)
  while (enCours && Date.now() < fin) await pause(200)
  await avecLimite(Math.max(fin - Date.now(), 1000), synchroniser()).catch(() => {})
}

// Juste avant la déconnexion : envoie ce qui n'est pas encore en ligne.
// Renvoie false si des changements n'ont pas pu partir (pas de réseau…).
export async function envoyerAvantDeconnexion(): Promise<boolean> {
  if (!uid) return !enAttente()
  clearTimeout(minuteur)
  while (enCours) await pause(200)
  if (!enAttente()) return true
  await avecLimite(30_000, synchroniser()).catch(() => {})
  return !enAttente()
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
