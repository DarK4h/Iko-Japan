// « Tout effacer de ce téléphone » : l'appli repart comme au premier jour.
// Les documents (visa, carte de résident, photos) ne sont effacés que si on le demande.

import { supprimerToutesLesPhotos } from './documents'
import { lienVers } from './navigation'

const CLE_DOCUMENTS = 'pvt.documents'

export async function effacerCeTelephone(avecDocuments: boolean): Promise<void> {
  try {
    // On liste d'abord les clés, puis on les retire (retirer en parcourant décale les numéros).
    const cles: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const cle = localStorage.key(i)
      if (cle && (cle.startsWith('pvt.') || cle.startsWith('ejap.'))) cles.push(cle)
    }
    for (const cle of cles) {
      if (cle === CLE_DOCUMENTS && !avecDocuments) continue
      localStorage.removeItem(cle)
    }
  } catch {
    // stockage indisponible
  }
  if (avecDocuments) {
    try {
      await supprimerToutesLesPhotos()
    } catch {
      // pas de photos enregistrées
    }
  }
  // Retour à l'écran de bienvenue : on recharge l'appli à l'accueil.
  history.replaceState(null, '', lienVers('accueil'))
  window.location.reload()
}
