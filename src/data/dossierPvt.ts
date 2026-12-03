// Parcours « avant le visa » : éligibilité, pièces du dossier (et bientôt rendez-vous, dépôt).
// Pour celles et ceux qui préparent leur dossier PVT (pas encore de visa).
//
// Source principale : la page officielle de l'Ambassade du Japon en France
// (mise à jour par l'ambassade le 1er juillet 2026). Les conseils pratiques viennent du
// tutoriel de pvtistes.net, réécrits avec nos mots (on ne copie pas leurs textes : on
// renvoie vers leurs articles).
// Les règles peuvent changer : pense à mettre à jour DOSSIER_VERIFIE_LE quand tu revérifies.

import { signalerModification } from '../compte/modifications'
import type { LienUtile } from './avantDepart'

export const DOSSIER_VERIFIE_LE = '2 décembre 2026'

const PAGE_AMBASSADE = 'https://www.fr.emb-japan.go.jp/itpr_fr/v0002b.html'
const TUTO_PVTISTES = 'https://pvtistes.net/dossiers/les-demarches-pour-obtenir-son-pvt-japon/'

export const LIEN_AMBASSADE: LienUtile = {
  nom: 'Visa vacances-travail (Ambassade du Japon)',
  url: PAGE_AMBASSADE,
  description:
    'La page officielle : conditions et liste des pièces, les mêmes pour tous les consulats.',
}

export const LIEN_TUTO_PVTISTES: LienUtile = {
  nom: 'Tutoriel PVT Japon (pvtistes.net)',
  url: TUTO_PVTISTES,
  description: 'Le guide pas à pas de la communauté des pvtistes, avec beaucoup de conseils.',
}

// ---------- Éligibilité : les 6 critères officiels ----------
// (page de l'ambassade, repris à l'identique par les consulats de Lyon et Strasbourg)

export type CritereEligibilite = {
  id: string // ne pas changer : sert à retenir les cases cochées
  texte: string // à la première personne : la personne coche si c'est vrai pour elle
  detail?: string
}

export const CRITERES_ELIGIBILITE: CritereEligibilite[] = [
  {
    id: 'francais',
    texte: 'Je suis de nationalité française',
    detail: 'Ce visa ne concerne que les passeports français.',
  },
  {
    id: 'age',
    texte: "J'aurai entre 18 et 30 ans le jour du dépôt",
    detail: "C'est-à-dire au plus tard la veille de tes 31 ans. Aucune exception n'est possible.",
  },
  {
    id: 'premier',
    texte: "Je n'ai jamais eu de PVT Japon",
    detail: "On n'y a droit qu'une fois dans sa vie.",
  },
  {
    id: 'enfant',
    texte: 'Je pars sans enfant',
  },
  {
    id: 'sante',
    texte: 'Je suis en bonne santé',
    detail: 'Un certificat médical te sera demandé pour le dossier.',
  },
  {
    id: 'accord',
    texte: 'Je pars avant tout pour découvrir le Japon',
    detail:
      "C'est le principe du PVT : des vacances, avec la possibilité de travailler pour compléter ton budget.",
  },
]

// Cas particulier signalé par l'ambassade : à afficher sous la liste.
export const ELIGIBILITE_REMARQUE =
  "Si l'un de tes parents est japonais, écris d'abord à l'ambassade avant de demander un rendez-vous."

// ---------- Les pièces du dossier ----------

export type PieceDossier = {
  id: string // ne pas changer : sert à retenir les pièces cochées
  titre: string
  resume: string // une ligne, visible sans déplier
  textes: string[]
  pieges?: string[] // erreurs fréquentes, mises en avant
  liens?: LienUtile[]
}

