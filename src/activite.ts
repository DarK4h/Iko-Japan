// Série de jours : on note chaque jour où l'on a appris ou révisé quelque chose.
// Gardé sur l'appareil (localStorage). Envoyé en ligne seulement si on a un compte.

import { signalerModification } from './compte/modifications'
import { ajouterJours, dateDuJour } from './temps'

const CLE = 'pvt.activite'
const JOURS_GARDES = 400

function lireJours(): string[] {
  try {
    const lu = JSON.parse(localStorage.getItem(CLE) ?? 'null')
    return Array.isArray(lu?.jours) ? lu.jours.filter((j: unknown) => typeof j === 'string') : []
  } catch {
    return []
  }
}

// À appeler quand on termine un lot de kana, une révision, une carte…
export function noterActivite(): void {
  const aujourdhui = dateDuJour()
  const jours = lireJours()
  if (jours.includes(aujourdhui)) return
  try {
    localStorage.setItem(CLE, JSON.stringify({ jours: [...jours, aujourdhui].sort().slice(-JOURS_GARDES) }))
    signalerModification('activite')
  } catch {
    // stockage indisponible
  }
}

export type Serie = { actuelle: number; record: number; aujourdhuiFait: boolean }

// Nombre de jours d'affilée. La série tient encore si on n'a rien fait aujourd'hui
// mais qu'on a travaillé hier (on a jusqu'à minuit pour la continuer).
export function calculerSerie(): Serie {
  const jours = new Set(lireJours())
  const aujourdhuiFait = jours.has(dateDuJour())

  let actuelle = 0
  let decalage = aujourdhuiFait ? 0 : -1
  while (jours.has(ajouterJours(decalage))) {
    actuelle++
    decalage--
  }

  // Record : la plus longue suite de jours consécutifs
  let record = 0
  let suite = 0
  let precedent: string | null = null
  for (const j of [...jours].sort()) {
    suite = precedent !== null && ajouterJours(1, new Date(`${precedent}T12:00:00`)) === j ? suite + 1 : 1
    record = Math.max(record, suite)
    precedent = j
  }
  return { actuelle, record: Math.max(record, actuelle), aujourdhuiFait }
}

// Fusion entre deux appareils : on additionne les jours (une journée travaillée n'importe où compte).
export function fusionnerActivite(a: unknown, b: unknown): { jours: string[] } | null {
  const jours = (x: unknown): string[] => {
    const j = (x as { jours?: unknown } | null)?.jours
    return Array.isArray(j) ? j.filter((e): e is string => typeof e === 'string') : []
  }
  if (a === null && b === null) return null
  return { jours: [...new Set([...jours(a), ...jours(b)])].sort().slice(-JOURS_GARDES) }
}
