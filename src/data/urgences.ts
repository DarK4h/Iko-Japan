// Module Urgences : les numéros à appeler, que faire en cas de séisme ou de tsunami,
// se soigner, et en cas de perte ou de vol.
//
// Sources (vérifiées le 3 décembre 2026) :
//  - JNTO (office du tourisme japonais), page « Sécurité au Japon » :
//    https://www.japan.travel/fr/plan/emergencies/ (110, 119, hotline 24 h/24, kōban, apps)
//  - Agence japonaise du tourisme, site « Safety tips » (consignes séisme et tsunami) :
//    https://www.jnto.go.jp/safety-tips/eng/emergency/index.html
//  - France Diplomatie, Japon, contacts utiles (ambassade de France à Tokyo)
//  - TELL Japan, page Lifeline (numéro gratuit actuel)
//  - Agence de gestion des incendies et catastrophes (FDMA) : le #7119 n'existe pas partout

import type { LienUtile } from './avantDepart'
import type { Mot } from './vocabulaire'

export const URGENCES_VERIFIE_LE = '3 décembre 2026'

export type Numero = {
  numero: string // tel qu'affiché
  appel: string // ce que compose le téléphone (lien tel:)
  titre: string
  texte: string
  urgent?: boolean // les deux grands numéros, affichés en gros et en rouge
}

export const NUMEROS: Numero[] = [
  {
    numero: '110',
    appel: '110',
    titre: 'Police',
    texte: 'Vol, agression, accident de la route. Gratuit, 24 h/24.',
    urgent: true,
  },
  {
    numero: '119',
    appel: '119',
    titre: 'Pompiers et ambulance',
    texte:
      "Incendie, malaise, blessure grave. Gratuit, 24 h/24. On te demande d'abord : « kaji desu ka, kyūkyū desu ka ? » (incendie ou urgence médicale ?).",
    urgent: true,
  },
  {
    numero: '050-3816-2787',
    appel: '+815038162787',
    titre: 'Japan Visitor Hotline (en anglais)',
    texte:
      'La ligne d’assistance du tourisme japonais : maladie, catastrophe, accident. 24 h/24, en anglais, chinois et coréen.',
  },
  {
    numero: '03-5798-6000',
    appel: '+81357986000',
    titre: 'Ambassade de France à Tokyo',
    texte: 'Passeport perdu ou volé, problème grave (accident, arrestation, hospitalisation).',
  },
  {
    numero: '03-3501-0110',
    appel: '+81335010110',
    titre: 'Police de Tokyo, en anglais',
    texte: "Pour un conseil ou une question, en anglais. Pour une urgence, c'est le 110.",
  },
  {
    numero: '#7119',
    appel: '#7119',
    titre: 'Conseil médical (pas partout)',
    texte:
      'Pas sûr(e) qu’il faille une ambulance ? Dans beaucoup de régions, ce numéro te conseille (surtout en japonais). Il n’existe pas partout : si ça ne marche pas, appelle la Japan Visitor Hotline.',
  },
  {
    numero: '0800-300-8355',
    appel: '08003008355',
    titre: 'TELL Lifeline (écoute, en anglais)',
    texte:
      'Si ça ne va pas moralement : une écoute en anglais, gratuite. Les horaires sont sur leur site.',
  },
]

export type Consignes = { titre: string; points: string[] }

export const SEISME: Consignes[] = [
  {
    titre: 'Pendant la secousse',
    points: [
      'Protège ta tête et mets-toi sous une table solide.',
      'À l’intérieur, ne te précipite pas dehors : c’est souvent plus sûr de rester.',
      'Dans la rue, protège ta tête avec ton sac et éloigne-toi des bâtiments (chutes de vitres, d’enseignes).',
      'Dans un ascenseur, appuie sur tous les boutons d’étage et sors au premier arrêt.',
      'Si ton téléphone sonne l’alerte séisme (kinkyū jishin sokuhō), mets-toi à l’abri tout de suite, même si tu ne sens encore rien.',
    ],
  },
  {
    titre: 'Après la secousse',
    points: [
      'Suis les consignes du personnel (hôtel, gare, magasin).',
      'Éteins toute flamme : le feu est le danger le plus grave après un séisme.',
      'Ne prends pas l’ascenseur. Attention aux répliques.',
      'Suis les infos sur NHK World ou l’appli Safety tips (en anglais).',
    ],
  },
  {
    titre: 'Au bord de la mer ou d’une rivière : tsunami',
    points: [
      'Si ça secoue fort, ou faiblement mais longtemps, pars tout de suite en hauteur ou dans un abri anti-tsunami, sans attendre l’alerte.',
      'Les vagues reviennent plusieurs fois : ne redescends pas avant la fin de l’alerte.',
    ],
  },
  {
    titre: 'À préparer dès maintenant',
    points: [
      'Repère les sorties de secours de ton logement.',
      'Installe l’appli « Safety tips » : alertes séisme, tsunami et météo en anglais.',
      'Garde ton téléphone chargé, et si possible une batterie externe.',
    ],
  },
]

