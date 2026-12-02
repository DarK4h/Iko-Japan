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
      "Elles marchent dans la plupart des grandes villes. Sur beaucoup de téléphones, tu peux aussi en ajouter une au portefeuille (Wallet).",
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
    quand: "Dans les 14 jours après avoir une adresse",
    textes: [
      "C'est obligatoire : va au bureau de ton quartier (区役所, kuyakusho) ou de ta ville (市役所, shiyakusho) pour déclarer ton arrivée (転入届, tennyū todoke).",
      'Prends ta carte de résident et ton passeport. Ils écrivent ta nouvelle adresse au dos de la carte.',
      "Demande au passage une copie de ton certificat de résidence (住民票, jūminhyō) : on te la demandera souvent (banque, téléphone…).",
    ],
    liens: [
      {
        nom: 'Déclarer son arrivée (ministère, en anglais)',
        url: 'https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu/english/move-in_move-out.html',
        description: "Page officielle du ministère des Affaires intérieures sur l'inscription des résidents étrangers.",
      },
    ],
  },
  {
    id: 'assurance-pension',
    titre: "Assurance santé et pension (à la mairie)",
    quand: 'Le même jour que la mairie',
    textes: [
      "Si tu restes plus de 3 mois, l'inscription à l'assurance santé publique (国民健康保険, kokumin kenkō hoken) est obligatoire. Tu reçois une carte d'assurance : avec elle, tu paies en général 30 % des frais médicaux.",
      "Entre 20 et 59 ans, tu dois aussi être inscrit à la pension nationale (国民年金, kokumin nenkin).",
      "En quittant le Japon, tu peux demander un remboursement partiel de la pension (脱退一時金, dattai ichijikin) si tu as cotisé au moins 6 mois, dans les 2 ans après ton départ.",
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
      "Après ton inscription, tu reçois par courrier recommandé ton numéro personnel à 12 chiffres (マイナンバー, mai nanbā).",
      "Garde-le précieusement : il est demandé pour travailler, pour les impôts et souvent par la banque.",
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
      "Indispensable pour recevoir un salaire. Prends ta carte de résident, ton numéro de téléphone japonais et ton certificat de résidence.",
      "La banque postale japonaise (ゆうちょ銀行, Yūcho Ginkō) est souvent la plus accessible les premiers mois. Beaucoup d'autres banques demandent 6 mois de résidence.",
      'Les règles changent souvent : vérifie les conditions avant d\'y aller.',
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
