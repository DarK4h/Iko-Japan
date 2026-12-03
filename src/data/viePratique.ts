// Module Vie pratique : le konbini, les transports (carte IC, trains, règles à bord)
// et le tri des déchets. Pas de prix ni d'horaires précis : ils changent selon les villes.
//
// Sources (vérifiées le 3 décembre 2026) :
//  - JR East, page Suica : https://www.jreast.co.jp/fr/multi/pass/suica.html
//  - Seven Bank (distributeurs des 7-Eleven), cartes étrangères acceptées
//  - Métro de Tokyo (Toei), « Passenger Conduct & Manners » ; JR West, « Train and Station Manners »
//  - Ville de Yokohama, guide du tri en anglais (exemple de guide de mairie)

import type { LienUtile } from './avantDepart'
import type { Mot } from './vocabulaire'

export const VIE_PRATIQUE_VERIFIE_LE = '3 décembre 2026'

export type Partie = {
  id: string
  titre: string
  icone: string // emoji
  points: string[]
  mots: Mot[] // vérifiés par « npm run verifier-vocabulaire »
  motsTitre: string
  raccourci?: { ecran: 'theme' | 'situation'; parametre: string; libelle: string }
  liens: LienUtile[]
}

export const PARTIES: Partie[] = [
  {
    id: 'konbini',
    titre: 'Le konbini',
    icone: '🏪',
    points: [
      'Ouvert 24 h/24 presque partout : bien plus qu’une supérette.',
      'Retirer de l’argent : les distributeurs des 7-Eleven acceptent la plupart des cartes étrangères (Visa, Mastercard…).',
      'Payer en espèces, par carte ou avec ta carte IC (Suica, PASMO…).',
      'Payer des factures (téléphone, électricité, impôts) avec le papier à code-barres qu’on t’envoie.',
      'Imprimer ou photocopier des documents, aussi depuis ton téléphone.',
      'Envoyer ou recevoir un colis, et récupérer un achat fait en ligne.',
    ],
    motsTitre: 'Les questions de la caisse',
    mots: [
      {
        id: 'vp-rejibukuro',
        kana: 'レジぶくろはいりますか',
        kanji: 'レジ袋はいりますか',
        romaji: 'rejibukuro wa irimasu ka',
        fr: 'Vous voulez un sac ?', en: 'Do you need a bag?',
        note: 'Le sac est payant. Réponse : « daijōbu desu » (non merci).', noteEn: 'The bag costs extra. Answer: “daijōbu desu” (no thank you).',
      },
      {
        id: 'vp-atatamemasu',
        kana: 'あたためますか',
        kanji: '温めますか',
        romaji: 'atatamemasu ka',
        fr: 'Je le réchauffe ?', en: 'Shall I heat it up?',
        note: 'Pour un bentō. Réponse : « hai, onegai shimasu » (oui, s’il vous plaît).', noteEn: 'For a bentō. Answer: “hai, onegai shimasu” (yes, please).',
      },
      {
        id: 'vp-ohashi',
        kana: 'おはしはつけますか',
        kanji: 'お箸は付けますか',
        romaji: 'ohashi wa tsukemasu ka',
        fr: 'Je mets des baguettes ?', en: 'Shall I add chopsticks?',
      },
      {
        id: 'vp-pointo',
        kana: 'ポイントカードはおもちですか',
        kanji: 'ポイントカードはお持ちですか',
        romaji: 'pointo kādo wa omochi desu ka',
        fr: 'Vous avez une carte de fidélité ?', en: 'Do you have a loyalty card?',
        note: 'Réponse : « nai desu » (je n’en ai pas).', noteEn: 'Answer: “nai desu” (I don’t have one).',
      },
      {
        id: 'vp-daijobu',
        kana: 'だいじょうぶです',
        kanji: '大丈夫です',
        romaji: 'daijōbu desu',
        fr: 'Non merci, ça va.', en: 'No thank you, I’m fine.',
        note: 'La façon polie de refuser.', noteEn: 'The polite way to say no.',
      },
    ],
    raccourci: { ecran: 'situation', parametre: 'konbini', libelle: 'Les phrases pour le konbini' },
    liens: [
      {
        nom: 'Seven Bank : retirer avec une carte étrangère',
        url: 'https://www.sevenbank.co.jp/intlcard/index2.html',
        description: 'Les cartes acceptées par les distributeurs des 7-Eleven (en anglais).',
      },
    ],
  },
  {
    id: 'transports',
    titre: 'Les transports',
    icone: '🚃',
    points: [
      'La carte IC (Suica, PASMO à Tokyo, ICOCA dans le Kansai…) sert pour le train, le métro, le bus, et pour payer en konbini.',
      'Elle s’achète aux distributeurs des gares, avec une caution remboursée quand tu la rends. Sur iPhone, tu peux aussi l’ajouter dans l’appli Cartes (Wallet).',
      'La recharge de la carte se fait en espèces, aux machines des gares ou à la caisse d’un konbini.',
      'Un même trajet ne peut pas passer d’une région à l’autre avec la carte (par exemple de Tokyo à Sendai) : prends alors un billet.',
      'Types de trains : le local s’arrête partout, le rapide saute des gares, le « tokkyū » (express limité) demande souvent un supplément.',
      'Le dernier train part souvent vers minuit : regarde l’heure avant de sortir le soir.',
    ],
    motsTitre: 'Les mots du train',
    mots: [
      {
        id: 'vp-kakueki',
        kana: 'かくえきていしゃ',
        kanji: '各駅停車',
        romaji: 'kakueki teisha',
        fr: 'Train local (s’arrête partout)', en: 'Local train (stops everywhere)',
      },
      { id: 'vp-kaisoku', kana: 'かいそく', kanji: '快速', romaji: 'kaisoku', fr: 'Train rapide', en: 'Rapid train' },
      {
        id: 'vp-tokkyu',
        kana: 'とっきゅう',
        kanji: '特急',
        romaji: 'tokkyū',
        fr: 'Express limité (souvent avec supplément)', en: 'Limited express (often with a supplement)',
      },
      { id: 'vp-shuden', kana: 'しゅうでん', kanji: '終電', romaji: 'shūden', fr: 'Dernier train', en: 'Last train' },
      {
        id: 'vp-norikae',
        kana: 'のりかえ',
        kanji: '乗り換え',
        romaji: 'norikae',
        fr: 'Correspondance', en: 'Transfer',
      },
      {
        id: 'vp-yusenseki',
        kana: 'ゆうせんせき',
        kanji: '優先席',
        romaji: 'yūsenseki',
        fr: 'Sièges prioritaires', en: 'Priority seats',
      },
      {
        id: 'vp-josei-senyosha',
        kana: 'じょせいせんようしゃ',
        kanji: '女性専用車',
        romaji: 'josei sen’yōsha',
        fr: 'Voiture réservée aux femmes', en: 'Women-only car',
        note: 'Signalée en rose, sur certaines lignes et à certaines heures.', noteEn: 'Marked in pink, on some lines and at certain times.',
      },
    ],
    raccourci: {
      ecran: 'theme',
      parametre: 'transports',
      libelle: 'Le vocabulaire des transports',
    },
    liens: [
      {
        nom: 'JR East : la carte Suica',
        url: 'https://www.jreast.co.jp/fr/multi/pass/suica.html',
        description: 'L’acheter, la recharger, où l’utiliser (en français).',
      },
      {
        nom: 'Les règles dans le train (métro de Tokyo)',
        url: 'https://www.kotsu.metro.tokyo.jp/eng/guides/conduct/',
        description: 'Téléphone, sièges prioritaires, voitures pour femmes (en anglais).',
      },
    ],
  },
  {
    id: 'dechets',
    titre: 'Le tri des déchets',
    icone: '♻️',
    points: [
      'Chaque mairie a ses propres règles : les catégories, les sacs à utiliser et les jours de collecte changent d’une ville à l’autre.',
      'Demande le guide du tri à ta mairie quand tu déclares ton adresse, ou cherche « gomi no dashikata » avec le nom de ta ville : beaucoup existent en anglais.',
      'Sors tes déchets seulement le jour de leur collecte, au point prévu de ton immeuble ou de ta rue, et à l’heure indiquée sur le guide (souvent le matin).',
      'Les grandes catégories reviennent presque partout : brûlable, non brûlable, recyclable (canettes, bouteilles, plastique), et les gros objets.',
      'Les gros objets (meubles, vélo…) se jettent souvent sur rendez-vous, avec une étiquette payante.',
      'Un sac mal trié peut rester sur le trottoir avec un autocollant : reprends-le et trie-le à nouveau.',
    ],
    motsTitre: 'Les mots sur les poubelles',
    mots: [
      {
        id: 'vp-moeru-gomi',
        kana: 'もえるごみ',
        kanji: '燃えるごみ',
        romaji: 'moeru gomi',
        fr: 'Déchets brûlables', en: 'Burnable waste',
        note: 'Restes de repas, papiers sales… Aussi écrit 可燃ごみ (kanen gomi).', noteEn: 'Food scraps, dirty paper… Also written 可燃ごみ (kanen gomi).',
      },
      {
        id: 'vp-moenai-gomi',
        kana: 'もえないごみ',
        kanji: '燃えないごみ',
        romaji: 'moenai gomi',
        fr: 'Déchets non brûlables', en: 'Non-burnable waste',
        note: 'Verre cassé, petit métal… Aussi écrit 不燃ごみ (funen gomi).', noteEn: 'Broken glass, small metal items… Also written 不燃ごみ (funen gomi).',
      },
      {
        id: 'vp-shigen-gomi',
        kana: 'しげんごみ',
        kanji: '資源ごみ',
        romaji: 'shigen gomi',
        fr: 'Déchets recyclables', en: 'Recyclables',
      },
      { id: 'vp-kan', kana: 'かん', kanji: '缶', romaji: 'kan', fr: 'Canettes', en: 'Cans' },
      { id: 'vp-bin', kana: 'びん', kanji: '瓶', romaji: 'bin', fr: 'Bouteilles en verre', en: 'Glass bottles' },
      {
        id: 'vp-petto-botoru',
        kana: 'ペットボトル',
        romaji: 'petto botoru',
        fr: 'Bouteilles en plastique', en: 'Plastic bottles',
        note: 'Souvent : retire le bouchon et l’étiquette, et rince.', noteEn: 'Usually: remove the cap and label, and rinse.',
      },
      {
        id: 'vp-sodai-gomi',
        kana: 'そだいごみ',
        kanji: '粗大ごみ',
        romaji: 'sodai gomi',
        fr: 'Gros objets (meubles…)', en: 'Bulky waste (furniture…)',
      },
      {
        id: 'vp-dashikata',
        kana: 'ごみのだしかた',
        kanji: 'ごみの出し方',
        romaji: 'gomi no dashikata',
        fr: 'Comment sortir les déchets (le guide)', en: 'How to put out the rubbish (the guide)',
      },
    ],
    liens: [
      {
        nom: 'Exemple : le guide du tri de Yokohama',
        url: 'https://www.city.yokohama.lg.jp/lang/residents/en/garbage/',
        description:
          'Un guide de mairie en anglais, pour voir à quoi ça ressemble. Le tien peut être différent.',
      },
    ],
  },
]