export const SANTE: string[] = [
  'Pour une urgence grave, appelle le 119.',
  'Sinon, la Japan Visitor Hotline (24 h/24, en anglais) peut t’orienter vers un hôpital qui accueille les étrangers.',
  'L’ambassade de France publie une liste de médecins qui parlent français ou anglais.',
  'Garde sur toi ta carte d’assurance (et ta carte d’assurance santé japonaise si tu en as une) : les soins coûtent cher sans assurance.',
]

export const PERTE_VOL: string[] = [
  'Va au kōban, le petit poste de police du quartier : les objets perdus y sont souvent rapportés.',
  'En cas de vol, demande un rapport de police : il est exigé par l’assurance et pour refaire un passeport.',
  'Passeport perdu ou volé : contacte l’ambassade de France (ou le consulat à Kyoto).',
  'Garde une copie de ton passeport et de ta carte de résident, séparée des originaux.',
]

// Mots à reconnaître (affiches, alertes). Vérifiés par « npm run verifier-vocabulaire ».
export const MOTS_URGENCES: Mot[] = [
  { id: 'u-jishin', kana: 'じしん', kanji: '地震', romaji: 'jishin', fr: 'Séisme' },
  {
    id: 'u-kinkyu-jishin-sokuho',
    kana: 'きんきゅうじしんそくほう',
    kanji: '緊急地震速報',
    romaji: 'kinkyū jishin sokuhō',
    fr: 'Alerte séisme (sur le téléphone, la télé)',
  },
  { id: 'u-tsunami', kana: 'つなみ', kanji: '津波', romaji: 'tsunami', fr: 'Tsunami' },
  {
    id: 'u-hinanjo',
    kana: 'ひなんじょ',
    kanji: '避難所',
    romaji: 'hinanjo',
    fr: 'Abri, lieu de refuge',
    note: 'Souvent indiqué par des panneaux verts dans les rues.',
  },
  {
    id: 'u-hijoguchi',
    kana: 'ひじょうぐち',
    kanji: '非常口',
    romaji: 'hijōguchi',
    fr: 'Sortie de secours',
  },
  { id: 'u-koban', kana: 'こうばん', kanji: '交番', romaji: 'kōban', fr: 'Petit poste de police' },
  { id: 'u-byoin', kana: 'びょういん', kanji: '病院', romaji: 'byōin', fr: 'Hôpital' },
]

export const LIENS_URGENCES: LienUtile[] = [
  {
    nom: 'Appli Safety tips',
    url: 'https://www.jnto.go.jp/safety-tips/eng/app.html',
    description: 'L’appli officielle : alertes séisme, tsunami, météo, en anglais.',
  },
  {
    nom: 'Japan Visitor Hotline',
    url: 'https://www.japan.travel/en/plan/hotline/',
    description: 'La ligne d’assistance 24 h/24 du tourisme japonais.',
  },
  {
    nom: 'Japan Safe Travel Information',
    url: 'https://www.japan.travel/en/japan-safe-travel-information/',
    description: 'Les alertes en cours (catastrophes, transports), en anglais.',
  },
  {
    nom: 'NHK World-Japan (appli)',
    url: 'https://www3.nhk.or.jp/nhkworld/en/app/',
    description: 'Les infos japonaises en anglais, en direct pendant une catastrophe.',
  },
  {
    nom: 'Médecins qui parlent français (ambassade)',
    url: 'https://jp.ambafrance.org/Liste-de-notoriete-medicale',
    description: 'La liste de l’ambassade de France au Japon.',
  },
  {
    nom: 'France Diplomatie : contacts utiles au Japon',
    url: 'https://www.diplomatie.gouv.fr/fr/information-par-pays/japon/conseils-aux-voyageurs-contacts-utiles',
    description: 'Ambassade, consulat de Kyoto, hôpitaux de Tokyo.',
  },
  {
    nom: 'Fil d’Ariane',
    url: 'https://pastel.diplomatie.gouv.fr/fildariane/',
    description: 'Inscris ton voyage : l’ambassade peut te prévenir et te joindre en cas de crise.',
  },
  {
    nom: 'TELL Lifeline',
    url: 'https://telljp.com/lifeline/',
    description: 'Écoute en anglais, par téléphone ou par chat, et ses horaires.',
  },
]
