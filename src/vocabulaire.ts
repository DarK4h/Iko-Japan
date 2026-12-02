// Vocabulaire : réglage d'affichage (romaji ou kana en gros).
// Par défaut, il suit le niveau donné dans le questionnaire ; on peut le changer sur l'écran.
// Ce réglage reste sur l'appareil (pas besoin de le synchroniser).

import { lireProfil } from './profil'

export type Affichage = 'romaji' | 'kana'

const CLE = 'pvt.vocabulaire.affichage'

export function affichageParDefaut(): Affichage {
  const niveau = lireProfil()?.niveau
  return niveau === 'lit-kana' || niveau === 'bases' ? 'kana' : 'romaji'
}

export function lireAffichage(): Affichage {
  try {
    const lu = localStorage.getItem(CLE)
    if (lu === 'romaji' || lu === 'kana') return lu
  } catch {
    // stockage indisponible
  }
  return affichageParDefaut()
}

export function enregistrerAffichage(a: Affichage): void {
  try {
    localStorage.setItem(CLE, a)
  } catch {
    // stockage indisponible
  }
}
