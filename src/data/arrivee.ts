// Module « À l'arrivée » : les démarches à faire une fois au Japon, dans l'ordre.
//
// Sources officielles en priorité (sites du gouvernement japonais).
// Pas d'estimation de prix : les tarifs bougent, chacun regarde sur les sites.
// Pense à mettre à jour ARRIVEE_VERIFIE_LE quand tu revérifies.

import { signalerModification } from '../compte/modifications'
import type { LienUtile } from './avantDepart'
import type { Ecran } from '../navigation'

export const ARRIVEE_VERIFIE_LE = '3 décembre 2026'

export type EtapeArrivee = {
  id: string // ne pas changer : sert à retenir les étapes cochées
  titre: string
  quand: string
  textes: string[]
  liens?: LienUtile[]
  raccourci?: { ecran: Ecran; libelle: string } // bouton vers un écran de l'appli
}

export const ETAPES_ARRIVEE: EtapeArrivee[] = [
  {
    id: 'carte-residence',
    titre: 'Récupérer ta carte de résident',
    quand: "À l'aéroport",
    textes: [
      "La carte de résident (在留カード, zairyū kādo) est ta pièce d'identité au Japon. Garde-la toujours sur toi.",
      'Dans les grands aéroports (Narita, Haneda, Kansai, Chūbu…), elle est remise directement au contrôle. Sinon, elle arrive par courrier après ton inscription à la mairie.',
      "Note ses infos dans l'appli : tu les auras toujours sous la main.",
    ],
    liens: [
      {
        nom: "Qu'est-ce que la carte de résident ? (immigration, en japonais)",
        url: 'https://www.moj.go.jp/isa/applications/procedures/whatzairyu_00001.html',
        description: "Page officielle de l'Agence des services d'immigration.",
      },
    ],
    raccourci: { ecran: 'carte', libelle: 'Remplir ma carte de résident' },
  },
  {
    id: 'carte-ic',
    titre: 'Prendre une carte de transport (carte IC)',
    quand: 'Premiers jours',
    textes: [
      'Suica, PASMO ou ICOCA : des cartes à recharger pour le train, le métro, le bus, et même pour payer au konbini.',
      'Elles marchent dans la plupart des grandes villes. Sur beaucoup de téléphones, tu peux aussi en ajouter une au portefeuille (Wallet).',
    ],
    liens: [
      {
        nom: 'PASMO (en anglais)',
        url: 'https://www.pasmo.co.jp/en/',
        description: 'Site officiel : comment acheter, recharger et utiliser la carte.',
      },
    ],
  },
  {
    id: 'telephone',
    titre: 'Avoir un numéro de téléphone japonais',
    quand: 'Premiers jours',
    textes: [
      'Un numéro japonais est souvent demandé pour la banque, le logement ou un travail.',
      'Il faut en général ta carte de résident. Certains opérateurs demandent aussi un compte bancaire ou une carte bancaire japonaise : en attendant, une eSIM « data » peut dépanner.',
      'Compare les offres et les conditions directement sur les sites.',
    ],
    liens: [
      {
        nom: 'Sakura Mobile',
        url: 'https://www.sakuramobile.jp/',
        description: 'Opérateur pour étrangers, site et aide en anglais.',
      },
      {
        nom: 'Mobal',
        url: 'https://www.mobal.com/',
        description: 'SIM et eSIM pour étrangers, en anglais.',
      },
      {
        nom: 'Rakuten Mobile (en anglais)',
        url: 'https://network.mobile.rakuten.co.jp/en/',
        description: 'Grand opérateur japonais, avec une version anglaise du site.',
      },
      {
        nom: 'IIJmio',
        url: 'https://www.iijmio.jp/',
        description: 'Opérateur japonais à bas prix (site surtout en japonais).',
      },
    ],
  },
  {
    id: 'logement',
    titre: 'Trouver ton logement',
    quand: 'Premières semaines',
    textes: [
      "Il te faut une adresse fixe pour t'inscrire à la mairie, et donc pour la suite des démarches.",
    ],
    raccourci: { ecran: 'logement', libelle: 'Voir les liens logement' },
  },
  {
    id: 'mairie',
    titre: "T'inscrire à la mairie",
    quand: 'Dans les 14 jours après avoir une adresse',
    textes: [
      "C'est obligatoire : va au bureau de ton quartier (区役所, kuyakusho) ou de ta ville (市役所, shiyakusho) pour déclarer ton arrivée (転入届, tennyū todoke).",
      'Prends ta carte de résident et ton passeport. Ils écrivent ta nouvelle adresse au dos de la carte.',
      'Demande au passage une copie de ton certificat de résidence (住民票, jūminhyō) : on te la demandera souvent (banque, téléphone…).',
    ],
    liens: [
      {
        nom: 'Déclarer son arrivée (ministère, en anglais)',
        url: 'https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu/english/move-in_move-out.html',
        description:
          "Page officielle du ministère des Affaires intérieures sur l'inscription des résidents étrangers.",
      },
    ],
  },
  {
    id: 'assurance-pension',
    titre: 'Assurance santé et pension (à la mairie)',
    quand: 'Le même jour que la mairie',
    textes: [
      "Si tu restes plus de 3 mois, l'inscription à l'assurance santé publique (国民健康保険, kokumin kenkō hoken) est obligatoire. Tu reçois une carte d'assurance : avec elle, tu paies en général 30 % des frais médicaux.",
      'Entre 20 et 59 ans, tu dois aussi être inscrit à la pension nationale (国民年金, kokumin nenkin).',
      'En quittant le Japon, tu peux demander un remboursement partiel de la pension (脱退一時金, dattai ichijikin) si tu as cotisé au moins 6 mois, dans les 2 ans après ton départ.',
    ],
    liens: [
      {
        nom: 'Assurance santé publique (en anglais)',
        url: 'https://www.studyinjapan.go.jp/en/life/insurance/',
        description: 'Explication officielle du kokumin kenkō hoken.',
      },
      {
        nom: 'La pension nationale (Japan Pension Service, PDF en anglais)',
        url: 'https://www.nenkin.go.jp/service/pamphlet/kaigai/kokunenseido.files/2English.pdf',
        description: 'Qui doit cotiser, comment payer, les exonérations possibles.',
      },
      {
        nom: 'Remboursement en partant (Japan Pension Service, en anglais)',
        url: 'https://www.nenkin.go.jp/international/japanese-system/withdrawalpayment/payment.html',
        description: 'Conditions et formulaires du dattai ichijikin.',
      },
    ],
  },
  {
    id: 'my-number',
    titre: 'Recevoir ton My Number',
    quand: 'Quelques semaines après la mairie',
    textes: [
      'Après ton inscription, tu reçois par courrier recommandé ton numéro personnel à 12 chiffres (マイナンバー, mai nanbā).',
      'Garde-le précieusement : il est demandé pour travailler, pour les impôts et souvent par la banque.',
    ],
    liens: [
      {
        nom: 'My Number (Agence du numérique, en anglais)',
        url: 'https://www.digital.go.jp/en/policies/mynumber',
        description: 'Page officielle sur le My Number et la carte My Number.',
      },
    ],
  },
  {
    id: 'banque',
    titre: 'Ouvrir un compte bancaire',
    quand: 'Après la mairie',
    textes: [
      'Indispensable pour recevoir un salaire. Prends ta carte de résident, ton numéro de téléphone japonais et ton certificat de résidence.',
      "La banque postale japonaise (ゆうちょ銀行, Yūcho Ginkō) est souvent la plus accessible les premiers mois. Beaucoup d'autres banques demandent 6 mois de résidence.",
      "Les règles changent souvent : vérifie les conditions avant d'y aller.",
    ],
    liens: [
      {
        nom: 'Japan Post Bank (en anglais)',
        url: 'https://www.jp-bank.japanpost.jp/en/',
        description: 'Site officiel de la banque postale japonaise.',
      },
    ],
  },
]

