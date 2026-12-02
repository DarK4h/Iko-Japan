// Ce que change la réponse « As-tu déjà commencé le japonais ? » (questionnaire et réglages).
//
//  - Les groupes de kana déjà connus se choisissent juste en dessous, dans le questionnaire
//    (« Lesquels connais-tu déjà ? »), puis dans Réglages → Connaissances.
//    Le niveau ne fait que pré-cocher ces cases.
//  - « Je sais déjà dire quelques phrases » : les flashcards démarrent avec
//    les thèmes « Salutations » et « Konbini ».
//  - L'affichage du vocabulaire (kana ou romaji en gros) suit aussi le niveau (vocabulaire.ts).

import { ajouterTheme } from './flashcards'
import type { Paquet } from './kana'
import type { Niveau } from './profil'

export function idsDuPaquet(p: Paquet): string[] {
  return p.lignes.flatMap((l) => l.cases.filter((c) => c !== null).map((c) => c[0]))
}

// Groupes pré-cochés selon le niveau : si on lit les kana, ceux de base et ceux avec ゛ ゜.
export function paquetConnuParDefaut(p: Paquet, niveau: Niveau): boolean {
  const litLesKana = niveau === 'lit-kana' || niveau === 'bases'
  return litLesKana && (p.groupe === 'base' || p.groupe === 'dakuten')
}

const THEMES_DE_DEPART = ['salutations', 'konbini']

// À appeler quand on enregistre le profil. « ancien » = niveau d'avant (null au premier lancement).
// On ne fait qu'ajouter : changer de niveau ne retire jamais rien.
export function appliquerNiveau(nouveau: Niveau, ancien: Niveau | null): void {
  if (nouveau === 'bases' && ancien !== 'bases') {
    for (const theme of THEMES_DE_DEPART) ajouterTheme(theme)
  }
}
