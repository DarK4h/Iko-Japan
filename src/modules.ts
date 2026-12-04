// Les 7 modules de l'accueil : nom, description, couleur et écran.
// Pour ouvrir un module, il suffit de lui donner un « vers » (le nom de son écran).

import {
  IconAlertTriangle,
  IconBriefcase,
  IconFileText,
  IconHome,
  IconLanguage,
  IconLicense,
  IconLuggage,
  IconMap,
  IconRoute,
  IconSun,
  IconMapPin,
  IconBuildingBank,
  IconCalendarEvent,
  IconChecklist,
  IconConfetti,
  IconPlane,
  IconSchool,
  IconShoppingCart,
  IconUserCheck,
  type Icon,
} from '@tabler/icons-react'
import { VILLES } from './data/carte'
import { CONSULATS, consulatDe } from './data/consulats'
import { estEligible, type ProgressionDossier } from './data/dossierPvt'
import { estRempli, jourDAujourdhui, lireItineraire } from './itineraire'
import { localeDates, t } from './langue'
import type { Ecran } from './navigation'
import type { Situation, TypeVisa } from './profil'
import type { CSSProperties } from 'react'

// Le nom de chaque ville (tuile « Aujourd'hui »)
const VILLE_NOMS: Record<string, string> = Object.fromEntries(VILLES.map((v) => [v.id, v.nom]))

// « 2027-01-15 » → « 15 janv. »
function dateCourte(date: string): string {
  const [a, mo, j] = date.split('-').map(Number)
  return new Date(a, mo - 1, j).toLocaleDateString(localeDates(), {
    day: 'numeric',
    month: 'short',
  })
}

export type Module = {
  id: string // sert aussi à trouver sa couleur dans index.css (--m-<id>)
  titre: string
  description: string
  icone: Icon
  vers?: Ecran // absent = « Bientôt »
  couleur?: string // couleur d'un autre module (--m-<couleur>) ; par défaut, celle de « id »
  verrou?: string // tuile verrouillée : la raison, affichée avec un cadenas
}

export const MODULES: Module[] = [
  {
    id: 'apprendre',
    titre: 'Apprendre',
    description: 'Kana, vocabulaire, phrases',
    icone: IconLanguage,
    vers: 'apprendre',
  },
  {
    id: 'depart',
    titre: 'Avant le départ',
    description: 'Visa, assurance',
    icone: IconPlane,
    vers: 'depart',
  },
  {
    id: 'arrivee',
    titre: "À l'arrivée",
    description: 'Mairie, carte, banque',
    icone: IconFileText,
    vers: 'arrivee',
  },
  {
    id: 'logement',
    titre: 'Logement',
    description: 'Share houses, appartements',
    icone: IconHome,
    vers: 'logement',
  },
  {
    id: 'travail',
    titre: 'Travail',
    description: 'Trouver un petit boulot',
    icone: IconBriefcase,
    vers: 'travail',
  },
  {
    id: 'pratique',
    titre: 'Au quotidien',
    description: 'Konbini, transports, tri',
    icone: IconShoppingCart,
    vers: 'pratique',
  },
  {
    id: 'urgences',
    titre: 'Urgences',
    description: 'Numéros utiles, santé, séisme',
    icone: IconAlertTriangle,
    vers: 'urgences',
  },
]

// Le mot japonais de chaque module : son kanji est affiché en grand, en fond de l'en-tête,
// et sa lecture sous le titre (petite touche japonaise, on apprend un mot au passage).
export type MotDuModule = {
  kanji: string // le mot écrit en entier (kanji + kana), affiché en filigrane
  kana: string
  romaji: string // Hepburn
}

