// Module « Mon visa PVT » : pour celles et ceux qui préparent leur dossier (pas encore de visa).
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
  description: 'La page officielle : conditions, liste des pièces, rendez-vous à Paris.',
}

export const LIEN_TUTO_PVTISTES: LienUtile = {
  nom: 'Tutoriel PVT Japon (pvtistes.net)',
  url: TUTO_PVTISTES,
  description: 'Le guide pas à pas de la communauté des pvtistes, avec beaucoup de conseils.',
}

// ---------- Les étapes, du début à la fin ----------

export type EtapeVisa = {
  id: string // ne pas changer : sert à retenir les étapes cochées
  titre: string
  quand: string
  textes: string[]
  liens?: LienUtile[]
  versPapiers?: boolean // affiche un bouton vers l'onglet « Mes papiers »
}

export const ETAPES_VISA: EtapeVisa[] = [
  {
    id: 'eligibilite',
    titre: 'Vérifier que tu peux faire le PVT',
    quand: 'Avant tout',
    textes: [
      'Être de nationalité française (ce visa ne concerne que les passeports français).',
      "Avoir entre 18 et 30 ans le jour du dépôt, c'est-à-dire jusqu'à la veille de tes 31 ans. Aucune exception n'est possible.",
      "Ne jamais avoir eu de PVT Japon : on n'y a droit qu'une fois dans sa vie.",
      "Partir sans enfant, être en bonne santé, et venir d'abord pour découvrir le Japon : le travail sert seulement à compléter ton budget.",
      "Si l'un de tes parents est japonais, écris d'abord à l'ambassade avant de demander un rendez-vous.",
    ],
    liens: [LIEN_AMBASSADE],
  },
  {
    id: 'rendez-vous',
    titre: 'Prendre rendez-vous',
    quand: "Jusqu'à 1 an avant ton arrivée au Japon",
    textes: [
      "Tu peux déposer ta demande jusqu'à un an avant ton arrivée prévue au Japon. Exemple : départ en mai 2027, dépôt possible dès mai 2026.",
      "Tu dois déposer au consulat dont dépend ton domicile : Paris, Lyon, Marseille, Strasbourg ou Nouméa. Une demande déposée ailleurs est refusée d'office.",
      'Paris, Lyon et Marseille : sur rendez-vous, demandé par e-mail. Strasbourg : sans rendez-vous. Les places partent vite.',
      'Paris : le calendrier 2026 est complet. Celui de 2027 doit ouvrir courant décembre 2026, sans date annoncée : regarde la page officielle régulièrement.',
    ],
    liens: [
      {
        nom: 'Quel consulat pour ma région ? (carte officielle)',
        url: 'https://www.fr.emb-japan.go.jp/itpr_fr/info-consulats.html',
        description: "La carte des circonscriptions de l'ambassade et des consulats.",
      },
      {
        nom: 'Prise de rendez-vous et calendriers (pvtistes.net)',
        url: 'https://pvtistes.net/dossiers/les-demarches-pour-obtenir-son-pvt-japon/3/',
        description:
          'Comment demander un rendez-vous dans chaque ville, et où en sont les calendriers.',
      },
    ],
  },
  {
    id: 'dossier',
    titre: 'Préparer ton dossier',
    quand: 'Avant le rendez-vous',
    textes: [
      "8 pièces à apporter, toutes au complet : un dossier incomplet est refusé. Certaines doivent dater de moins d'un mois le jour du dépôt.",
      "Ne pas agrafer les feuilles. L'impression recto-verso est acceptée.",
    ],
    versPapiers: true,
  },
  {
    id: 'depot',
    titre: 'Déposer ton dossier en personne',
    quand: 'Le jour du rendez-vous',
    textes: [
      'Ta présence est obligatoire. À Paris, les dépôts se font sur rendez-vous, du lundi au vendredi, de 9 h 30 à 12 h 30.',
      'Signe le formulaire de demande sur place, pas avant.',
      "Ton passeport est gardé pendant tout le traitement. On te remet un ticket : garde bien l'original, il sert à récupérer le passeport.",
    ],
  },
  {
    id: 'attente',
    titre: 'Attendre la réponse',
    quand: 'Environ 1 semaine',
    textes: [
      "À Paris, il faut compter environ 5 jours ouvrés, parfois un peu plus si l'ambassade fait des vérifications.",
      'Dans les consulats, pvtistes.net indique en général 5 à 10 jours ouvrés.',
    ],
  },
  {
    id: 'retrait',
    titre: 'Récupérer ton passeport avec le visa',
    quand: 'À partir de la date du ticket',
    textes: [
      "À Paris : du lundi au vendredi, de 14 h 30 à 17 h, sans rendez-vous, avec l'original du ticket (photo ou copie refusée).",
      "Quelqu'un d'autre peut y aller à ta place avec le ticket original. Pas d'envoi par la poste. C'est gratuit.",
      "Pas pressé : l'ambassade garde ton passeport jusqu'à ce que tu viennes.",
    ],
  },
  {
    id: 'depart',
    titre: 'Partir au Japon dans les 12 mois',
    quand: 'Après la délivrance du visa',
    textes: [
      'Tu as 12 mois après la délivrance pour entrer au Japon. Une fois arrivé, tu peux rester un an.',
      'Le visa ne peut pas être renouvelé, prolongé ou changé sur place.',
      'Certains emplois sont interdits : bars, cabarets, boîtes de nuit, salles de jeux…',
    ],
  },
]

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
  etapes: string[] // étapes faites (onglet Étapes)
  pieces: string[] // pièces prêtes (onglet Mes papiers)
}

const CLE = 'pvt.dossier'

function listeDeTextes(x: unknown): string[] {
  return Array.isArray(x) ? x.filter((e): e is string => typeof e === 'string') : []
}

// Vérifie qu'une donnée (de l'appareil ou du compte) ressemble bien à une progression du dossier.
export function commeDossier(x: unknown): ProgressionDossier | null {
  const p = x as Partial<ProgressionDossier> | null
  if (!p || p.version !== 1) return null
  return { version: 1, etapes: listeDeTextes(p.etapes), pieces: listeDeTextes(p.pieces) }
}

export function lireDossier(): ProgressionDossier {
  try {
    const brut = localStorage.getItem(CLE)
    return commeDossier(brut ? JSON.parse(brut) : null) ?? { version: 1, etapes: [], pieces: [] }
  } catch {
    return { version: 1, etapes: [], pieces: [] }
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
    etapes: [...new Set([...a.etapes, ...b.etapes])],
    pieces: [...new Set([...a.pieces, ...b.pieces])],
  }
}
