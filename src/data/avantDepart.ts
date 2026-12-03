// Liens utiles « Avant le départ » : assurance et logement.
//
// Pour ajouter un lien : copie un bloc { nom, url, ... } et change le texte.
// Pense à mettre à jour VERIFIE_LE quand tu revérifies les liens et les prix.
// Ce sont des propositions, jamais des obligations, et on ne copie pas le contenu
// des autres sites : on donne juste le lien.
// Logement : pas d'estimation de prix (choix du 2 décembre 2026) : les prix bougent trop,
// chacun regarde directement sur les sites.

export const VERIFIE_LE = '2 décembre 2026'

export type LienUtile = {
  nom: string
  url: string
  description: string
  budget?: string // prix indicatif (seulement quand une source fiable le donne)
}

// ---------- Assurance ----------

export const ASSURANCE_POINTS_CLES: string[] = [
  "Pour le PVT Japon, une assurance privée n'est pas exigée pour obtenir le visa, mais elle est fortement recommandée (hospitalisation, rapatriement, responsabilité civile).",
  "Sur place, si tu restes plus de 3 mois, tu dois t'inscrire à l'assurance santé publique japonaise, le 国民健康保険 (kokumin kenkō hoken), à la mairie de ton quartier.",
  "L'assurance japonaise ne couvre pas le rapatriement en France : c'est une des raisons de garder aussi une assurance privée.",
]

export const ASSURANCES: LienUtile[] = [
  {
    nom: 'Guide assurance PVT Japon (pvtistes.net)',
    url: 'https://pvtistes.net/assurance-pvt-japon/',
    description:
      'La page de référence : faut-il une assurance, comment marche la sécu japonaise, que faire en cas de retour anticipé.',
  },
  {
    nom: 'Globe PVT',
    url: 'https://pvtistes.net/assurance-pvt/',
    description: "L'assurance proposée par pvtistes.net pour les PVTistes.",
    budget: 'environ 430 € pour 12 mois (prix indiqué par pvtistes.net)',
  },
  {
    nom: 'Chapka, formule Cap Working Holiday',
    url: 'https://www.chapkadirect.fr/',
    description:
      'Assurance pensée pour les visas vacances-travail. Cherche « Cap Working Holiday » sur le site.',
    budget: 'environ 390 à 430 € pour 12 mois (selon les comparateurs)',
  },
  {
    nom: 'Assurance santé publique japonaise (en anglais)',
    url: 'https://www.studyinjapan.go.jp/en/life/insurance/',
    description:
      "Explication officielle (site du gouvernement japonais) de l'inscription au kokumin kenkō hoken.",
    budget: 'dépend de tes revenus et de ta commune',
  },
]

// ---------- Logement ----------

export type GroupeLogement = {
  titre: string
  explication: string
  liens: LienUtile[]
}

export const LOGEMENT: GroupeLogement[] = [
  {
    titre: 'Les premiers jours (court séjour)',
    explication: 'Pour arriver et avoir un toit le temps de chercher sur place.',
    liens: [
      {
        nom: 'Booking.com',
        url: 'https://www.booking.com/',
        description: 'Hôtels, « business hotels », appartements.',
      },
      {
        nom: 'Airbnb',
        url: 'https://www.airbnb.fr/',
        description: "Logements chez l'habitant ou entiers, à la nuit ou au mois.",
      },
      {
        nom: 'Hostelworld',
        url: 'https://www.hostelworld.com/',
        description: 'Auberges de jeunesse et hôtels capsules.',
      },
    ],
  },
  {
    titre: "Pour s'installer (plusieurs mois)",
    explication:
      'Une share house (maison partagée) est la solution la plus courante en PVT : meublée, souvent sans garant japonais et avec un contrat en anglais.',
    liens: [
      {
        nom: 'GaijinPot Apartments',
        url: 'https://apartments.gaijinpot.com/',
        description:
          "Appartements classiques pour étrangers. Renseigne-toi sur les frais d'entrée (caution, « key money », agence).",
      },
      {
        nom: 'Social Apartment',
        url: 'https://www.social-apartment.com/',
        description: 'Résidences partagées avec de grands espaces communs.',
      },
      {
        nom: 'Borderless House',
        url: 'https://www.borderless-house.com/',
        description: 'Share houses qui mélangent Japonais et étrangers : idéal pour pratiquer.',
      },
      {
        nom: 'Sakura House',
        url: 'https://www.sakura-house.com/',
        description: 'Chambres, dortoirs et appartements meublés à Tokyo et Kyoto, depuis 1992.',
      },
      {
        nom: 'Oakhouse',
        url: 'https://www.oakhouse.jp/eng',
        description: 'Un des plus grands réseaux de share houses.',
      },
      {
        nom: 'Cross House',
        url: 'https://x-house.co.jp/en/',
        description: 'Share houses avec réservation en ligne.',
      },
    ],
  },
  {
    titre: 'Pour comparer plein de share houses',
    explication: 'Des sites qui regroupent les annonces de nombreux propriétaires.',
    liens: [
      {
        nom: 'Tokyo Sharehouse',
        url: 'https://tokyosharehouse.com/eng/',
        description: 'Annonces de share houses dans tout le Japon, en anglais.',
      },
      {
        nom: 'ひつじ不動産 (Hitsuji Fudōsan)',
        url: 'https://www.hituji.jp/',
        description: 'Le grand portail japonais des share houses (site en japonais).',
      },
    ],
  },
]

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Même ordre que les listes françaises : chaque élément remplace les textes de l'élément
// français au même rang. Les adresses des liens restent celles du français.

