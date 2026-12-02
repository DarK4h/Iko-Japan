// Liens utiles « Avant le départ » : assurance et logement.
//
// Pour ajouter un lien : copie un bloc { nom, url, ... } et change le texte.
// Pense à mettre à jour VERIFIE_LE quand tu revérifies les liens et les prix.
// Ce sont des propositions, jamais des obligations, et on ne copie pas le contenu
// des autres sites : on donne juste le lien.

export const VERIFIE_LE = '2 décembre 2026'

export type LienUtile = {
  nom: string
  url: string
  description: string
  budget?: string // estimation très approximative
}

// ---------- Assurance ----------

export const ASSURANCE_POINTS_CLES: string[] = [
  "Pour le PVT Japon, une assurance privée n'est pas exigée pour obtenir le visa, mais elle est fortement recommandée (hospitalisation, rapatriement, responsabilité civile).",
  'Sur place, si tu restes plus de 3 mois, tu dois t\'inscrire à l\'assurance santé publique japonaise, le 国民健康保険 (kokumin kenkō hoken), à la mairie de ton quartier.',
  "L'assurance japonaise ne couvre pas le rapatriement en France : c'est une des raisons de garder aussi une assurance privée.",
]

export const ASSURANCES: LienUtile[] = [
  {
    nom: 'Guide assurance PVT Japon (pvtistes.net)',
    url: 'https://pvtistes.net/assurance-pvt-japon/',
    description:
      "La page de référence : faut-il une assurance, comment marche la sécu japonaise, que faire en cas de retour anticipé.",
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
    description: 'Assurance pensée pour les visas vacances-travail. Cherche « Cap Working Holiday » sur le site.',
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
// Classés du plus cher au moins cher dans chaque groupe.

export type GroupeLogement = {
  titre: string
  explication: string
  liens: LienUtile[]
}

export const LOGEMENT: GroupeLogement[] = [
  {
    titre: 'Les premiers jours (court séjour)',
    explication:
      "Pour atterrir tranquille et chercher sur place. Prix à la nuit : sur un mois entier, ça revient vite plus cher qu'une share house.",
    liens: [
      {
        nom: 'Booking.com',
        url: 'https://www.booking.com/',
        description: 'Hôtels, « business hotels », appartements.',
        budget: 'souvent 8 000 à 20 000 ¥ la nuit à Tokyo',
      },
      {
        nom: 'Airbnb',
        url: 'https://www.airbnb.fr/',
        description: 'Logements chez l\'habitant ou entiers. Des réductions existent au mois.',
        budget: 'très variable, souvent 6 000 à 20 000 ¥ la nuit',
      },
      {
        nom: 'Hostelworld',
        url: 'https://www.hostelworld.com/',
        description: 'Auberges de jeunesse et hôtels capsules : le moins cher pour quelques nuits.',
        budget: 'souvent 2 500 à 6 000 ¥ la nuit en dortoir',
      },
    ],
  },
  {
    titre: 'Pour s\'installer (plusieurs mois)',
    explication:
      'Une share house (maison partagée) est la solution la plus courante en PVT : meublée, sans garant japonais, souvent avec un contrat en anglais.',
    liens: [
      {
        nom: 'GaijinPot Apartments',
        url: 'https://apartments.gaijinpot.com/',
        description:
          "Appartements classiques pour étrangers. Attention aux frais d'entrée (caution, « key money », agence) qui peuvent faire plusieurs mois de loyer.",
        budget: 'studio souvent 70 000 à 100 000 ¥ / mois à Tokyo, plus les frais d\'entrée',
      },
      {
        nom: 'Social Apartment',
        url: 'https://www.social-apartment.com/',
        description: 'Résidences partagées récentes, avec de grands espaces communs.',
        budget: 'plutôt dans le haut de gamme des share houses',
      },
      {
        nom: 'Borderless House',
        url: 'https://www.borderless-house.com/',
        description: 'Share houses qui mélangent Japonais et étrangers : idéal pour pratiquer.',
        budget: 'environ 50 000 à 95 000 ¥ / mois',
      },
      {
        nom: 'Sakura House',
        url: 'https://www.sakura-house.com/',
        description: 'Chambres, dortoirs et appartements meublés à Tokyo et Kyoto, depuis 1992.',
        budget: 'environ 35 000 à 80 000 ¥ / mois',
      },
      {
        nom: 'Oakhouse',
        url: 'https://www.oakhouse.jp/eng',
        description: 'Un des plus grands réseaux de share houses, beaucoup de choix.',
        budget: 'environ 30 000 à 90 000 ¥ / mois, plus des charges mensuelles',
      },
      {
        nom: 'Cross House',
        url: 'https://x-house.co.jp/en/',
        description: 'Share houses à petit prix, réservation en ligne.',
        budget: 'souvent parmi les moins chères',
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
        budget: 'de 20 000 à plus de 80 000 ¥ / mois selon les annonces',
      },
      {
        nom: 'ひつじ不動産 (Hitsuji Fudōsan)',
        url: 'https://www.hituji.jp/',
        description: 'Le grand portail japonais des share houses (site en japonais).',
        budget: 'tous les budgets',
      },
    ],
  },
]
