// Où déposer sa demande de PVT : le consulat dépend du DÉPARTEMENT de résidence
// (pas de la région : la Bourgogne-Franche-Comté et le Grand Est sont coupés entre Paris
// et Strasbourg). Déposer ailleurs = refus automatique.
//
// Sources officielles (vérifiées le CONSULATS_VERIFIE_LE) :
//  - répartition des départements : https://www.fr.emb-japan.go.jp/itpr_fr/info-consulats.html
//  - Paris : https://www.fr.emb-japan.go.jp/itpr_fr/v0002b.html (mise à jour du 1/07/2026)
//  - Lyon : https://www.lyon.fr.emb-japan.go.jp/itpr_fr/info_visa.html (30/11/2026)
//  - Marseille : https://www.marseille.fr.emb-japan.go.jp/itpr_fr/infovisa.html (9/11/2026)
//  - Strasbourg : https://www.strasbourg.fr.emb-japan.go.jp/itpr_fr/b_000003.html (30/06/2026)
//  - Nouméa : https://www.fr.emb-japan.go.jp/itpr_fr/noumea.html (30/11/2026)
// Les calendriers de rendez-vous changent souvent : à revérifier régulièrement.

import { CONTOURS_DEPARTEMENTS } from './carteDepartements'

export const CONSULATS_VERIFIE_LE = '2 décembre 2026'

export type IdConsulat = 'paris' | 'strasbourg' | 'lyon' | 'marseille' | 'noumea'

export type Consulat = {
  id: IdConsulat
  ville: string
  nom: string
  adresse: string
  couleur: string // couleur sur la carte (--m-<couleur> de index.css)
  page: string // page officielle des visas vacances-travail
  rendezVous: string[] // comment déposer / prendre rendez-vous
  calendrier: string // état du calendrier, à la date de vérification
  delai: string
  retrait: string
  sansRendezVous?: boolean // Strasbourg : on dépose sans rendez-vous
}

