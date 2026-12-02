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
export const ECRANS = [
  'accueil',
  'apprendre',
  'kana',
  'tableau',
  'jour',
  'reglages',
  'depart',
  'documents',
  'carte',
  'assurance',
  'logement',
  'arrivee',
  'compte',
] as const
export type Ecran = (typeof ECRANS)[number]

// « Profondeur » de l'écran actuel dans l'historique de l'appli :
// 0 = le premier écran ouvert, 1 = l'écran suivant, etc. Elle est notée dans
// l'historique du navigateur, ce qui la garde juste même avec le bouton retour du téléphone.
// Si elle est > 0, le bouton ← revient simplement à l'écran précédent
// (utile quand un écran, comme Logement, s'ouvre depuis deux endroits).
function lireProfondeur(): number | null {
  const etat = history.state as { profondeur?: unknown } | null
  return typeof etat?.profondeur === 'number' ? etat.profondeur : null
}

let profondeur = lireProfondeur() ?? 0
if (lireProfondeur() === null) history.replaceState({ profondeur }, '')

// Sens du dernier changement d'écran, pour l'animation de glissement :
// « avant » = on ouvre un nouvel écran, « arriere » = on revient, « aucun » = premier affichage.
export type Sens = 'avant' | 'arriere' | 'aucun'
let sens: Sens = 'aucun'

// Ce code s'exécute avant celui de useEcran (plus bas) : le sens est donc
// déjà connu quand React affiche le nouvel écran.
window.addEventListener('hashchange', () => {
  const connue = lireProfondeur()
  if (connue !== null) {
    sens = connue < profondeur ? 'arriere' : 'avant' // retour ou avance dans l'historique
    profondeur = connue
  } else {
    sens = 'avant' // nouvel écran ouvert
    profondeur += 1
    history.replaceState({ profondeur }, '')
  }
})

export function peutRevenirEnArriere(): boolean {
  return profondeur > 0
}

export function sensNavigation(): Sens {
  return sens
}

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
