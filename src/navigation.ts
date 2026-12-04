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
  'eligibilite',
  'preparer-dossier',
  'rendez-vous',
  'deposer-dossier',
  'visa-obtenu',
  'travail',
  'rirekisho',
  'urgences',
  'pratique',
  'voyage',
  'mon-visa',
  'visa-travail',
  'visa-conjoint',
  'etudes',
  'proximite',
  'explorer',
  'itineraire',
] as const
export type Ecran = (typeof ECRANS)[number]

// Changer d'écran SANS « naviguer » au sens du navigateur.
// Avant, chaque lien changeait l'adresse (#/reglages) : sur iPhone, c'est une vraie navigation,
// et l'écran devenait noir une fraction de seconde juste après (vu sur deux vidéos).
// Maintenant, l'appli change d'écran elle-même, puis met l'adresse à jour discrètement
// avec history.pushState / replaceState (pas une navigation pour l'iPhone).
// Les liens <a href="#/kana"> restent dans le code : un écouteur les intercepte (plus bas).
//
// Le bouton ← : l'appli retient les écrans visités (« pile ») et ← ouvre l'écran d'avant
// en REMPLAÇANT l'adresse, sans reculer dans l'historique (history.back fait aussi flasher
// l'iPhone). ← revient ainsi au VRAI écran d'avant (utile quand un écran, comme Logement,
// s'ouvre depuis deux endroits). Le bouton retour d'Android, lui, marche toujours.

export const EVENEMENT_NAVIGATION = 'pvt:navigation'

function adresseActuelle(): string {
  return window.location.hash || '#/'
}

const pile: string[] = [adresseActuelle()]

function changerAdresse(adresse: string, remplacer: boolean): void {
  if (remplacer) history.replaceState(null, '', adresse)
  else history.pushState(null, '', adresse)
  window.dispatchEvent(new Event(EVENEMENT_NAVIGATION))
}

// Ouvre un écran : naviguer(lienVers('kana'))
export function naviguer(adresse: string): void {
  if (adresse === adresseActuelle()) return
  pile.push(adresse)
  changerAdresse(adresse, false)
}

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
  if (cible !== adresseActuelle()) changerAdresse(cible, true)
}

// Bouton retour du téléphone (Android), ou adresse changée à la main :
// le navigateur a déjà changé l'adresse, on suit.
function quandLeNavigateurChangeAdresse() {
  const adresse = adresseActuelle()
  if (adresse === pile[pile.length - 2]) pile.pop()
  else if (adresse !== pile[pile.length - 1]) pile.push(adresse)
  window.dispatchEvent(new Event(EVENEMENT_NAVIGATION))
}
window.addEventListener('popstate', quandLeNavigateurChangeAdresse)
window.addEventListener('hashchange', quandLeNavigateurChangeAdresse)

// Intercepte les clics sur les liens internes (<a href="#/...">) de toute l'appli.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return
  const lien = (e.target as Element | null)?.closest?.('a')
  const href = lien?.getAttribute('href')
  if (!href || !href.startsWith('#/')) return
  e.preventDefault()
  naviguer(href)
})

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

// « Hook » React : renvoie l'écran actuel et se met à jour quand on change d'écran.
export function useEcran(): Ecran {
  // On suit l'adresse complète : #/theme/konbini → #/theme/banque réaffiche aussi l'écran.
  const [, setAdresse] = useState(adresseActuelle)

  useEffect(() => {
    const quandEcranChange = () => {
      setAdresse(adresseActuelle())
      window.scrollTo(0, 0) // chaque nouvel écran commence en haut
    }
    window.addEventListener(EVENEMENT_NAVIGATION, quandEcranChange)
    return () => window.removeEventListener(EVENEMENT_NAVIGATION, quandEcranChange)
  }, [])

  return lireEcran()
}
