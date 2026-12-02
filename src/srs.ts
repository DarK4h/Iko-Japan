// Répétition espacée (inspirée de l'algorithme SM-2, celui d'Anki), en version simple.
//
// Chaque élément appris (un kana, plus tard un mot) a une « carte » qui dit
// quand le revoir :
//  - réussi  -> on le revoit de plus en plus tard : 1 jour, 3 jours, ~8, ~20, ~50…
//  - raté    -> on recommence au début : revu dès le lendemain, et un peu plus souvent ensuite.
// Ce fichier sert pour les kana, et servira pour le vocabulaire.

import { ajouterJours, dateDuJour } from './temps'

export type Carte = {
  repetitions: number // réussites d'affilée
  intervalle: number // nombre de jours avant la prochaine révision
  facilite: number // multiplicateur : plus il est grand, plus les révisions s'espacent
  prochaine: string // date de la prochaine révision, ex. « 2026-12-05 »
  reussites: number // total, pour les statistiques
  echecs: number // total, pour les statistiques
}

const FACILITE_DEPART = 2.5
const FACILITE_MIN = 1.3

// Carte d'un élément qu'on vient d'apprendre : première révision demain
export function nouvelleCarte(maintenant: Date = new Date()): Carte {
  return {
    repetitions: 0,
    intervalle: 1,
    facilite: FACILITE_DEPART,
    prochaine: ajouterJours(1, maintenant),
    reussites: 0,
    echecs: 0,
  }
}

// Met à jour la carte après une révision (reussi = bonne réponse du premier coup)
export function reviser(carte: Carte, reussi: boolean, maintenant: Date = new Date()): Carte {
  if (!reussi) {
    return {
      ...carte,
      repetitions: 0,
      intervalle: 1,
      facilite: Math.max(FACILITE_MIN, carte.facilite - 0.2),
      prochaine: ajouterJours(1, maintenant),
      echecs: carte.echecs + 1,
    }
  }
  const repetitions = carte.repetitions + 1
  let intervalle: number
  if (repetitions === 1) intervalle = 1
  else if (repetitions === 2) intervalle = 3
  else intervalle = Math.round(carte.intervalle * carte.facilite)
  return {
    ...carte,
    repetitions,
    intervalle,
    prochaine: ajouterJours(intervalle, maintenant),
    reussites: carte.reussites + 1,
  }
}

// La carte est-elle à réviser aujourd'hui (ou en retard) ?
export function estDue(carte: Carte, maintenant: Date = new Date()): boolean {
  return carte.prochaine <= dateDuJour(maintenant) // les dates « AAAA-MM-JJ » se comparent comme du texte
}

// Entre deux cartes du même kana ou du même mot (venues de deux appareils), on garde celle qui a
// le plus d'historique (plus de révisions = plus à jour). À égalité : la révision la plus lointaine.
export function meilleureCarte(a: Carte, b: Carte): Carte {
  const na = a.reussites + a.echecs
  const nb = b.reussites + b.echecs
  if (na !== nb) return na > nb ? a : b
  return a.prochaine >= b.prochaine ? a : b
}