export const VERIFIE_LE_EN = '2 December 2026'

export const ASSURANCE_POINTS_CLES_EN: string[] = [
  'For the Japan Working Holiday visa, private insurance is not required to get the visa (for French citizens), but it is strongly recommended (hospital, repatriation, liability).',
  'Once there, if you stay more than 3 months, you must join the Japanese public health insurance, 国民健康保険 (kokumin kenkō hoken), at your local city hall.',
  'Japanese insurance does not cover repatriation to your home country: that’s one of the reasons to keep a private insurance too.',
]

export const ASSURANCES_EN: Partial<LienUtile>[] = [
  {
    nom: 'Japan Working Holiday insurance guide (pvtistes.net, in French)',
    description:
      'The reference page: do you need insurance, how Japanese social security works, what to do if you come home early.',
  },
  {
    description: 'The insurance offered by pvtistes.net for Working Holiday makers.',
    budget: 'about €430 for 12 months (price given by pvtistes.net)',
  },
  {
    nom: 'Chapka, Cap Working Holiday plan',
    description:
      'Insurance designed for Working Holiday visas. Search for “Cap Working Holiday” on the site.',
    budget: 'about €390 to €430 for 12 months (according to comparison sites)',
  },
  {
    nom: 'Japanese public health insurance',
    description: 'Official explanation (Japanese government site) of joining kokumin kenkō hoken.',
    budget: 'depends on your income and your town',
  },
]

export const LOGEMENT_EN: { titre: string; explication: string; liens: Partial<LienUtile>[] }[] = [
  {
    titre: 'The first days (short stay)',
    explication: 'To arrive and have a roof over your head while you look around.',
    liens: [
      { description: 'Hotels, “business hotels”, apartments.' },
      { description: 'Rooms or whole homes, by the night or by the month.' },
      { description: 'Youth hostels and capsule hotels.' },
    ],
  },
  {
    titre: 'To settle in (several months)',
    explication:
      'A share house is the most common choice on a Working Holiday: furnished, often with no Japanese guarantor and with a contract in English.',
    liens: [
      {
        description:
          'Regular apartments for foreigners. Check the move-in costs (deposit, “key money”, agency fees).',
      },
      { description: 'Shared residences with large common areas.' },
      {
        description: 'Share houses mixing Japanese and foreign residents: ideal for practising.',
      },
      {
        description: 'Furnished rooms, dormitories and apartments in Tokyo and Kyoto, since 1992.',
      },
      { description: 'One of the largest share house networks.' },
      { description: 'Share houses with online booking.' },
    ],
  },
  {
    titre: 'To compare lots of share houses',
    explication: 'Sites that gather listings from many owners.',
    liens: [
      { description: 'Share house listings all over Japan, in English.' },
      { description: 'The big Japanese share house portal (site in Japanese).' },
    ],
  },
]
