// Petit « signal » envoyé à chaque fois qu'une donnée à synchroniser change sur l'appareil.
// Ce fichier est minuscule exprès : il ne charge pas Firebase.
//
// Données synchronisées avec le compte (et SEULEMENT celles-là) :
//   - le profil (pseudo, date de départ, niveau)
//   - la progression des kana
//   - les démarches cochées « À l'arrivée »
// Les documents (visa, carte de résident, photos) ne sont JAMAIS synchronisés.

export const CLES_SYNCHRO = {
  profil: 'pvt.profil',
  kana: 'ejap.kana.progression',
  arrivee: 'pvt.arrivee',
} as const

// « 1 » = il y a des changements pas encore envoyés en ligne (gardé même si on ferme l'appli)
export const CLE_EN_ATTENTE = 'pvt.synchro.enAttente'

export const EVENEMENT_MODIFICATION = 'pvt:donnees-modifiees'

export function signalerModification(): void {
  try {
    localStorage.setItem(CLE_EN_ATTENTE, '1')
  } catch {
    // stockage indisponible : rien à faire
  }
  window.dispatchEvent(new Event(EVENEMENT_MODIFICATION))
}