// Règles à bord des trains (métro de Tokyo, JR West)
export const REGLES_TRAIN: string[] = [
  'Mets ton téléphone en silencieux et n’y parle pas dans le train.',
  'Laisse les sièges prioritaires aux personnes âgées, enceintes, blessées ou avec de jeunes enfants.',
  'Quand le train est bondé, porte ton sac à dos devant toi ou à la main.',
  'Fais la queue sur le quai, aux marques au sol, et laisse descendre avant de monter.',
]

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Par partie (même id) : les textes en anglais. Les liens gardent l'adresse française,
// seuls leur nom et leur description changent (même ordre que dans PARTIES).

export const VIE_PRATIQUE_VERIFIE_LE_EN = '3 December 2026'

export const PARTIES_EN: Record<
  string,
  {
    titre: string
    points: string[]
    motsTitre: string
    raccourciLibelle?: string
    liens: Partial<LienUtile>[]
  }
> = {
  konbini: {
    titre: 'The konbini',
    points: [
      'Open 24/7 almost everywhere: much more than a corner shop.',
      'Withdrawing money: 7-Eleven ATMs accept most foreign cards (Visa, Mastercard…).',
      'Pay in cash, by card or with your IC card (Suica, PASMO…).',
      'Pay bills (phone, electricity, taxes) with the barcode slip you receive.',
      'Print or photocopy documents, also from your phone.',
      'Send or receive a parcel, and pick up something you bought online.',
    ],
    motsTitre: 'Questions at the till',
    raccourciLibelle: 'Phrases for the konbini',
    liens: [
      {
        nom: 'Seven Bank: withdrawing with a foreign card',
        description: 'The cards accepted by 7-Eleven ATMs (in English).',
      },
    ],
  },
  transports: {
    titre: 'Getting around',
    points: [
      'The IC card (Suica, PASMO in Tokyo, ICOCA in Kansai…) works for trains, the subway, buses, and for paying in konbini.',
      'You buy it from station machines, with a deposit refunded when you return it. On iPhone, you can also add it to the Wallet app.',
      'You top it up with cash, at station machines or at a konbini till.',
      'A single journey can’t cross from one region to another with the card (for example from Tokyo to Sendai): buy a ticket instead.',
      'Train types: local trains stop everywhere, rapid trains skip stations, the “tokkyū” (limited express) often needs a supplement.',
      'The last train often leaves around midnight: check the time before going out at night.',
    ],
    motsTitre: 'Train words',
    raccourciLibelle: 'Transport vocabulary',
    liens: [
      {
        nom: 'JR East: the Suica card',
        description: 'Buying it, topping it up, where to use it (in French).',
      },
      {
        nom: 'Train manners (Tokyo subway)',
        description: 'Phones, priority seats, women-only cars (in English).',
      },
    ],
  },
  dechets: {
    titre: 'Sorting your rubbish',
    points: [
      'Each city has its own rules: categories, which bags to use and collection days change from one town to another.',
      'Ask for the sorting guide at city hall when you register your address, or search “gomi no dashikata” with the name of your town: many exist in English.',
      'Put your rubbish out only on its collection day, at the spot for your building or street, and at the time shown in the guide (often in the morning).',
      'The main categories are almost the same everywhere: burnable, non-burnable, recyclable (cans, bottles, plastic), and bulky items.',
      'Bulky items (furniture, bikes…) are often collected by appointment, with a paid sticker.',
      'A badly sorted bag may be left on the pavement with a sticker: take it back and sort it again.',
    ],
    motsTitre: 'Words on the bins',
    liens: [
      {
        nom: 'Example: Yokohama’s sorting guide',
        description:
          'A city guide in English, to see what one looks like. Yours may be different.',
      },
    ],
  },
}

// Règles à bord des trains, en anglais (même ordre que REGLES_TRAIN)
export const REGLES_TRAIN_EN: string[] = [
  'Put your phone on silent and don’t talk on it in the train.',
  'Leave priority seats to elderly, pregnant or injured people, or people with young children.',
  'When the train is packed, wear your backpack on your front or carry it in your hand.',
  'Queue on the platform at the floor markings, and let people off before getting on.',
]
