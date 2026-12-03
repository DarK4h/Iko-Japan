// Profil de la personne (réponses au questionnaire de bienvenue),
// enregistré sur le téléphone (localStorage). Envoyé en ligne seulement si on a un compte.

import { signalerModification } from './compte/modifications'
import { definirLangue, t, type Langue } from './langue'
import { dateDuJour } from './temps'

export type Niveau = 'aucun' | 'quelques-kana' | 'lit-kana' | 'bases'

// texteEn : le même texte en anglais (voir langue.ts)
export const NIVEAUX: { id: Niveau; texte: string; texteEn: string }[] = [
  { id: 'aucun', texte: 'Pas du tout', texteEn: 'Not at all' },
  { id: 'quelques-kana', texte: 'Je connais quelques kana', texteEn: 'I know a few kana' },
  {
    id: 'lit-kana',
    texte: 'Je lis les hiragana et katakana',
    texteEn: 'I can read hiragana and katakana',
  },
  {
    id: 'bases',
    texte: 'Je sais déjà dire quelques phrases',
    texteEn: 'I can already say a few sentences',
  },
]

// Où en est la personne dans son PVT (question « Où en es-tu ? »)
export type Etape = 'dossier' | 'visa' | 'japon'

export const ETAPES: {
  id: Etape
  texte: string
  detail: string
  texteEn: string
  detailEn: string
}[] = [
  {
    id: 'dossier',
    texte: 'Je prépare mon dossier PVT',
    detail: "Je n'ai pas encore mon visa",
    texteEn: "I'm preparing my visa application",
    detailEn: "I don't have my visa yet",
  },
  {
    id: 'visa',
    texte: "J'ai mon visa",
    detail: 'Je prépare mon départ',
    texteEn: 'I have my visa',
    detailEn: "I'm getting ready to leave",
  },
  {
    id: 'japon',
    texte: 'Je suis déjà au Japon',
    detail: 'Je suis sur place',
    texteEn: "I'm already in Japan",
    detailEn: "I'm there now",
  },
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
  langue?: Langue // langue de l'appli (absente = français, voir langue.ts)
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
      etiquette: t('Ton projet PVT', 'Your PVT plan'),
      titre: t('Prépare ton dossier', 'Prepare your application'),
      texte: t(
        'Un petit pas chaque jour, et bientôt le visa en poche !',
        "One small step a day, and you'll soon have your visa!",
      ),
    }
  }

  if (!profil?.date) {
    return {
      moment: 'inconnu',
      etiquette: t('Ton PVT au Japon', 'Your PVT in Japan'),
      titre: t('Un petit pas chaque jour', 'One small step a day'),
      texte: t(
        'Indique ta date de départ dans les réglages pour voir ton compte à rebours.',
        'Add your departure date in the settings to see your countdown.',
      ),
    }
  }

  const jours = joursJusqua(profil.date, maintenant)

  // Pas encore de visa : le départ n'est qu'une idée, on parle du dossier.
  if (etapeDuProfil(profil) === 'dossier' && jours > 0) {
    return {
      moment: 'dossier',
      etiquette: t('Ton projet PVT', 'Your PVT plan'),
      titre: t('Prépare ton dossier', 'Prepare your application'),
      texte: t(
        `Départ envisagé dans ${jours} jour${jours > 1 ? 's' : ''}. Chaque étape te rapproche du Japon !`,
        `Planned departure in ${jours} day${jours > 1 ? 's' : ''}. Every step brings you closer to Japan!`,
      ),
    }
  }

  if (jours > 0) {
    return {
      moment: 'avant',
      etiquette: t('Avant le départ', 'Before departure'),
      titre: t(`J-${jours}`, jours === 1 ? '1 day' : `${jours} days`),
      texte:
        jours === 1
          ? t(
              'Demain, le grand départ ! Vérifie ton passeport et ton visa.',
              'Tomorrow is the big day! Check your passport and visa.',
            )
          : t(`Encore ${jours} jours pour te préparer.`, `${jours} more days to get ready.`),
    }
  }

  if (jours === 0 && !profil.auJapon) {
    return {
      moment: 'jour-j',
      etiquette: t("C'est le grand jour", "It's the big day"),
      titre: t('Jour J', 'D-Day'),
      texte: t('Bon voyage !', 'Have a good trip!'),
      jp: 'いってらっしゃい (itterasshai)',
    }
  }

  // Jour 1 = le jour d'arrivée
  const jourAuJapon = -jours + 1
  return {
    moment: 'sur-place',
    etiquette: t('Au Japon', 'In Japan'),
    titre: t(`Jour ${jourAuJapon}`, `Day ${jourAuJapon}`),
    texte:
      jourAuJapon === 1
        ? t('Bienvenue au Japon !', 'Welcome to Japan!')
        : t('Courage pour cette nouvelle journée !', 'Good luck with your day!'),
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

// ---- Langue ----

// Change la langue de l'appli et la garde dans le profil (s'il existe déjà)
export function choisirLangue(l: Langue): void {
  const p = lireProfil()
  if (p && p.langue !== l) enregistrerProfil({ ...p, langue: l })
  definirLangue(l)
}

// Le questionnaire ne connaît ni la date du visa, ni la fin du séjour, ni la langue :
// quand on l'enregistre dans les réglages, on reprend celles du profil d'avant.
export function avecReglagesGardes(nouveau: Profil, ancien: Profil | null): Profil {
  return {
    ...nouveau,
    ...(ancien?.dateVisa ? { dateVisa: ancien.dateVisa } : {}),
    ...(ancien?.dateFinSejour ? { dateFinSejour: ancien.dateFinSejour } : {}),
    ...(ancien?.langue ? { langue: ancien.langue } : {}),
  }
}
