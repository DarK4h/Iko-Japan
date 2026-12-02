// Outils pour les dates et le compte à rebours jusqu'à minuit.

import { useEffect, useState } from 'react'

// Date du jour à l'heure du téléphone, ex. « 2026-12-02 »
export function dateDuJour(d: Date = new Date()): string {
  const mois = String(d.getMonth() + 1).padStart(2, '0')
  const jour = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mois}-${jour}`
}

// Ajoute des jours à une date et renvoie le jour obtenu, ex. « 2026-12-05 »
export function ajouterJours(jours: number, depuis: Date = new Date()): string {
  const d = new Date(depuis)
  d.setDate(d.getDate() + jours)
  return dateDuJour(d)
}

// Millisecondes restantes avant minuit (heure du téléphone)
export function msAvantMinuit(d: Date = new Date()): number {
  const minuit = new Date(d)
  minuit.setHours(24, 0, 0, 0)
  return minuit.getTime() - d.getTime()
}

// Transforme une durée en texte : « 5 h 12 min 03 s » (ou sans les secondes)
export function formatDuree(ms: number, avecSecondes = true): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const min = Math.floor((total % 3600) / 60)
  const s = total % 60
  const morceaux = []
  if (h > 0) morceaux.push(`${h} h`)
  morceaux.push(`${String(min).padStart(h > 0 ? 2 : 1, '0')} min`)
  if (avecSecondes) morceaux.push(`${String(s).padStart(2, '0')} s`)
  return morceaux.join(' ')
}

// « Hook » React : l'heure actuelle, mise à jour régulièrement (par défaut chaque seconde)
export function useMaintenant(intervalleMs = 1000): Date {
  const [maintenant, setMaintenant] = useState(() => new Date())
  useEffect(() => {
    const minuterie = setInterval(() => setMaintenant(new Date()), intervalleMs)
    return () => clearInterval(minuterie)
  }, [intervalleMs])
  return maintenant
}