export const PIECES_DOSSIER: PieceDossier[] = [
  {
    id: 'formulaire',
    titre: 'Formulaire de demande de visa',
    resume: 'En anglais, à remplir à la main ou à l’ordinateur',
    textes: [
      "Le formulaire officiel « Application form to enter Japan », en anglais. Il est aussi disponible à l'ambassade.",
      "Une case te bloque ? Laisse-la vide : l'ambassade t'aidera à la remplir le jour du dépôt.",
    ],
    pieges: ['Ne le signe pas avant le dépôt : tu le signes sur place.'],
    liens: [
      {
        nom: 'Formulaire de demande de visa (ambassade)',
        url: 'https://www.fr.emb-japan.go.jp/itpr_fr/visa_application_form.html',
        description: 'Page officielle pour télécharger le formulaire.',
      },
    ],
  },
  {
    id: 'photo',
    titre: "Photo d'identité",
    resume: '45 × 35 mm, de moins de 6 mois, collée sur le formulaire',
    textes: [
      'Format français standard : 45 × 35 mm, de face, tête entière, visage et yeux vers l’objectif.',
      'Bonne qualité (photomaton ou photographe), sans pliure ni rayure.',
    ],
    pieges: [
      'Elle doit être COLLÉE sur le formulaire : sinon, tout le dossier est refusé.',
      'Elle doit avoir moins de 6 mois.',
    ],
  },
  {
    id: 'passeport',
    titre: 'Passeport',
    resume: 'Original + 1 photocopie de la page avec ta photo',
    textes: [
      'Ton passeport en cours de validité, avec au moins 2 pages vierges.',
      'Plus une photocopie de la page avec ta photo.',
      "pvtistes.net conseille un passeport valable pendant toute la durée de ton PVT : vérifie sa date d'expiration.",
    ],
    pieges: [
      "L'ambassade garde ton passeport pendant tout le traitement : pas de voyage à l'étranger pendant ce temps.",
    ],
  },
  {
    id: 'argent',
    titre: 'Justificatif financier',
    resume: 'Relevé bancaire à ton nom : 4 950 € minimum',
    textes: [
      'Option conseillée : un relevé de compte (compte courant ou épargne non bloquée) avec ton nom et un solde d’au moins 4 950 €. Rien d’autre.',
      "Autre option, déconseillée par l'ambassade : 3 100 € minimum, plus un billet d'avion aller-retour couvrant ton séjour, plus le relevé où l'on voit le paiement du billet. Acheter le billet ne garantit pas le visa.",
    ],
    pieges: [
      "Le relevé doit dater de moins d'1 mois le jour du dépôt : demande-le à ta banque peu avant.",
    ],
  },
  {
    id: 'medical',
    titre: 'Certificat médical',
    resume: 'Original, qui dit seulement que tu es en bonne santé',
    textes: [
      'Un certificat médical original, fait par un médecin, qui indique simplement que tu es en bonne santé. Rien de plus.',
      'Conseil de pvtistes.net : prends rendez-vous chez le médecin dès que tu connais ta date de dépôt, les délais peuvent être longs.',
    ],
    pieges: ["Il doit dater de moins d'1 mois le jour du dépôt : pas trop tôt !"],
  },
  {
    id: 'lettre',
    titre: 'Lettre de motivation',
    resume: 'Tapée à l’ordinateur, en anglais de préférence',
    textes: [
      "Explique d'où vient ton intérêt pour le Japon et pourquoi tu demandes ce visa.",
      'En anglais de préférence, le français est accepté.',
    ],
    pieges: ['Une lettre écrite à la main est refusée.'],
  },
  {
    id: 'projet',
    titre: 'Projet de séjour',
    resume: 'Sur le formulaire officiel, tapé à l’ordinateur',
    textes: [
      "Ton programme pour l'année : où tu veux aller, ce que tu veux voir et faire. Les visites prévues doivent justifier un séjour long.",
      'Tu peux utiliser plusieurs pages. En anglais de préférence, le français est accepté.',
      "D'après pvtistes.net, c'est la pièce la plus délicate et la première cause de refus : prends ton temps, et prévois un budget pour toute l'année.",
    ],
    pieges: ['Utilise obligatoirement le formulaire officiel.', 'Écrit à la main = refusé.'],
    liens: [
      {
        nom: 'Formulaire du projet de séjour (PDF officiel)',
        url: 'https://www.fr.emb-japan.go.jp/files/100824215.pdf',
        description: "Le modèle imposé par l'ambassade.",
      },
    ],
  },
  {
    id: 'cv',
    titre: 'CV',
    resume: 'Tapé à l’ordinateur, ton propre modèle est accepté',
    textes: [
      "Ton CV, avec ton propre modèle ou celui proposé par l'ambassade.",
      'En anglais de préférence, le français est accepté.',
    ],
    pieges: ['Un CV écrit à la main est refusé.'],
    liens: [
      {
        nom: "Modèle de CV de l'ambassade (PDF)",
        url: 'https://www.fr.emb-japan.go.jp/files/100345691.pdf',
        description: 'Facultatif : tu peux aussi utiliser ton propre CV.',
      },
    ],
  },
]