// ---------- Étapes cochées (gardées sur le téléphone) ----------

const CLE = 'pvt.arrivee'

export function lireEtapesFaites(): string[] {
  try {
    const brut = localStorage.getItem(CLE)
    const lu = brut ? JSON.parse(brut) : null
    return Array.isArray(lu?.faites) ? lu.faites : []
  } catch {
    return []
  }
}

export function enregistrerEtapesFaites(faites: string[]): void {
  try {
    localStorage.setItem(CLE, JSON.stringify({ faites }))
    signalerModification('arrivee')
  } catch {
    // stockage indisponible : tant pis, rien de grave
  }
}

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Même ordre que ETAPES_ARRIVEE : chaque étape remplace les textes de l'étape française
// au même rang. Les liens gardent leur adresse (seuls le nom et la description changent).

export const ARRIVEE_VERIFIE_LE_EN = '3 December 2026'

export const ETAPES_ARRIVEE_EN: {
  titre: string
  quand: string
  textes: string[]
  liens?: Partial<LienUtile>[]
  raccourciLibelle?: string
}[] = [
  {
    titre: 'Get your residence card',
    quand: 'At the airport',
    textes: [
      'The residence card (在留カード, zairyū kādo) is your ID in Japan. Always carry it with you.',
      'At the main airports (Narita, Haneda, Kansai, Chūbu…), it’s handed to you at immigration. Otherwise, it comes by post after you register at city hall.',
      'Save its details in the app: you’ll always have them at hand.',
    ],
    liens: [
      {
        nom: 'What is the residence card? (immigration, in Japanese)',
        description: 'Official page of the Immigration Services Agency.',
      },
    ],
    raccourciLibelle: 'Fill in my residence card',
  },
  {
    titre: 'Get a transport card (IC card)',
    quand: 'First days',
    textes: [
      'Suica, PASMO or ICOCA: top-up cards for trains, the subway, buses, and even paying at the konbini.',
      'They work in most big cities. On many phones, you can also add one to your wallet (Wallet).',
    ],
    liens: [
      {
        nom: 'PASMO (in English)',
        description: 'Official site: how to buy, top up and use the card.',
      },
    ],
  },
  {
    titre: 'Get a Japanese phone number',
    quand: 'First days',
    textes: [
      'A Japanese number is often required for the bank, housing or a job.',
      'You usually need your residence card. Some carriers also ask for a Japanese bank account or card: in the meantime, a “data” eSIM can help.',
      'Compare offers and conditions directly on the websites.',
    ],
    liens: [
      { description: 'Carrier for foreigners, website and support in English.' },
      { description: 'SIM and eSIM for foreigners, in English.' },
      {
        nom: 'Rakuten Mobile (in English)',
        description: 'A big Japanese carrier, with an English version of its site.',
      },
      { description: 'Low-cost Japanese carrier (site mostly in Japanese).' },
    ],
  },
  {
    titre: 'Find a place to live',
    quand: 'First weeks',
    textes: ['You need a fixed address to register at city hall, and so for all the next steps.'],
    raccourciLibelle: 'See the housing links',
  },
  {
    titre: 'Register at city hall',
    quand: 'Within 14 days of having an address',
    textes: [
      'It’s compulsory: go to your ward office (区役所, kuyakusho) or city hall (市役所, shiyakusho) to report your arrival (転入届, tennyū todoke).',
      'Bring your residence card and passport. They write your new address on the back of the card.',
      'While you’re there, ask for a copy of your certificate of residence (住民票, jūminhyō): you’ll often be asked for it (bank, phone…).',
    ],
    liens: [
      {
        nom: 'Reporting your move-in (ministry, in English)',
        description:
          'Official page of the Ministry of Internal Affairs on registering foreign residents.',
      },
    ],
  },
  {
    titre: 'Health insurance and pension (at city hall)',
    quand: 'The same day as city hall',
    textes: [
      'If you stay more than 3 months, joining the public health insurance (国民健康保険, kokumin kenkō hoken) is compulsory. You get an insurance card: with it, you usually pay 30% of medical costs.',
      'Between 20 and 59, you must also join the national pension (国民年金, kokumin nenkin).',
      'When you leave Japan, you can claim a partial refund of the pension (脱退一時金, dattai ichijikin) if you paid in for at least 6 months, within 2 years of leaving.',
    ],
    liens: [
      {
        nom: 'Public health insurance (in English)',
        description: 'Official explanation of kokumin kenkō hoken.',
      },
      {
        nom: 'The national pension (Japan Pension Service, PDF in English)',
        description: 'Who must pay, how to pay, possible exemptions.',
      },
      {
        nom: 'Refund when leaving (Japan Pension Service, in English)',
        description: 'Conditions and forms for the dattai ichijikin.',
      },
    ],
  },
  {
    titre: 'Receive your My Number',
    quand: 'A few weeks after city hall',
    textes: [
      'After registering, you receive your personal 12-digit number (マイナンバー, mai nanbā) by registered post.',
      'Keep it safe: it’s needed for work, for taxes and often by the bank.',
    ],
    liens: [
      {
        nom: 'My Number (Digital Agency, in English)',
        description: 'Official page about My Number and the My Number card.',
      },
    ],
  },
  {
    titre: 'Open a bank account',
    quand: 'After city hall',
    textes: [
      'Essential for getting paid. Bring your residence card, your Japanese phone number and your certificate of residence.',
      'The Japan Post Bank (ゆうちょ銀行, Yūcho Ginkō) is often the most accessible in the first months. Many other banks require 6 months of residence.',
      'The rules change often: check the conditions before you go.',
    ],
    liens: [
      {
        nom: 'Japan Post Bank (in English)',
        description: 'Official site of the Japan Post Bank.',
      },
    ],
  },
]
