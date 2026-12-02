// Flashcards du vocabulaire : quels thèmes on révise, et quand revoir chaque mot
// (même répétition espacée que les kana, voir srs.ts).
//
// Gardé sur l'appareil (localStorage). Envoyé en ligne seulement si on a un compte
// (voir compte/synchro.ts).

import { noterActivite } from './activite'
import { signalerModification } from './compte/modifications'
import { MOT_PAR_ID, THEMES } from './data/vocabulaire'
import { estDue, meilleureCarte, reviser, type Carte } from './srs'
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
    signalerModification('vocabulaire')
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

// ---------- Fusion entre deux appareils (synchro du compte) ----------

// Vérifie qu'une donnée venue d'ailleurs ressemble bien à une progression de vocabulaire.
export function commeVocab(x: unknown): ProgressionVocab | null {
  const p = x as Partial<ProgressionVocab> | null
  if (!p || p.version !== 1 || !Array.isArray(p.themes) || !p.cartes || typeof p.cartes !== 'object') {
    return null
  }
  return { version: 1, themes: p.themes.filter((t) => typeof t === 'string'), cartes: p.cartes }
}

// Fusionne les flashcards de deux appareils :
//  - thèmes : au premier lien d'un appareil, on additionne les deux listes ;
//    ensuite, la liste modifiée le plus récemment gagne (un thème retiré reste retiré) ;
//  - cartes : pour chaque mot, la carte la plus à jour ; on ne garde que les mots des thèmes retenus.
export function fusionnerVocab(
  a: ProgressionVocab | null,
  b: ProgressionVocab | null,
  bPlusRecente: boolean,
  additionner: boolean,
): ProgressionVocab | null {
  if (!a) return b
  if (!b) return a
  const themes = additionner
    ? [...new Set([...a.themes, ...b.themes])]
    : [...(bPlusRecente ? b.themes : a.themes)]

  const motsGardes = new Set(
    THEMES.filter((t) => themes.includes(t.id)).flatMap((t) => t.mots.map((m) => m.id)),
  )
  const cartes: Record<string, Carte> = {}
  for (const source of [a.cartes, b.cartes]) {
    for (const [id, carte] of Object.entries(source)) {
      if (!motsGardes.has(id)) continue
      cartes[id] = cartes[id] ? meilleureCarte(cartes[id], carte) : carte
    }
  }
  return { version: 1, themes, cartes }
}