// ---------- Ce qui est coché (synchronisé avec le compte) ----------

export type ProgressionDossier = {
  version: 1
  eligibilite: string[] // critères d'éligibilité cochés
  pieces: string[] // pièces du dossier prêtes
  depot: string[] // étapes faites de « Déposer mon dossier » (dépôt, attente, retrait)
  // null plutôt qu'absent : Firestore refuse les valeurs « undefined »
  departement: string | null // code du département de résidence ('75', '2A', '971', 'ETR'…)
  dateRdv: string | null // date du rendez-vous (ou du dépôt prévu), ex. « 2027-01-15 »
}

const CLE = 'pvt.dossier'

function vide(): ProgressionDossier {
  return { version: 1, eligibilite: [], pieces: [], depot: [], departement: null, dateRdv: null }
}

function listeDeTextes(x: unknown): string[] {
  return Array.isArray(x) ? x.filter((e): e is string => typeof e === 'string') : []
}

// Vérifie qu'une donnée (de l'appareil ou du compte) ressemble bien à une progression du dossier.
export function commeDossier(x: unknown): ProgressionDossier | null {
  const p = x as Partial<ProgressionDossier> | null
  if (!p || p.version !== 1) return null
  return {
    version: 1,
    eligibilite: listeDeTextes(p.eligibilite),
    pieces: listeDeTextes(p.pieces),
    depot: listeDeTextes(p.depot),
    departement: typeof p.departement === 'string' ? p.departement : null,
    dateRdv:
      typeof p.dateRdv === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.dateRdv) ? p.dateRdv : null,
  }
}

export function lireDossier(): ProgressionDossier {
  try {
    const brut = localStorage.getItem(CLE)
    return commeDossier(brut ? JSON.parse(brut) : null) ?? vide()
  } catch {
    return vide()
  }
}

export function enregistrerDossier(p: ProgressionDossier): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(p))
    signalerModification('dossier')
  } catch {
    // stockage indisponible : tant pis, rien de grave
  }
}

// Éligible = les 6 critères sont cochés. Ça débloque les étapes suivantes sur l'accueil.
export function estEligible(p: ProgressionDossier): boolean {
  return CRITERES_ELIGIBILITE.every((c) => p.eligibilite.includes(c.id))
}

export function nbPiecesPretes(p: ProgressionDossier): number {
  return PIECES_DOSSIER.filter((piece) => p.pieces.includes(piece.id)).length
}

// Fusion entre deux appareils : au premier lien avec le compte, on additionne ce qui est
// coché des deux côtés ; ensuite, la copie modifiée le plus récemment gagne
// (sinon on ne pourrait jamais décocher).
export function fusionnerDossier(
  a: ProgressionDossier | null,
  b: ProgressionDossier | null,
  bPlusRecente: boolean,
  additionner: boolean,
): ProgressionDossier | null {
  if (!a) return b
  if (!b) return a
  if (!additionner) return bPlusRecente ? b : a
  return {
    version: 1,
    eligibilite: [...new Set([...a.eligibilite, ...b.eligibilite])],
    pieces: [...new Set([...a.pieces, ...b.pieces])],
    depot: [...new Set([...a.depot, ...b.depot])],
    departement: a.departement ?? b.departement,
    dateRdv: a.dateRdv ?? b.dateRdv,
  }
}

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Même ordre que les listes françaises. Les adresses des liens et les identifiants
// restent ceux du français. Ce parcours concerne les Français qui déposent en France :
// la version anglaise le dit clairement (le choix du pays viendra plus tard).

export const DOSSIER_VERIFIE_LE_EN = '2 December 2026'

export const LIEN_AMBASSADE_EN: Partial<LienUtile> = {
  nom: 'Working Holiday visa (Embassy of Japan in France, in French)',
  description: 'The official page: conditions and list of documents, the same for every consulate.',
}

export const LIEN_TUTO_PVTISTES_EN: Partial<LienUtile> = {
  nom: 'Japan Working Holiday tutorial (pvtistes.net, in French)',
  description: 'The step-by-step guide by the Working Holiday community, full of tips.',
}

