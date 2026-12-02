// Flashcards du vocabulaire : quels thèmes on révise, et quand revoir chaque mot
// (même répétition espacée que les kana, voir srs.ts).
//
// Gardé sur l'appareil (localStorage). Pas encore synchronisé avec le compte :
// il faudra d'abord autoriser ce nouveau bloc dans les règles Firestore.

import { noterActivite } from './activite'
import { MOT_PAR_ID, THEMES } from './data/vocabulaire'
import { estDue, reviser, type Carte } from './srs'
import { dateDuJour } from './temps'

export type ProgressionVocab = {
  version: 1
  themes: string[] // thèmes ajoutés aux révisions
  cartes: Record<string, Carte> // une carte par mot (id du mot)
}

const CLE = 'pvt.vocabulaire.progression'
export const CARTES_PAR_SEANCE = 20
export const SEUIL_MAITRISE = 3 // réussites d'affilée pour considérer un mot (ou un kana) maîtrisé

export function lireVocab(): ProgressionVocab {
  try {
    const lu = JSON.parse(localStorage.getItem(CLE) ?? 'null')
    if (lu?.version === 1 && Array.isArray(lu.themes) && lu.cartes && typeof lu.cartes === 'object') {
      return lu as ProgressionVocab
    }
  } catch {
    // donnée illisible : on repart de zéro
  }
  return { version: 1, themes: [], cartes: {} }
}

function enregistrer(p: ProgressionVocab): ProgressionVocab {
  try {
    localStorage.setItem(CLE, JSON.stringify(p))
  } catch {
    // stockage indisponible
  }
  return p
}

// Ajoute tous les mots d'un thème aux révisions : première révision dès aujourd'hui.
// Les mots déjà connus gardent leur carte.
export function ajouterTheme(themeId: string): ProgressionVocab {
  const p = lireVocab()
  const theme = THEMES.find((t) => t.id === themeId)
  if (!theme) return p
  const cartes = { ...p.cartes }
  for (const m of theme.mots) {
    cartes[m.id] ??= {
      repetitions: 0,
      intervalle: 1,
      facilite: 2.5,
      prochaine: dateDuJour(),
      reussites: 0,
      echecs: 0,
    }
  }
  const themes = p.themes.includes(themeId) ? p.themes : [...p.themes, themeId]
  return enregistrer({ ...p, themes, cartes })
}

// Retire un thème des révisions (et les cartes de ses mots).
export function retirerTheme(themeId: string): ProgressionVocab {
  const p = lireVocab()
  const theme = THEMES.find((t) => t.id === themeId)
  const cartes = { ...p.cartes }
  for (const m of theme?.mots ?? []) delete cartes[m.id]
  return enregistrer({ ...p, themes: p.themes.filter((t) => t !== themeId), cartes })
}

// Les mots à réviser aujourd'hui, les plus en retard d'abord
export function motsAReviser(p: ProgressionVocab, max = CARTES_PAR_SEANCE): string[] {
  return Object.entries(p.cartes)
    .filter(([id, c]) => MOT_PAR_ID.has(id) && estDue(c))
    .sort(([, a], [, b]) => a.prochaine.localeCompare(b.prochaine))
    .slice(0, max)
    .map(([id]) => id)
}

// Prochaine date où il y aura des mots à réviser (null si aucun mot)
export function prochaineRevision(p: ProgressionVocab): string | null {
  const dates = Object.entries(p.cartes)
    .filter(([id]) => MOT_PAR_ID.has(id))
    .map(([, c]) => c.prochaine)
    .sort()
  return dates[0] ?? null
}

// Enregistre la réponse à une carte (reussi = « Je savais »)
export function repondre(motId: string, reussi: boolean): ProgressionVocab {
  const p = lireVocab()
  const carte = p.cartes[motId]
  if (!carte) return p
  noterActivite()
  return enregistrer({ ...p, cartes: { ...p.cartes, [motId]: reviser(carte, reussi) } })
}

export function motsMaitrises(p: ProgressionVocab): number {
  return Object.entries(p.cartes).filter(([id, c]) => MOT_PAR_ID.has(id) && c.repetitions >= SEUIL_MAITRISE)
    .length
}
