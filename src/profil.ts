// Profil de la personne (réponses au questionnaire de bienvenue),
// enregistré sur le téléphone (localStorage). Envoyé en ligne seulement si on a un compte.

import { signalerModification } from './compte/modifications'

export type Niveau = 'aucun' | 'quelques-kana' | 'lit-kana' | 'bases'

export const NIVEAUX: { id: Niveau; texte: string }[] = [
  { id: 'aucun', texte: 'Pas du tout' },
  { id: 'quelques-kana', texte: 'Je connais quelques kana' },
  { id: 'lit-kana', texte: 'Je lis les hiragana et katakana' },
  { id: 'bases', texte: 'Je sais déjà dire quelques phrases' },
]

export type Profil = {
  version: 1
  pseudo?: string // comment la personne veut qu'on l'appelle (facultatif, vide = pas de pseudo)
  auJapon: boolean // déjà arrivé au Japon ?
  date: string | null // départ (si pas encore parti) ou arrivée (si déjà sur place), ex. « 2027-01-15 »
  niveau: Niveau
}

export const PSEUDO_MAX = 30 // nombre de caractères maximum

const CLE = 'pvt.profil'

// Lit le profil. Renvoie null si le questionnaire n'a pas encore été rempli.
export function lireProfil(): Profil | null {
  try {
    const brut = localStorage.getItem(CLE)
    if (!brut) return null
    const lu = JSON.parse(brut)
    return lu?.version === 1 ? (lu as Profil) : null
  } catch {
    return null // stockage indisponible ou donnée illisible
  }
}

export function enregistrerProfil(p: Profil): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(p))
    signalerModification('profil')
  } catch {
    // stockage indisponible (navigation privée…) : on continue sans sauvegarder
  }
}

// ---- Compte à rebours ----

// « 2027-01-15 » -> date à minuit, heure du téléphone
function lireDate(texte: string): Date {
  const [a, m, j] = texte.split('-').map(Number)
  return new Date(a, m - 1, j)
}

// Nombre de jours entre aujourd'hui et une date (positif = dans le futur)
export function joursJusqua(date: string, maintenant: Date = new Date()): number {
  const aujourdhui = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate())
  // Math.round absorbe l'heure en plus ou en moins des changements d'heure été / hiver
  return Math.round((lireDate(date).getTime() - aujourdhui.getTime()) / 86_400_000)
}

export type Moment = 'inconnu' | 'avant' | 'jour-j' | 'sur-place'

export type CompteARebours = {
  moment: Moment
  etiquette: string // petite ligne jaune
  titre: string // gros texte
  texte: string // phrase d'accompagnement
  jp?: string // petit mot japonais affiché à la fin, sans être coupé
}

export function compteARebours(profil: Profil | null, maintenant: Date = new Date()): CompteARebours {
  if (!profil?.date) {
    return {
      moment: 'inconnu',
      etiquette: 'Ton PVT au Japon',
      titre: 'Un petit pas chaque jour',
      texte: 'Indique ta date de départ dans les réglages pour voir ton compte à rebours.',
    }
  }

  const jours = joursJusqua(profil.date, maintenant)

  if (jours > 0) {
    return {
      moment: 'avant',
      etiquette: 'Avant le départ',
      titre: `J-${jours}`,
      texte:
        jours === 1
          ? 'Demain, le grand départ ! Vérifie ton passeport et ton visa.'
          : `Encore ${jours} jours pour te préparer.`,
    }
  }

  if (jours === 0 && !profil.auJapon) {
    return {
      moment: 'jour-j',
      etiquette: "C'est le grand jour",
      titre: 'Jour J',
      texte: 'Bon voyage !',
      jp: 'いってらっしゃい (itterasshai)',
    }
  }

  // Jour 1 = le jour d'arrivée
  const jourAuJapon = -jours + 1
  return {
    moment: 'sur-place',
    etiquette: 'Au Japon',
    titre: `Jour ${jourAuJapon}`,
    texte:
      jourAuJapon === 1
        ? 'Bienvenue au Japon !'
        : 'Courage pour cette nouvelle journée !',
    jp: jourAuJapon === 1 ? 'ようこそ (yōkoso)' : 'がんばって (ganbatte)',
  }
}