export const CONSULATS: Record<IdConsulat, Consulat> = {
  paris: {
    id: 'paris',
    ville: 'Paris',
    nom: 'Ambassade du Japon en France',
    adresse: '7, avenue Hoche, 75008 Paris',
    couleur: 'apprendre',
    page: 'https://www.fr.emb-japan.go.jp/itpr_fr/v0002b.html',
    rendezVous: [
      'Rendez-vous obligatoire pour déposer ton dossier.',
      'Dépôt du lundi au vendredi, de 9 h 30 à 12 h 30, uniquement sur rendez-vous.',
      'La demande de rendez-vous se fait depuis la page officielle, quand le calendrier est ouvert.',
    ],
    calendrier:
      "Calendrier 2026 complet (pas de liste d'attente). Celui de 2027 doit ouvrir courant décembre 2026, sans date annoncée : regarde la page officielle régulièrement.",
    delai: 'Environ 5 jours ouvrés.',
    retrait:
      "Du lundi au vendredi, de 14 h 30 à 17 h, sans rendez-vous, avec l'original du ticket. Quelqu'un d'autre peut y aller à ta place avec ce ticket.",
  },
  lyon: {
    id: 'lyon',
    ville: 'Lyon',
    nom: 'Bureau consulaire du Japon à Lyon',
    adresse: '131, boulevard Stalingrad, 69100 Villeurbanne (Le Prémium, 7e étage)',
    couleur: 'arrivee',
    page: 'https://www.lyon.fr.emb-japan.go.jp/itpr_fr/info_visa.html',
    rendezVous: [
      'Demande de rendez-vous par e-mail uniquement (pas par téléphone), en suivant le lien de la page officielle : il fait apparaître les questions à remplir.',
      "Ne joins aucun document, sauf un justificatif de domicile si l'adresse de ton passeport n'est pas en Auvergne-Rhône-Alpes.",
      'Pour un rendez-vous à deux, envoie une seule demande pour les deux personnes.',
      'Pas de réponse sous 7 jours ouvrés ? Appelle le consulat.',
    ],
    calendrier:
      'Rendez-vous 2027 : demandes à partir du jeudi 3 décembre 2026 à 0 h, pour un dépôt dès janvier 2027. Les e-mails envoyés avant ne sont pas traités.',
    delai: '5 jours ouvrés.',
    retrait:
      "De 9 h à 12 h et de 13 h 45 à 16 h 30, sans rendez-vous, en personne ou par quelqu'un d'autre avec le ticket original.",
  },
  marseille: {
    id: 'marseille',
    ville: 'Marseille',
    nom: 'Consulat général du Japon à Marseille',
    adresse: '132, boulevard Michelet, 13008 Marseille',
    couleur: 'logement',
    page: 'https://www.marseille.fr.emb-japan.go.jp/itpr_fr/infovisa.html',
    rendezVous: [
      "Les modalités pour 2027 seront publiées sur la page officielle. La date n'est donnée ni par téléphone ni par e-mail.",
      'Dépôt en personne, et seulement avec un dossier complet.',
    ],
    calendrier:
      'Calendrier 2026 : inscriptions closes (nombre maximum atteint). Les informations pour 2027 sont à venir.',
    delai: 'Une semaine minimum.',
    retrait:
      "De 9 h à 12 h et de 13 h 45 à 16 h 30, sans rendez-vous, en personne ou par quelqu'un d'autre avec le ticket original et sa propre pièce d'identité.",
  },
  strasbourg: {
    id: 'strasbourg',
    ville: 'Strasbourg',
    nom: 'Consulat général du Japon à Strasbourg',
    adresse: '20, place des Halles (Bureaux Europe), 67000 Strasbourg',
    couleur: 'travail',
    page: 'https://www.strasbourg.fr.emb-japan.go.jp/itpr_fr/b_000003.html',
    rendezVous: [
      'Pas de rendez-vous : tu viens directement déposer ton dossier.',
      "Présente-toi au moins une heure avant l'heure de fermeture.",
    ],
    calendrier: 'Quota 2026 atteint. Les demandes reprennent à partir du 4 janvier 2027.',
    delai: 'Environ une semaine après acceptation du dossier.',
    retrait: 'Voir la page officielle du consulat.',
    sansRendezVous: true,
  },
  noumea: {
    id: 'noumea',
    ville: 'Nouméa',
    nom: 'Bureau consulaire du Japon à Nouméa',
    adresse: 'Immeuble Le Norwich, 11, rue Georges Baudoux, 98800 Nouméa',
    couleur: 'pratique',
    page: 'https://www.fr.emb-japan.go.jp/itpr_fr/noumea.html',
    rendezVous: ['Contacte le bureau par e-mail ou par téléphone avant de venir.'],
    calendrier:
      "La page officielle ne donne pas d'information sur les rendez-vous PVT : contacte le bureau.",
    delai: 'Voir avec le bureau consulaire.',
    retrait: 'Voir avec le bureau consulaire.',
  },
}

// Les 4 consulats de métropole, dans l'ordre de la légende de la carte
export const CONSULATS_CARTE: IdConsulat[] = ['paris', 'strasbourg', 'lyon', 'marseille']

// ---------- Rattachement des départements (liste officielle) ----------

const PAR_CONSULAT: Record<Exclude<IdConsulat, 'noumea'>, string[]> = {
  strasbourg: ['25', '39', '52', '54', '55', '57', '67', '68', '70', '88', '90'],
  lyon: ['01', '03', '07', '15', '26', '38', '42', '43', '63', '69', '73', '74'],
  marseille: [
    '04',
    '05',
    '06',
    '09',
    '11',
    '12',
    '13',
    '2A',
    '2B',
    '30',
    '31',
    '32',
    '34',
    '46',
    '48',
    '65',
    '66',
    '81',
    '82',
    '83',
    '84',
  ],
  // Paris : tout le reste de la métropole, plus l'outre-mer (sauf Pacifique), Monaco, Andorre
  // et les Français qui vivent hors de France.
  paris: [],
}

// Endroits hors carte (liste sous la carte)
export type LieuHorsCarte = { code: string; nom: string; consulat: IdConsulat }