export const MOTS_DES_MODULES: Record<string, MotDuModule> = {
  apprendre: { kanji: '学ぶ', kana: 'まなぶ', romaji: 'manabu' }, // apprendre
  depart: { kanji: '出発', kana: 'しゅっぱつ', romaji: 'shuppatsu' }, // le départ
  arrivee: { kanji: '手続き', kana: 'てつづき', romaji: 'tetsuzuki' }, // les démarches
  logement: { kanji: '住まい', kana: 'すまい', romaji: 'sumai' }, // le logement
  travail: { kanji: '仕事', kana: 'しごと', romaji: 'shigoto' }, // le travail
  pratique: { kanji: '毎日', kana: 'まいにち', romaji: 'mainichi' }, // chaque jour
  urgences: { kanji: '緊急', kana: 'きんきゅう', romaji: 'kinkyū' }, // l'urgence
  voyage: { kanji: '旅', kana: 'たび', romaji: 'tabi' }, // le voyage
  'mon-visa': { kanji: 'ビザ', kana: 'ビザ', romaji: 'biza' }, // le visa
  etudes: { kanji: '留学', kana: 'りゅうがく', romaji: 'ryūgaku' }, // les études à l'étranger
  proximite: { kanji: '近く', kana: 'ちかく', romaji: 'chikaku' }, // tout près
  explorer: { kanji: '地図', kana: 'ちず', romaji: 'chizu' }, // la carte (géographique)
  itineraire: { kanji: '旅程', kana: 'りょてい', romaji: 'ryotei' }, // l'itinéraire du voyage
  aujourdhui: { kanji: '今日', kana: 'きょう', romaji: 'kyō' }, // aujourd'hui
  reglages: { kanji: '設定', kana: 'せってい', romaji: 'settei' }, // les réglages
}

// Couleurs d'un module pour son écran : --mod-fond et --mod-texte (voir index.css).
// À mettre sur l'en-tête et sur le contenu (icônes des blocs repliés).
export function couleursModule(id: string): CSSProperties {
  return {
    '--mod-fond': `var(--m-${id})`,
    '--mod-texte': `var(--m-${id}-texte)`,
  } as CSSProperties
}

// Titres et descriptions en anglais (voir langue.ts)
const EN: Record<string, { titre: string; description: string }> = {
  apprendre: { titre: 'Learn', description: 'Kana, vocabulary, phrases' },
  depart: { titre: 'Before you go', description: 'Visa, insurance' },
  arrivee: { titre: 'On arrival', description: 'City hall, card, bank' },
  logement: { titre: 'Housing', description: 'Share houses, apartments' },
  travail: { titre: 'Work', description: 'Find a part-time job' },
  pratique: { titre: 'Daily life', description: 'Konbini, transport, recycling' },
  urgences: { titre: 'Emergencies', description: 'Useful numbers, health, earthquakes' },
}

// Le module dans la langue choisie
function traduit(m: Module): Module {
  const en = EN[m.id]
  return en
    ? { ...m, titre: t(m.titre, en.titre), description: t(m.description, en.description) }
    : m
}

// Les modules propres à une situation (voyage, autre visa, études) : ils remplacent
// « Avant le départ » (pensé pour le PVT).
function preparerVoyage(auJapon: boolean): Module {
  return {
    id: 'voyage',
    titre: auJapon ? t('Mon voyage', 'My trip') : t('Préparer mon voyage', 'Plan my trip'),
    description: auJapon
      ? t('Argent, transports, savoir-vivre', 'Money, transport, etiquette')
      : t('Passeport, argent, transports', 'Passport, money, transport'),
    icone: IconLuggage,
    vers: 'voyage',
  }
}

// La tuile ouvre directement la page du visa choisi (« Quel visa ? »), sinon tous les visas
function monVisa(typeVisa: TypeVisa): Module {
  const parVisa: Record<TypeVisa, { description: string; vers: Ecran }> = {
    travail: {
      description: t('Visa de travail, COE, renouvellement', 'Work visa, COE, renewal'),
      vers: 'visa-travail',
    },
    conjoint: {
      description: t('Visa de conjoint, COE, papiers', 'Spouse visa, COE, documents'),
      vers: 'visa-conjoint',
    },
    famille: {
      description: t('Visa de famille, COE, papiers', 'Family visa, COE, documents'),
      vers: 'visa-conjoint',
    },
    autre: {
      description: t('Travail, mariage, études', 'Work, marriage, study'),
      vers: 'mon-visa',
    },
  }
  return {
    id: 'mon-visa',
    titre: t('Mon visa', 'My visa'),
    icone: IconLicense,
    ...parVisa[typeVisa],
  }
}

