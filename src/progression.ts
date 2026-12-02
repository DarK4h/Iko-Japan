// Progression des kana, enregistrée sur le téléphone (localStorage).
// Rien n'est envoyé sur internet.

import { KANA_PAR_ID, ORDRE_APPRENTISSAGE } from './kana'
import { dateDuJour } from './temps'

export type ParJour = 2 | 3 | 5
export const CHOIX_PAR_JOUR: ParJour[] = [2, 3, 5]

export type ProgressionKana = {
  version: 1
  appris: string[] // kana déjà appris (dans l'ordre)
  parJour: ParJour // nombre de nouveaux kana par jour
  jour: string // jour du lot en cours, ex. « 2026-12-02 »
  lot: string[] // les nouveaux kana du lot en cours
  lotTermine: boolean // true quand le lot du jour est fini
}

const CLE = 'ejap.kana.progression'

function progressionVide(): ProgressionKana {
  return { version: 1, appris: [], parJour: 3, jour: '', lot: [], lotTermine: false }
}

function enregistrer(p: ProgressionKana): ProgressionKana {
  try {
    localStorage.setItem(CLE, JSON.stringify(p))
  } catch {
    // stockage indisponible (navigation privée…) : on continue sans sauvegarder
  }
  return p
}

// Les prochains kana pas encore appris, dans l'ordre d'apprentissage
function prochainsKana(p: ProgressionKana, nombre: number): string[] {
  const appris = new Set(p.appris)
  return ORDRE_APPRENTISSAGE.filter((k) => !appris.has(k.id))
    .slice(0, nombre)
    .map((k) => k.id)
}

// Lit la progression. Si on a changé de jour depuis la dernière fois,
// prépare automatiquement le nouveau lot (les jours sautés ne s'accumulent pas).
export function lireProgression(): ProgressionKana {
  let p = progressionVide()
  try {
    const brut = localStorage.getItem(CLE)
    if (brut) {
      const lu = JSON.parse(brut)
      if (lu?.version === 1) p = { ...p, ...lu }
    }
  } catch {
    // donnée illisible : on repart de zéro
  }
  // On ignore les kana qui n'existeraient plus dans les données
  p.appris = p.appris.filter((id) => KANA_PAR_ID.has(id))
  p.lot = p.lot.filter((id) => KANA_PAR_ID.has(id))

  const aujourdhui = dateDuJour()
  if (p.jour !== aujourdhui) {
    p = enregistrer({ ...p, jour: aujourdhui, lot: prochainsKana(p, p.parJour), lotTermine: false })
  }
  return p
}

// Le lot est fini : ses kana passent dans « appris »
export function terminerLot(p: ProgressionKana): ProgressionKana {
  const dejaAppris = new Set(p.appris)
  const nouveaux = p.lot.filter((id) => !dejaAppris.has(id))
  return enregistrer({ ...p, appris: [...p.appris, ...nouveaux], lotTermine: true })
}

// « J'en veux plus ! » : un lot supplémentaire tout de suite
export function lotBonus(p: ProgressionKana): ProgressionKana {
  return enregistrer({ ...p, lot: prochainsKana(p, p.parJour), lotTermine: false })
}

// Change le nombre de kana par jour (le lot en cours s'adapte s'il n'est pas fini)
export function changerParJour(p: ProgressionKana, parJour: ParJour): ProgressionKana {
  const lot = p.lotTermine ? p.lot : prochainsKana(p, parJour)
  return enregistrer({ ...p, parJour, lot })
}

export const NOMBRE_TOTAL_KANA = ORDRE_APPRENTISSAGE.length