export const LIEUX_HORS_CARTE: LieuHorsCarte[] = [
  { code: '971', nom: 'Guadeloupe', consulat: 'paris' },
  { code: '972', nom: 'Martinique', consulat: 'paris' },
  { code: '973', nom: 'Guyane', consulat: 'paris' },
  { code: '974', nom: 'La Réunion', consulat: 'paris' },
  { code: '975', nom: 'Saint-Pierre-et-Miquelon', consulat: 'paris' },
  { code: '976', nom: 'Mayotte', consulat: 'paris' },
  { code: '986', nom: 'Wallis-et-Futuna', consulat: 'noumea' },
  { code: '987', nom: 'Polynésie française', consulat: 'noumea' },
  { code: '988', nom: 'Nouvelle-Calédonie', consulat: 'noumea' },
  { code: 'MC', nom: 'Monaco', consulat: 'paris' },
  { code: 'AD', nom: 'Andorre', consulat: 'paris' },
  { code: 'ETR', nom: "J'habite hors de France", consulat: 'paris' },
]

const CONSULAT_DU_DEPARTEMENT = new Map<string, IdConsulat>()
for (const [id, codes] of Object.entries(PAR_CONSULAT))
  for (const code of codes) CONSULAT_DU_DEPARTEMENT.set(code, id as IdConsulat)

export function consulatDe(code: string): IdConsulat | null {
  const hors = LIEUX_HORS_CARTE.find((l) => l.code === code)
  if (hors) return hors.consulat
  if (!CONTOURS_DEPARTEMENTS.some((d) => d.code === code)) return null
  return CONSULAT_DU_DEPARTEMENT.get(code) ?? 'paris'
}

// Tous les lieux qu'on peut choisir (pour la recherche) : départements + hors carte
export type Lieu = { code: string; nom: string }

export const TOUS_LES_LIEUX: Lieu[] = [
  ...CONTOURS_DEPARTEMENTS.map((d) => ({ code: d.code, nom: d.nom })),
  ...LIEUX_HORS_CARTE.map((l) => ({ code: l.code, nom: l.nom })),
]

export function nomDuLieu(code: string): string {
  return TOUS_LES_LIEUX.find((l) => l.code === code)?.nom ?? code
}

