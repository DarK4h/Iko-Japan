// Navigation entre les écrans de l'appli.
//
// L'écran affiché dépend de la fin de l'adresse, après le "#" :
//   .../#/       -> accueil
//   .../#/kana   -> écran Kana
// Ce système (« hash ») marche sans serveur, hors ligne et sur GitHub Pages.
// Le bouton « retour » du téléphone fonctionne aussi tout seul.

import { useEffect, useState } from 'react'

// Liste de tous les écrans. Pour en ajouter un : ajoute son nom ici,
// puis dans App.tsx.
export const ECRANS = ['accueil', 'apprendre', 'kana', 'tableau', 'jour', 'reglages'] as const
export type Ecran = (typeof ECRANS)[number]

// Lit l'écran demandé dans l'adresse. Si l'adresse est inconnue -> accueil.
function lireEcran(): Ecran {
  const nom = window.location.hash.replace(/^#\/?/, '')
  return (ECRANS as readonly string[]).includes(nom) ? (nom as Ecran) : 'accueil'
}

// Donne l'adresse d'un écran, à utiliser dans un lien : <a href={lienVers('kana')}>
export function lienVers(ecran: Ecran): string {
  return ecran === 'accueil' ? '#/' : `#/${ecran}`
}

// « Hook » React : renvoie l'écran actuel et se met à jour quand l'adresse change.
export function useEcran(): Ecran {
  const [ecran, setEcran] = useState(lireEcran)

  useEffect(() => {
    const quandAdresseChange = () => {
      setEcran(lireEcran())
      window.scrollTo(0, 0) // chaque nouvel écran commence en haut
    }
    window.addEventListener('hashchange', quandAdresseChange)
    return () => window.removeEventListener('hashchange', quandAdresseChange)
  }, [])

  return ecran
}