function mesEtudes(): Module {
  return {
    id: 'etudes',
    titre: t('Mes études', 'My studies'),
    description: t('Visa étudiant, petit boulot', 'Student visa, part-time job'),
    icone: IconSchool,
    vers: 'etudes',
  }
}

// « À proximité » : la carte des lieux autour de soi (konbini, toilettes, casiers…).
// Sur l'accueil une fois au Japon (en grand) ; avant, on l'ouvre depuis « Au quotidien ».
function aProximite(): Module {
  return {
    id: 'proximite',
    titre: t('À proximité', 'Nearby'),
    description: t(
      'Konbini, toilettes, casiers autour de toi',
      'Konbini, toilets, lockers around you',
    ),
    icone: IconMapPin,
    vers: 'proximite',
  }
}

// « Carte interactive » : les quartiers des grandes villes, pour tout le monde (avant et après
// le départ). En grand, en bas de l'accueil (au-dessus d'« Urgences »).
export function carteInteractive(): Module {
  return {
    id: 'explorer',
    titre: t('Carte interactive', 'Interactive map'),
    description: t('Villes, quartiers, où se loger', 'Cities, neighbourhoods, places to stay'),
    icone: IconMap,
    vers: 'explorer',
  }
}

// « Mon itinéraire » (voyage) : avant le départ, une tuile pour le préparer.
// Au Japon, seulement s'il a été rempli : la tuile « Aujourd'hui » (en grand, en haut) montre
// le programme du jour ; en dehors des jours prévus, « Mon itinéraire ».
function itineraireDuMoment(auJapon: boolean): Module | null {
  const it = lireItineraire()
  const mien: Module = {
    id: 'itineraire',
    titre: t('Mon itinéraire', 'My itinerary'),
    description: t('Mon voyage jour par jour', 'My trip day by day'),
    icone: IconRoute,
    vers: 'itineraire',
  }
  if (!auJapon) return mien
  if (!estRempli(it)) return null
  const aujourdhui = jourDAujourdhui(it)
  if (!aujourdhui) return mien
  const { programme, numero } = aujourdhui
  const morceaux = [
    VILLE_NOMS[programme.ville ?? ''],
    programme.lieux.length
      ? `${programme.lieux.length} ${programme.lieux.length > 1 ? t('lieux à voir', 'places to see') : t('lieu à voir', 'place to see')}`
      : null,
    programme.hebergement?.nom,
  ].filter(Boolean)
  return {
    id: 'aujourdhui',
    couleur: 'itineraire',
    titre: `${t("Aujourd'hui", 'Today')} · ${t('jour', 'day')} ${numero}`,
    description: morceaux.length
      ? morceaux.join(' · ')
      : t('Rien de prévu : profite !', 'Nothing planned: enjoy!'),
    icone: IconSun,
    vers: 'itineraire',
  }
}

function leModule(id: string): Module {
  return traduit(MODULES.find((m) => m.id === id)!)
}

// Les modules de l'accueil selon la situation (voyage, PVT, études, autre visa, j'y vis déjà)
// et le moment (avant le départ ou au Japon). « Urgences » est affichée en grand, à la fin.
//  - PVT avec le visa : tous les modules, sauf « Urgences » (utile seulement sur place).
//    Au Japon : « Avant le départ » disparaît, « À l'arrivée » devient « Administratif »,
//    et « Urgences » apparaît.
//  - Voyage : le voyage (en grand, en haut), apprendre, le quotidien et les urgences (pas de
//    démarches, de logement ni de travail : on ne s'installe pas).
//  - Études : comme le PVT, mais « Mes études » à la place de « Avant le départ ».
//  - Autre visa et « J'y vis déjà » : « Mon visa » à la place de « Avant le départ ».
//  « Mes études » et « Mon visa » restent au Japon (petit boulot, renouvellement du séjour).
export function modulesDuMoment(
  auJapon: boolean,
  situation: Situation = 'pvt',
  typeVisa: TypeVisa = 'autre',
): Module[] {
  if (situation === 'voyage') {
    const itineraire = itineraireDuMoment(auJapon)
    return [
      ...(itineraire?.id === 'aujourdhui' ? [itineraire] : []),
      preparerVoyage(auJapon),
      ...(auJapon ? [aProximite()] : []),
      ...(itineraire?.id === 'itineraire' ? [itineraire] : []),
      leModule('apprendre'),
      leModule('pratique'),
      carteInteractive(),
      leModule('urgences'),
    ]
  }
  const remplacant =
    situation === 'etudes'
      ? mesEtudes()
      : situation === 'visa' || situation === 'resident'
        ? monVisa(typeVisa)
        : null
  const liste = MODULES.map((m) => (m.id === 'depart' && remplacant ? remplacant : traduit(m)))
  if (!auJapon && situation !== 'resident')
    return [...liste.filter((m) => m.id !== 'urgences'), carteInteractive()]
  return [
    aProximite(),
    ...liste
      .filter((m) => m.id !== 'depart' && m.id !== 'urgences')
      .map((m) => (m.id === 'arrivee' ? { ...m, titre: t('Administratif', 'Paperwork') } : m)),
    carteInteractive(),
    leModule('urgences'),
  ]
}