// Recherche par nom ou numéro, sans tenir compte des accents ni des majuscules
function simplifier(t: string): string {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[-'’]/g, ' ').trim()
}

export function chercherLieux(texte: string, max = 6): Lieu[] {
  const q = simplifier(texte)
  if (!q) return []
  const commenceNum = TOUS_LES_LIEUX.filter((l) => simplifier(l.code).startsWith(q))
  const parNom = TOUS_LES_LIEUX.filter(
    (l) => !commenceNum.includes(l) && simplifier(l.nom).includes(q),
  )
  return [...commenceNum, ...parNom].slice(0, max)
}

// ---------- Le jour du dépôt (écran « Déposer mon dossier ») ----------

// Quand venir déposer, selon le consulat
export const DEPOT: Record<IdConsulat, string> = {
  paris: 'Du lundi au vendredi, de 9 h 30 à 12 h 30, uniquement sur rendez-vous.',
  lyon: "À l'heure de ton rendez-vous.",
  marseille: "À l'heure de ton rendez-vous.",
  strasbourg:
    "Sans rendez-vous, aux heures d'ouverture : arrive au moins une heure avant la fermeture.",
  noumea: 'Contacte le bureau par e-mail ou par téléphone avant de venir.',
}

// Consulats dont la page officielle précise : ticket de retrait, et aucun envoi ni retour
// du passeport par la poste
export const SANS_ENVOI_POSTAL: IdConsulat[] = ['paris', 'lyon', 'marseille']

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Seuls les textes changent : adresses, villes, couleurs et pages restent ceux du français.
// Les noms des départements restent en français (ce sont des noms propres).

export const CONSULATS_VERIFIE_LE_EN = '2 December 2026'

export const CONSULATS_EN: Record<
  IdConsulat,
  Pick<Consulat, 'nom' | 'rendezVous' | 'calendrier' | 'delai' | 'retrait'>
> = {
  paris: {
    nom: 'Embassy of Japan in France',
    rendezVous: [
      'An appointment is required to submit your application.',
      'Submission Monday to Friday, 9:30 am to 12:30 pm, by appointment only.',
      'You request an appointment from the official page, when the calendar is open.',
    ],
    calendrier:
      'The 2026 calendar is full (no waiting list). The 2027 one should open during December 2026, no date announced: check the official page regularly.',
    delai: 'About 5 working days.',
    retrait:
      'Monday to Friday, 2:30 pm to 5 pm, no appointment, with the original ticket. Someone else can go for you with this ticket.',
  },
  lyon: {
    nom: 'Consular Office of Japan in Lyon',
    rendezVous: [
      'Appointment requests by e-mail only (not by phone), using the link on the official page: it shows the questions to answer.',
      'Don’t attach any documents, except proof of address if the address in your passport is not in Auvergne-Rhône-Alpes.',
      'For an appointment for two, send a single request for both people.',
      'No answer within 7 working days? Call the consulate.',
    ],
    calendrier:
      '2027 appointments: requests from Thursday 3 December 2026 at midnight, for submission from January 2027. E-mails sent earlier are not processed.',
    delai: '5 working days.',
    retrait:
      '9 am to 12 pm and 1:45 pm to 4:30 pm, no appointment, in person or by someone else with the original ticket.',
  },
  marseille: {
    nom: 'Consulate-General of Japan in Marseille',
    rendezVous: [
      'The 2027 arrangements will be published on the official page. The date is not given by phone or e-mail.',
      'Submission in person, and only with a complete application.',
    ],
    calendrier:
      '2026 calendar: registrations closed (maximum reached). Information for 2027 is coming.',
    delai: 'At least one week.',
    retrait:
      '9 am to 12 pm and 1:45 pm to 4:30 pm, no appointment, in person or by someone else with the original ticket and their own ID.',
  },
  strasbourg: {
    nom: 'Consulate-General of Japan in Strasbourg',
    rendezVous: [
      'No appointment: you come directly to submit your application.',
      'Arrive at least one hour before closing time.',
    ],
    calendrier: '2026 quota reached. Applications resume from 4 January 2027.',
    delai: 'About a week after the application is accepted.',
    retrait: 'See the consulate’s official page.',
  },
  noumea: {
    nom: 'Consular Office of Japan in Nouméa',
    rendezVous: ['Contact the office by e-mail or phone before coming.'],
    calendrier:
      'The official page gives no information on Working Holiday appointments: contact the office.',
    delai: 'Check with the consular office.',
    retrait: 'Check with the consular office.',
  },
}

export const DEPOT_EN: Record<IdConsulat, string> = {
  paris: 'Monday to Friday, 9:30 am to 12:30 pm, by appointment only.',
  lyon: 'At the time of your appointment.',
  marseille: 'At the time of your appointment.',
  strasbourg: 'No appointment, during opening hours: arrive at least one hour before closing.',
  noumea: 'Contact the office by e-mail or phone before coming.',
}

// Noms anglais des lieux hors carte (les autres gardent leur nom français)
export const LIEUX_HORS_CARTE_EN: Record<string, string> = {
  '973': 'French Guiana',
  '974': 'Réunion',
  '975': 'Saint Pierre and Miquelon',
  '986': 'Wallis and Futuna',
  '987': 'French Polynesia',
  '988': 'New Caledonia',
  AD: 'Andorra',
  ETR: 'I live outside France',
}

// Le consulat dans la langue de l'appli (anglais = true : textes de CONSULATS_EN)
export function consulatTraduit(id: IdConsulat, anglais: boolean): Consulat {
  return anglais ? { ...CONSULATS[id], ...CONSULATS_EN[id] } : CONSULATS[id]
}

// Nom d'un lieu dans la langue de l'appli
export function nomDuLieuTraduit(code: string, anglais: boolean): string {
  return (anglais && LIEUX_HORS_CARTE_EN[code]) || nomDuLieu(code)
}
