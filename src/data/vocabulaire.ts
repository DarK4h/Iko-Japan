// ============================================================
//  VOCABULAIRE DE SURVIE, PAR THÈME
// ============================================================
// Ce fichier ne contient que du contenu : tu peux le compléter sans toucher au code.
// Après chaque modification, lance « npm run verifier-vocabulaire » : le script recalcule
// le romaji à partir des kana et signale toute différence.
//
// Chaque mot :
//   id     : identifiant unique (minuscules, tirets), ne plus le changer une fois publié
//            (il sert à retrouver la progression dans les flashcards)
//   kana   : le mot en hiragana / katakana (c'est ce que lit la voix)
//   kanji  : (facultatif) l'écriture habituelle avec kanji, si elle existe
//   romaji : Hepburn, comme sur les panneaux (ō, ū pour les voyelles longues)
//   fr     : traduction
//   note   : (facultatif) conseil d'utilisation
//
// Particule は : s'écrit « ha » mais se lit « wa » (こんにちは = konnichiwa).
// ============================================================

export type Mot = {
  id: string
  kana: string
  kanji?: string
  romaji: string
  fr: string
  note?: string
}

export type Theme = {
  id: string
  titre: string
  icone: string // un emoji
  description: string
  mots: Mot[]
}

export const THEMES: Theme[] = [
  {
    id: 'salutations',
    titre: 'Salutations et politesse',
    icone: '🙇',
    description: 'Dire bonjour, merci, pardon',
    mots: [
      { id: 'ohayo', kana: 'おはようございます', romaji: 'ohayō gozaimasu', fr: 'Bonjour (le matin)', note: 'Jusqu’à 10 h environ. Entre amis : « ohayō ».' },
      { id: 'konnichiwa', kana: 'こんにちは', romaji: 'konnichiwa', fr: 'Bonjour (dans la journée)', note: 'Le は final se lit « wa ».' },
      { id: 'konbanwa', kana: 'こんばんは', romaji: 'konbanwa', fr: 'Bonsoir' },
      { id: 'arigato', kana: 'ありがとうございます', romaji: 'arigatō gozaimasu', fr: 'Merci (poli)', note: 'Entre amis : « arigatō ».' },
      { id: 'sumimasen', kana: 'すみません', romaji: 'sumimasen', fr: 'Excusez-moi / pardon', note: 'Le mot le plus utile : pour appeler un serveur, se frayer un chemin, s’excuser, et même remercier quelqu’un qui s’est dérangé pour toi.' },
      { id: 'gomennasai', kana: 'ごめんなさい', romaji: 'gomen nasai', fr: 'Pardon, désolé(e)', note: 'Plus personnel que « sumimasen ».' },
      { id: 'hai', kana: 'はい', romaji: 'hai', fr: 'Oui', note: 'Veut aussi dire « je vous écoute, je comprends ».' },
      { id: 'iie', kana: 'いいえ', romaji: 'iie', fr: 'Non', note: 'Un peu sec : on dit souvent plutôt « daijōbu desu » pour refuser.' },
      { id: 'onegaishimasu', kana: 'おねがいします', kanji: 'お願いします', romaji: 'onegai shimasu', fr: 'S’il vous plaît (pour demander)', note: 'Après ce que tu veux : « kore, onegai shimasu » = « ceci, s’il vous plaît ».' },
      { id: 'daijobu', kana: 'だいじょうぶです', kanji: '大丈夫です', romaji: 'daijōbu desu', fr: 'Ça va / c’est bon / non merci', note: 'Parfait pour refuser poliment (un sac, une serviette…).' },
      { id: 'wakarimasen', kana: 'わかりません', kanji: '分かりません', romaji: 'wakarimasen', fr: 'Je ne comprends pas' },
      { id: 'hajimemashite', kana: 'はじめまして', kanji: '初めまして', romaji: 'hajimemashite', fr: 'Enchanté(e)', note: 'Quand on rencontre quelqu’un pour la première fois.' },
      { id: 'yoroshiku', kana: 'よろしくおねがいします', kanji: 'よろしくお願いします', romaji: 'yoroshiku onegai shimasu', fr: 'Ravi(e) de vous connaître / je compte sur vous', note: 'Se dit après s’être présenté, et en début de travail avec quelqu’un.' },
      { id: 'shitsureishimasu', kana: 'しつれいします', kanji: '失礼します', romaji: 'shitsurei shimasu', fr: 'Excusez-moi de vous déranger', note: 'En entrant ou en sortant d’un bureau, d’une salle.' },
      { id: 'sayonara', kana: 'さようなら', romaji: 'sayōnara', fr: 'Au revoir', note: 'Assez solennel. Au travail, en partant : « osaki ni shitsurei shimasu ».' },
    ],
  },
  {
    id: 'konbini',
    titre: 'Konbini et courses',
    icone: '🏪',
    description: 'Payer, refuser un sac, réchauffer un bentō',
    mots: [
      { id: 'konbini', kana: 'コンビニ', romaji: 'konbini', fr: 'Supérette (ouverte 24 h/24)' },
      { id: 'irasshaimase', kana: 'いらっしゃいませ', romaji: 'irasshaimase', fr: 'Bienvenue (dit par le personnel)', note: 'Pas besoin de répondre : un petit signe de tête suffit.' },
      { id: 'kore', kana: 'これ', romaji: 'kore', fr: 'Ceci (près de moi)' },
      { id: 'sore', kana: 'それ', romaji: 'sore', fr: 'Cela (près de toi)' },
      { id: 'ikuradesuka', kana: 'いくらですか', romaji: 'ikura desu ka', fr: 'C’est combien ?' },
      { id: 'en', kana: 'えん', kanji: '円', romaji: 'en', fr: 'Yen (la monnaie)', note: 'Ex. : 500円 = gohyaku en.' },
      { id: 'fukuro', kana: 'ふくろ', kanji: '袋', romaji: 'fukuro', fr: 'Sac', note: 'Les sacs sont payants. On te demandera : « Fukuro wa irimasu ka ? » (Voulez-vous un sac ?).' },
      { id: 'irimasen', kana: 'いりません', romaji: 'irimasen', fr: 'Je n’en ai pas besoin' },
      { id: 'atatamemasuka', kana: 'あたためますか', kanji: '温めますか', romaji: 'atatamemasu ka', fr: 'Je vous le réchauffe ?', note: 'Pour un bentō. Oui : « hai, onegai shimasu ». Non : « daijōbu desu ».' },
      { id: 'obento', kana: 'おべんとう', kanji: 'お弁当', romaji: 'obentō', fr: 'Bentō (repas en boîte)' },
      { id: 'ohashi', kana: 'おはし', kanji: 'お箸', romaji: 'ohashi', fr: 'Baguettes' },
      { id: 'mizu', kana: 'みず', kanji: '水', romaji: 'mizu', fr: 'Eau' },
      { id: 'reshito', kana: 'レシート', romaji: 'reshīto', fr: 'Ticket de caisse' },
      { id: 'pointokado', kana: 'ポイントカード', romaji: 'pointo kādo', fr: 'Carte de fidélité', note: 'Question fréquente à la caisse. Si tu n’en as pas : « nai desu ».' },
      { id: 'genkin', kana: 'げんきん', kanji: '現金', romaji: 'genkin', fr: 'Espèces (argent liquide)' },
      { id: 'kadodeonegai', kana: 'カードでおねがいします', kanji: 'カードでお願いします', romaji: 'kādo de onegai shimasu', fr: 'Par carte, s’il vous plaît' },
    ],
  },
  {
    id: 'transports',
    titre: 'Transports',
    icone: '🚃',
    description: 'Train, métro, carte IC, trouver la sortie',
    mots: [
      { id: 'eki', kana: 'えき', kanji: '駅', romaji: 'eki', fr: 'Gare, station' },
      { id: 'densha', kana: 'でんしゃ', kanji: '電車', romaji: 'densha', fr: 'Train' },
      { id: 'chikatetsu', kana: 'ちかてつ', kanji: '地下鉄', romaji: 'chikatetsu', fr: 'Métro' },
      { id: 'basu', kana: 'バス', romaji: 'basu', fr: 'Bus' },
      { id: 'takushi', kana: 'タクシー', romaji: 'takushī', fr: 'Taxi' },
      { id: 'kippu', kana: 'きっぷ', kanji: '切符', romaji: 'kippu', fr: 'Billet' },
      { id: 'aishikado', kana: 'アイシーカード', kanji: 'ICカード', romaji: 'aishī kādo', fr: 'Carte IC (Suica, PASMO, ICOCA…)', note: 'Carte rechargeable pour les trains, bus et konbini. Elle s’écrit avec les lettres « IC ».' },
      { id: 'chaji', kana: 'チャージ', romaji: 'chāji', fr: 'Recharger (la carte IC)', note: 'Sur les machines de la gare, ou à la caisse d’un konbini.' },
      { id: 'kaisatsu', kana: 'かいさつ', kanji: '改札', romaji: 'kaisatsu', fr: 'Portiques (entrée des quais)' },
      { id: 'norikae', kana: 'のりかえ', kanji: '乗り換え', romaji: 'norikae', fr: 'Correspondance' },
      { id: 'bansen', kana: 'ばんせん', kanji: '番線', romaji: 'bansen', fr: 'Quai n°…', note: 'Ex. : 3番線 = sanbansen, le quai 3.' },
      { id: 'yuki', kana: 'ゆき', kanji: '行き', romaji: 'yuki', fr: 'À destination de…', note: 'Sur les panneaux : 東京行き (Tōkyō yuki) = direction Tokyo.' },
      { id: 'deguchi', kana: 'でぐち', kanji: '出口', romaji: 'deguchi', fr: 'Sortie' },
      { id: 'iriguchi', kana: 'いりぐち', kanji: '入口', romaji: 'iriguchi', fr: 'Entrée' },
      { id: 'dokodesuka', kana: 'どこですか', romaji: 'doko desu ka', fr: 'Où est-ce ?', note: 'Avec un lieu devant : « eki wa doko desu ka ? » = où est la gare ?' },
      { id: 'shuden', kana: 'しゅうでん', kanji: '終電', romaji: 'shūden', fr: 'Dernier train', note: 'Souvent vers minuit. Après : taxi ou attendre le premier train.' },
    ],
  },
]

export const MOT_PAR_ID = new Map(THEMES.flatMap((t) => t.mots.map((m) => [m.id, m])))
