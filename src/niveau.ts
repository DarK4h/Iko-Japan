// Ce que change la réponse « As-tu déjà commencé le japonais ? » (questionnaire et réglages).
//
//  - Pas du tout / Je connais quelques kana : on commence au début. L'écran Kana propose
//    de marquer des groupes comme « déjà connus ».
//  - Je lis les hiragana et katakana : les kana de base et ceux avec ゛ et ゜ passent
//    directement en révision ; le kana du jour reprend aux kana combinés (yōon).
//  - Je sais déjà dire quelques phrases : pareil, et les flashcards démarrent avec
//    les thèmes « Salutations » et « Konbini ».
// L'affichage du vocabulaire (kana ou romaji en gros) suit aussi le niveau (vocabulaire.ts).
//
// On ne fait qu'AJOUTER : changer son niveau ne retire jamais de progression.

import { ajouterTheme } from './flashcards'
import { PAQUETS, type Paquet } from './kana'
import type { Niveau } from './profil'
import { marquerConnus } from './progression'

const RANG: Record<Niveau, number> = { aucun: 0, 'quelques-kana': 1, 'lit-kana': 2, bases: 3 }

export function idsDuPaquet(p: Paquet): string[] {
  return p.lignes.flatMap((l) => l.cases.filter((c) => c !== null).map((c) => c[0]))
}

// Kana marqués « connus » quand on dit lire les hiragana et katakana
const PAQUETS_LUS = PAQUETS.filter((p) => p.groupe === 'base' || p.groupe === 'dakuten')

const THEMES_DE_DEPART = ['salutations', 'konbini']

export function lisLesKana(niveau: Niveau | undefined): boolean {
  return niveau !== undefined && RANG[niveau] >= RANG['lit-kana']
}

// À appeler quand on enregistre le profil. « ancien » = niveau d'avant (null au premier lancement).
export function appliquerNiveau(nouveau: Niveau, ancien: Niveau | null): void {
  const avant = ancien ? RANG[ancien] : 0
  if (RANG[nouveau] >= RANG['lit-kana'] && avant < RANG['lit-kana']) {
    marquerConnus(PAQUETS_LUS.flatMap(idsDuPaquet))
  }
  if (nouveau === 'bases' && ancien !== 'bases') {
    for (const theme of THEMES_DE_DEPART) ajouterTheme(theme)
  }
}