export const CRITERES_ELIGIBILITE_EN: Partial<CritereEligibilite>[] = [
  {
    texte: 'I am a French citizen',
    detail: 'This visa is only for French passports. (Other countries: coming later.)',
  },
  {
    texte: 'I will be between 18 and 30 on the day I apply',
    detail: 'That is, at the latest the day before your 31st birthday. No exceptions.',
  },
  {
    texte: 'I have never had a Japan Working Holiday visa',
    detail: 'You can only get it once in your life.',
  },
  { texte: 'I am leaving without children' },
  {
    texte: 'I am in good health',
    detail: 'A medical certificate will be required for the application.',
  },
  {
    texte: 'I am going mainly to discover Japan',
    detail:
      'That’s the idea of the Working Holiday: a holiday, with the option to work to top up your budget.',
  },
]

export const ELIGIBILITE_REMARQUE_EN =
  'If one of your parents is Japanese, write to the embassy first before booking an appointment.'

export const PIECES_DOSSIER_EN: (Partial<Omit<PieceDossier, 'liens'>> & {
  liens?: Partial<LienUtile>[]
})[] = [
  {
    titre: 'Visa application form',
    resume: 'In English, filled in by hand or on a computer',
    textes: [
      'The official “Application form to enter Japan”, in English. It is also available at the embassy.',
      'Stuck on a box? Leave it blank: the embassy will help you fill it in on the day you apply.',
    ],
    pieges: ['Don’t sign it before applying: you sign it there.'],
    liens: [
      {
        nom: 'Visa application form (embassy)',
        description: 'Official page to download the form.',
      },
    ],
  },
  {
    titre: 'ID photo',
    resume: '45 × 35 mm, less than 6 months old, glued to the form',
    textes: [
      'Standard French size: 45 × 35 mm, facing the camera, whole head, face and eyes towards the lens.',
      'Good quality (photo booth or photographer), no folds or scratches.',
    ],
    pieges: [
      'It must be GLUED to the form: otherwise, the whole application is refused.',
      'It must be less than 6 months old.',
    ],
  },
  {
    titre: 'Passport',
    resume: 'Original + 1 photocopy of the page with your photo',
    textes: [
      'Your valid passport, with at least 2 blank pages.',
      'Plus a photocopy of the page with your photo.',
      'pvtistes.net advises a passport valid for your whole Working Holiday: check its expiry date.',
    ],
    pieges: [
      'The embassy keeps your passport during the whole process: no travelling abroad in the meantime.',
    ],
  },
  {
    titre: 'Proof of funds',
    resume: 'Bank statement in your name: €4,950 minimum',
    textes: [
      'Recommended option: a bank statement (current account or non-locked savings) with your name and a balance of at least €4,950. Nothing else.',
      'Other option, not recommended by the embassy: €3,100 minimum, plus a return plane ticket covering your stay, plus the statement showing the ticket payment. Buying the ticket doesn’t guarantee the visa.',
    ],
    pieges: [
      'The statement must be less than 1 month old on the day you apply: ask your bank for it shortly before.',
    ],
  },
  {
    titre: 'Medical certificate',
    resume: 'Original, saying only that you are in good health',
    textes: [
      'An original medical certificate, from a doctor, simply stating that you are in good health. Nothing more.',
      'Tip from pvtistes.net: book the doctor as soon as you know your application date, waiting times can be long.',
    ],
    pieges: ['It must be less than 1 month old on the day you apply: not too early!'],
  },
  {
    titre: 'Cover letter',
    resume: 'Typed on a computer, preferably in English',
    textes: [
      'Explain where your interest in Japan comes from and why you are applying for this visa.',
      'Preferably in English, French is accepted.',
    ],
    pieges: ['A handwritten letter is refused.'],
  },
  {
    titre: 'Travel plan',
    resume: 'On the official form, typed on a computer',
    textes: [
      'Your plan for the year: where you want to go, what you want to see and do. The planned visits must justify a long stay.',
      'You can use several pages. Preferably in English, French is accepted.',
      'According to pvtistes.net, it’s the trickiest document and the main reason for refusal: take your time, and plan a budget for the whole year.',
    ],
    pieges: ['You must use the official form.', 'Handwritten = refused.'],
    liens: [
      {
        nom: 'Travel plan form (official PDF)',
        description: 'The template required by the embassy.',
      },
    ],
  },
  {
    titre: 'CV',
    resume: 'Typed on a computer, your own template is accepted',
    textes: [
      'Your CV, with your own template or the one offered by the embassy.',
      'Preferably in English, French is accepted.',
    ],
    pieges: ['A handwritten CV is refused.'],
    liens: [
      {
        nom: 'Embassy CV template (PDF)',
        description: 'Optional: you can also use your own CV.',
      },
    ],
  },
]
