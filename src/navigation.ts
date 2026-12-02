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
  'vocabulaire',
  'theme',
  'phrases',
  'situation',
  'flashcards',
  'progression',
  'connaissances',
] as const
export type Ecran = (typeof ECRANS)[number]

// Le bouton ← : l'appli retient elle-même les écrans visités (« pile »), et ← ouvre
// l'écran d'avant en REMPLAÇANT l'adresse (location.replace), sans reculer dans
// l'historique du navigateur. Pourquoi : sur iPhone, reculer dans l'historique
// (history.back) affiche une photo de l'ancien écran, puis un écran noir une fraction
// de seconde avant de redessiner la page.
// Le bouton ← revient ainsi au VRAI écran d'avant (utile quand un écran, comme Logement,
// s'ouvre depuis deux endroits).
function adresseActuelle(): string {
  return window.location.hash || '#/'
}

const pile: string[] = [adresseActuelle()]
let retourEnCours = false

window.addEventListener('hashchange', () => {
  const adresse = adresseActuelle()
  if (retourEnCours) {
    retourEnCours = false // la pile a déjà été mise à jour par revenir()
    return
  }
  if (adresse === pile[pile.length - 2])
    pile.pop() // bouton retour du téléphone (Android)
  else if (adresse !== pile[pile.length - 1]) pile.push(adresse) // nouvel écran
})

// Revient à l'écran d'avant (ou à « defaut » si l'appli a été ouverte directement ici).
export function revenir(defaut: Ecran): void {
  let cible: string
  if (pile.length > 1) {
    pile.pop()
    cible = pile[pile.length - 1]
  } else {
    cible = lienVers(defaut)
    pile[0] = cible
  }
  if (cible === adresseActuelle()) return
  retourEnCours = true
  window.location.replace(cible)
}

// Lit l'écran demandé dans l'adresse. Si l'adresse est inconnue -> accueil.
// Une adresse peut avoir un « paramètre » après l'écran : #/theme/konbini
function lireEcran(): Ecran {
  const nom = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return (ECRANS as readonly string[]).includes(nom) ? (nom as Ecran) : 'accueil'
}

// Le paramètre de l'adresse actuelle (« konbini » pour #/theme/konbini), ou '' s'il n'y en a pas.
export function parametreEcran(): string {
  return decodeURIComponent(window.location.hash.replace(/^#\/?/, '').split('/')[1] ?? '')
}

// Donne l'adresse d'un écran, à utiliser dans un lien : <a href={lienVers('kana')}>
// ou avec un paramètre : lienVers('theme', 'konbini')
export function lienVers(ecran: Ecran, parametre?: string): string {
  if (ecran === 'accueil') return '#/'
  return parametre ? `#/${ecran}/${encodeURIComponent(parametre)}` : `#/${ecran}`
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
