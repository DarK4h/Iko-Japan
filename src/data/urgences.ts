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
export const URGENCES_VERIFIE_LE_EN = '3 December 2026'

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
  {
    id: 'u-jishin',
    kana: 'じしん',
    kanji: '地震',
    romaji: 'jishin',
    fr: 'Séisme',
    en: 'Earthquake',
  },
  {
    id: 'u-kinkyu-jishin-sokuho',
    kana: 'きんきゅうじしんそくほう',
    kanji: '緊急地震速報',
    romaji: 'kinkyū jishin sokuhō',
    fr: 'Alerte séisme (sur le téléphone, la télé)',
    en: 'Earthquake alert (on your phone, on TV)',
  },
  {
    id: 'u-tsunami',
    kana: 'つなみ',
    kanji: '津波',
    romaji: 'tsunami',
    fr: 'Tsunami',
    en: 'Tsunami',
  },
  {
    id: 'u-hinanjo',
    kana: 'ひなんじょ',
    kanji: '避難所',
    romaji: 'hinanjo',
    fr: 'Abri, lieu de refuge',
    en: 'Shelter, evacuation site',
    note: 'Souvent indiqué par des panneaux verts dans les rues.',
    noteEn: 'Often shown by green signs in the streets.',
  },
  {
    id: 'u-hijoguchi',
    kana: 'ひじょうぐち',
    kanji: '非常口',
    romaji: 'hijōguchi',
    fr: 'Sortie de secours',
    en: 'Emergency exit',
  },
  {
    id: 'u-koban',
    kana: 'こうばん',
    kanji: '交番',
    romaji: 'kōban',
    fr: 'Petit poste de police',
    en: 'Police box',
  },
  {
    id: 'u-byoin',
    kana: 'びょういん',
    kanji: '病院',
    romaji: 'byōin',
    fr: 'Hôpital',
    en: 'Hospital',
  },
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

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Même ordre que les listes françaises ci-dessus : chaque élément remplace le texte
// de l'élément français au même rang. Les numéros et les liens restent ceux du français.

export const NUMEROS_EN: Partial<Numero>[] = [
  { titre: 'Police', texte: 'Theft, assault, road accident. Free, 24/7.' },
  {
    titre: 'Fire and ambulance',
    texte:
      'Fire, fainting, serious injury. Free, 24/7. You’ll first be asked: “kaji desu ka, kyūkyū desu ka?” (fire or medical emergency?).',
  },
  {
    titre: 'Japan Visitor Hotline (in English)',
    texte:
      'The Japanese tourism helpline: illness, disaster, accident. 24/7, in English, Chinese and Korean.',
  },
  {
    titre: 'French Embassy in Tokyo',
    texte:
      'For French citizens: lost or stolen passport, serious problem (accident, arrest, hospital).',
  },
  {
    titre: 'Tokyo Police, in English',
    texte: 'For advice or a question, in English. For an emergency, call 110.',
  },
  {
    titre: 'Medical advice (not everywhere)',
    texte:
      'Not sure you need an ambulance? In many regions, this number gives advice (mostly in Japanese). It doesn’t exist everywhere: if it doesn’t work, call the Japan Visitor Hotline.',
  },
  {
    titre: 'TELL Lifeline (listening, in English)',
    texte:
      'If you’re not doing well: someone to listen in English, free. Hours are on their website.',
  },
]

export const SEISME_EN: Consignes[] = [
  {
    titre: 'During the shaking',
    points: [
      'Protect your head and get under a sturdy table.',
      'Indoors, don’t rush outside: it’s often safer to stay.',
      'In the street, protect your head with your bag and move away from buildings (falling glass and signs).',
      'In a lift, press all the floor buttons and get out at the first stop.',
      'If your phone sounds the earthquake alert (kinkyū jishin sokuhō), take cover immediately, even if you don’t feel anything yet.',
    ],
  },
  {
    titre: 'After the shaking',
    points: [
      'Follow the staff’s instructions (hotel, station, shop).',
      'Put out any flame: fire is the most serious danger after an earthquake.',
      'Don’t take the lift. Watch out for aftershocks.',
      'Follow the news on NHK World or the Safety tips app (in English).',
    ],
  },
  {
    titre: 'By the sea or a river: tsunami',
    points: [
      'If it shakes hard, or gently but for a long time, go to high ground or a tsunami shelter right away, without waiting for the alert.',
      'Waves come back several times: don’t go back down before the alert is over.',
    ],
  },
  {
    titre: 'Prepare now',
    points: [
      'Find the emergency exits of your home.',
      'Install the “Safety tips” app: earthquake, tsunami and weather alerts in English.',
      'Keep your phone charged, and if possible a power bank.',
    ],
  },
]

export const SANTE_EN: string[] = [
  'For a serious emergency, call 119.',
  'Otherwise, the Japan Visitor Hotline (24/7, in English) can direct you to a hospital that welcomes foreigners.',
  'Your embassy can usually give you a list of doctors who speak your language (the French Embassy publishes one).',
  'Always carry your insurance card (and your Japanese health insurance card if you have one): care is expensive without insurance.',
]

export const PERTE_VOL_EN: string[] = [
  'Go to the kōban, the small neighbourhood police box: lost items are often handed in there.',
  'If something is stolen, ask for a police report: insurers need it, and so does a new passport.',
  'Lost or stolen passport: contact your embassy (for French citizens: the French Embassy, or the consulate in Kyoto).',
  'Keep a copy of your passport and residence card, separate from the originals.',
]

export const LIENS_URGENCES_EN: Partial<LienUtile>[] = [
  {
    nom: 'Safety tips app',
    description: 'The official app: earthquake, tsunami and weather alerts, in English.',
  },
  { nom: 'Japan Visitor Hotline', description: 'The 24/7 Japanese tourism helpline.' },
  {
    nom: 'Japan Safe Travel Information',
    description: 'Current alerts (disasters, transport), in English.',
  },
  {
    nom: 'NHK World-Japan (app)',
    description: 'Japanese news in English, live during a disaster.',
  },
  {
    nom: 'French-speaking doctors (French Embassy)',
    description: 'The French Embassy in Japan’s list (in French).',
  },
  {
    nom: 'France Diplomatie: useful contacts in Japan',
    description: 'For French citizens: embassy, Kyoto consulate, Tokyo hospitals (in French).',
  },
  {
    nom: 'Ariane',
    description:
      'For French citizens: register your trip so the embassy can warn and reach you in a crisis (in French).',
  },
  { nom: 'TELL Lifeline', description: 'Listening in English, by phone or chat, and its hours.' },
]