// Profil « Je prépare mon dossier PVT » (pas encore de visa) : les tuiles de l'accueil.
// Au début, seules « Vérifier mon éligibilité » et « Apprendre » s'ouvrent ; les autres sont
// visibles mais verrouillées. Une fois éligible, la tuile Éligibilité disparaît (elle reste
// dans les Réglages) et les étapes se débloquent, dans l'ordre du parcours.
export function modulesAvantVisa(dossier: ProgressionDossier): Module[] {
  const eligible = estEligible(dossier)
  const idConsulat = dossier.departement ? consulatDe(dossier.departement) : null
  const verrou = eligible ? undefined : t("Après l'éligibilité", 'After eligibility')
  const apprendre = traduit(MODULES.find((m) => m.id === 'apprendre')!)
  const etapes: Module[] = [
    {
      id: 'rendez-vous',
      couleur: 'logement',
      titre: t('Prendre rendez-vous', 'Book an appointment'),
      description: idConsulat
        ? `${t('Consulat :', 'Consulate:')} ${CONSULATS[idConsulat].ville}${dossier.dateRdv ? ' · ' + dateCourte(dossier.dateRdv) : ''}`
        : t('Ton consulat et ses dates', 'Your consulate and its dates'),
      icone: IconCalendarEvent,
      vers: 'rendez-vous',
      verrou,
    },
    {
      id: 'preparer',
      couleur: 'depart',
      titre: t('Préparer mon dossier', 'Prepare my application'),
      description: t('Les 8 pièces et leurs pièges', 'The 8 documents and their pitfalls'),
      icone: IconChecklist,
      vers: 'preparer-dossier',
      verrou,
    },
    {
      id: 'deposer',
      couleur: 'travail',
      titre: t('Déposer mon dossier', 'Submit my application'),
      description: t('Dépôt, attente, retrait', 'Submission, waiting, pick-up'),
      icone: IconBuildingBank,
      vers: 'deposer-dossier',
      verrou,
    },
    {
      id: 'visa-obtenu',
      couleur: 'pratique',
      titre: t("J'ai obtenu mon visa !", 'I got my visa!'),
      description: t('Lance le compte à rebours des 12 mois', 'Start the 12-month countdown'),
      icone: IconConfetti,
      vers: 'visa-obtenu',
      verrou,
    },
  ]
  const eligibilite: Module = {
    id: 'eligibilite',
    couleur: 'arrivee',
    titre: t('Vérifier mon éligibilité', 'Check my eligibility'),
    description: t('Les 6 conditions du PVT Japon', 'The 6 conditions of the PVT'),
    icone: IconUserCheck,
    vers: 'eligibilite',
  }
  // Ordre pensé pour la grille à 2 colonnes (la tuile « visa obtenu » prend toute la largeur).
  const [rendezVous, preparer, deposer, visaObtenu] = etapes
  return eligible
    ? [rendezVous, preparer, deposer, apprendre, visaObtenu, carteInteractive()]
    : [eligibilite, apprendre, rendezVous, preparer, deposer, visaObtenu, carteInteractive()]
}
