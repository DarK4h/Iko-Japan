// Profil de la personne (réponses au questionnaire de bienvenue),
// enregistré sur le téléphone (localStorage). Envoyé en ligne seulement si on a un compte.

import { signalerModification } from './compte/modifications'
import { dateDuJour } from './temps'

export type Niveau = 'aucun' | 'quelques-kana' | 'lit-kana' | 'bases'

export const NIVEAUX: { id: Niveau; texte: string }[] = [
  { id: 'aucun', texte: 'Pas du tout' },
  { id: 'quelques-kana', texte: 'Je connais quelques kana' },
  { id: 'lit-kana', texte: 'Je lis les hiragana et katakana' },
  { id: 'bases', texte: 'Je sais déjà dire quelques phrases' },
]

// Où en est la personne dans son PVT (question « Où en es-tu ? »)
export type Etape = 'dossier' | 'visa' | 'japon'

export const ETAPES: { id: Etape; texte: string; detail: string }[] = [
  { id: 'dossier', texte: 'Je prépare mon dossier PVT', detail: "Je n'ai pas encore mon visa" },
  { id: 'visa', texte: "J'ai mon visa", detail: 'Je prépare mon départ' },
  { id: 'japon', texte: 'Je suis déjà au Japon', detail: 'Je suis sur place' },
]

export type Profil = {
  version: 1
  pseudo?: string // comment la personne veut qu'on l'appelle (facultatif, vide = pas de pseudo)
  // Absent dans les profils créés avant cette question : on le déduit alors de « auJapon ».
  etape?: Etape
  auJapon: boolean // déjà arrivé au Japon ? (gardé pour les anciennes versions de l'appli)
  // Départ prévu (dossier, visa) ou jour d'arrivée (déjà au Japon), ex. « 2027-01-15 »
  date: string | null
  niveau: Niveau
  // Date de délivrance du visa (« J'ai obtenu mon visa ! »). Absente tant qu'il n'y en a pas :
  // jamais « undefined » (Firestore le refuse), on retire la clé à la place.
  dateVisa?: string
  // Fin du séjour écrite sur la carte de résident (saisie dans « Carte de résident »).
  // Absente = on l'estime à 1 an après l'arrivée. Même règle : jamais « undefined ».
  dateFinSejour?: string
}

export function etapeDuProfil(p: Profil): Etape {
  return p.etape ?? (p.auJapon ? 'japon' : 'visa')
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

export type Moment = 'inconnu' | 'dossier' | 'avant' | 'jour-j' | 'sur-place'

export type CompteARebours = {
  moment: Moment
  etiquette: string // petite ligne jaune
  titre: string // gros texte
  texte: string // phrase d'accompagnement
  jp?: string // petit mot japonais affiché à la fin, sans être coupé
}

export function compteARebours(
  profil: Profil | null,
  maintenant: Date = new Date(),
): CompteARebours {
  if (profil && !profil.date && etapeDuProfil(profil) === 'dossier') {
    return {
      moment: 'dossier',
      etiquette: 'Ton projet PVT',
      titre: 'Prépare ton dossier',
      texte: 'Un petit pas chaque jour, et bientôt le visa en poche !',
    }
  }

  if (!profil?.date) {
    return {
      moment: 'inconnu',
      etiquette: 'Ton PVT au Japon',
      titre: 'Un petit pas chaque jour',
      texte: 'Indique ta date de départ dans les réglages pour voir ton compte à rebours.',
    }
  }

  const jours = joursJusqua(profil.date, maintenant)

  // Pas encore de visa : le départ n'est qu'une idée, on parle du dossier.
  if (etapeDuProfil(profil) === 'dossier' && jours > 0) {
    return {
      moment: 'dossier',
      etiquette: 'Ton projet PVT',
      titre: 'Prépare ton dossier',
      texte: `Départ envisagé dans ${jours} jour${jours > 1 ? 's' : ''}. Chaque étape te rapproche du Japon !`,
    }
  }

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
    texte: jourAuJapon === 1 ? 'Bienvenue au Japon !' : 'Courage pour cette nouvelle journée !',
    jp: jourAuJapon === 1 ? 'ようこそ (yōkoso)' : 'がんばって (ganbatte)',
  }
}

// ---- Visa : 12 mois pour entrer au Japon ----

// Date limite d'entrée au Japon : 12 mois après la délivrance du visa.
// (Approximation : la date exacte est écrite sur le visa.)
export function dateLimiteEntree(dateVisa: string): string {
  const [a, m, j] = dateVisa.split('-').map(Number)
  const limite = new Date(a + 1, m - 1, j)
  return dateDuJour(limite)
}

// Enregistre (ou retire, avec null) la date du visa sans toucher au reste du profil
export function avecDateVisa(p: Profil, dateVisa: string | null): Profil {
  const { dateVisa: _ancienne, ...reste } = p
  void _ancienne
  return dateVisa ? { ...reste, dateVisa } : reste
}

// ---- Au Japon : modules et fin du séjour ----

// Vrai une fois au Japon : « Je suis déjà au Japon », ou la date de départ est passée.
export function estAuJapon(p: Profil | null, maintenant: Date = new Date()): boolean {
  if (!p) return false
  return etapeDuProfil(p) === 'japon' || compteARebours(p, maintenant).moment === 'sur-place'
}

// Fin du séjour : la date de la carte de résident si elle a été saisie,
// sinon une estimation (1 an après l'arrivée, durée du séjour accordée avec le PVT).
export function finDeSejour(p: Profil | null): { date: string; estimee: boolean } | null {
  if (p?.dateFinSejour) return { date: p.dateFinSejour, estimee: false }
  if (!p?.date) return null
  const [a, m, j] = p.date.split('-').map(Number)
  return { date: dateDuJour(new Date(a + 1, m - 1, j)), estimee: true }
}

// Enregistre (ou retire, avec null) la date de fin de séjour sans toucher au reste du profil
export function avecFinSejour(p: Profil, date: string | null): Profil {
  const { dateFinSejour: _ancienne, ...reste } = p
  void _ancienne
  return date ? { ...reste, dateFinSejour: date } : reste
}
