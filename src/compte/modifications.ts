// Petit « signal » envoyé à chaque fois qu'une donnée à synchroniser change sur l'appareil.
// Ce fichier est minuscule exprès : il ne charge pas Firebase.
//
// Données synchronisées avec le compte (et SEULEMENT celles-là) :
//   - le profil (pseudo, date de départ, niveau)
//   - la progression des kana
//   - les démarches cochées « À l'arrivée »
//   - les flashcards du vocabulaire (thèmes ajoutés + révisions)
//   - la série de jours (jours où l'on a appris quelque chose)
//   - le dossier PVT (étapes et pièces cochées, module « Mon visa PVT »)
//   - l'itinéraire de voyage (module « Mon itinéraire »), SEULEMENT si SYNCHRO_ITINERAIRE est vrai
// Les documents (visa, carte de résident, photos) ne sont JAMAIS synchronisés.

// Synchro de l'itinéraire : prête, mais éteinte tant que les nouvelles règles Firestore
// (champ « itineraire » dans firestore.rules) n'ont pas été recollées dans la console Firebase.
// Sinon, la base refuserait le document entier : plus aucune synchro ne passerait.
export const SYNCHRO_ITINERAIRE = false

export const CLES_SYNCHRO = {
  profil: 'pvt.profil',
  kana: 'ejap.kana.progression',
  arrivee: 'pvt.arrivee',
  vocabulaire: 'pvt.vocabulaire.progression',
  activite: 'pvt.activite',
  dossier: 'pvt.dossier',
  itineraire: 'pvt.itineraire',
} as const

export type Bloc = keyof typeof CLES_SYNCHRO
export const BLOCS = (Object.keys(CLES_SYNCHRO) as Bloc[]).filter(
  (b) => b !== 'itineraire' || SYNCHRO_ITINERAIRE,
)

// « 1 » = il y a des changements pas encore envoyés en ligne (gardé même si on ferme l'appli)
export const CLE_EN_ATTENTE = 'pvt.synchro.enAttente'

// Heure de la dernière modification de chaque bloc sur cet appareil (en millisecondes).
// Sert à savoir, entre l'appareil et la copie en ligne, laquelle est la plus récente.
const CLE_DATES = 'pvt.synchro.dates'

export type Dates = Partial<Record<Bloc, number>>

export const EVENEMENT_MODIFICATION = 'pvt:donnees-modifiees'

export function lireDates(): Dates {
  try {
    const lu = JSON.parse(localStorage.getItem(CLE_DATES) ?? '{}')
    return lu && typeof lu === 'object' ? lu : {}
  } catch {
    return {}
  }
}

export function enregistrerDates(dates: Dates): void {
  try {
    localStorage.setItem(CLE_DATES, JSON.stringify(dates))
  } catch {
    // stockage indisponible
  }
}

export function signalerModification(bloc: Bloc): void {
  try {
    enregistrerDates({ ...lireDates(), [bloc]: Date.now() })
    localStorage.setItem(CLE_EN_ATTENTE, '1')
  } catch {
    // stockage indisponible : rien à faire
  }
  window.dispatchEvent(new Event(EVENEMENT_MODIFICATION))
}
