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
//   en     : la même traduction en anglais (appli en anglais)
//   note   : (facultatif) conseil d'utilisation
//   noteEn : la note en anglais (obligatoire s'il y a une note)
//
// Particule は : s'écrit « ha » mais se lit « wa » (こんにちは = konnichiwa).
// ============================================================

export type Mot = {
  id: string
  kana: string
  kanji?: string
  romaji: string
  fr: string
  en?: string // anglais (obligatoire pour Apprendre, voir « npm run verifier-vocabulaire »)
  note?: string
  noteEn?: string
}

export type Theme = {
  id: string
  titre: string
  icone: string // un emoji
  description: string
  titreEn?: string
  descriptionEn?: string
  mots: Mot[]
}

export const THEMES: Theme[] = [
  {
    id: 'salutations',
    titre: 'Salutations et politesse',
    icone: '🙇',
    description: 'Dire bonjour, merci, pardon',
    titreEn: 'Greetings and manners',
    descriptionEn: 'Saying hello, thank you, sorry',
    mots: [
      { id: 'ohayo', kana: 'おはようございます', romaji: 'ohayō gozaimasu', fr: 'Bonjour (le matin)', en: 'Good morning', note: 'Jusqu’à 10 h environ. Entre amis : « ohayō ».', noteEn: 'Until about 10 a.m. Between friends: “ohayō”.' },
      { id: 'konnichiwa', kana: 'こんにちは', romaji: 'konnichiwa', fr: 'Bonjour (dans la journée)', en: 'Hello (during the day)', note: 'Le は final se lit « wa ».', noteEn: 'The final は is read “wa”.' },
      { id: 'konbanwa', kana: 'こんばんは', romaji: 'konbanwa', fr: 'Bonsoir', en: 'Good evening' },
      { id: 'arigato', kana: 'ありがとうございます', romaji: 'arigatō gozaimasu', fr: 'Merci (poli)', en: 'Thank you (polite)', note: 'Entre amis : « arigatō ».', noteEn: 'Between friends: “arigatō”.' },
      { id: 'sumimasen', kana: 'すみません', romaji: 'sumimasen', fr: 'Excusez-moi / pardon', en: 'Excuse me / sorry', note: 'Le mot le plus utile : pour appeler un serveur, se frayer un chemin, s’excuser, et même remercier quelqu’un qui s’est dérangé pour toi.', noteEn: 'The most useful word: to call a waiter, to get past someone, to apologise, and even to thank someone who went out of their way for you.' },
      { id: 'gomennasai', kana: 'ごめんなさい', romaji: 'gomen nasai', fr: 'Pardon, désolé(e)', en: 'Sorry', note: 'Plus personnel que « sumimasen ».', noteEn: 'More personal than “sumimasen”.' },
      { id: 'hai', kana: 'はい', romaji: 'hai', fr: 'Oui', en: 'Yes', note: 'Veut aussi dire « je vous écoute, je comprends ».', noteEn: 'Also means “I’m listening, I understand”.' },
      { id: 'iie', kana: 'いいえ', romaji: 'iie', fr: 'Non', en: 'No', note: 'Un peu sec : on dit souvent plutôt « daijōbu desu » pour refuser.', noteEn: 'A bit blunt: people often say “daijōbu desu” instead to refuse.' },
      { id: 'onegaishimasu', kana: 'おねがいします', kanji: 'お願いします', romaji: 'onegai shimasu', fr: 'S’il vous plaît (pour demander)', en: 'Please (when asking for something)', note: 'Après ce que tu veux : « kore, onegai shimasu » = « ceci, s’il vous plaît ».', noteEn: 'After what you want: “kore, onegai shimasu” = “this one, please”.' },
      { id: 'daijobu', kana: 'だいじょうぶです', kanji: '大丈夫です', romaji: 'daijōbu desu', fr: 'Ça va / c’est bon / non merci', en: 'It’s fine / it’s OK / no thank you', note: 'Parfait pour refuser poliment (un sac, une serviette…).', noteEn: 'Perfect for politely refusing (a bag, a napkin…).' },
      { id: 'wakarimasen', kana: 'わかりません', kanji: '分かりません', romaji: 'wakarimasen', fr: 'Je ne comprends pas', en: 'I don’t understand' },
      { id: 'hajimemashite', kana: 'はじめまして', kanji: '初めまして', romaji: 'hajimemashite', fr: 'Enchanté(e)', en: 'Nice to meet you', note: 'Quand on rencontre quelqu’un pour la première fois.', noteEn: 'When you meet someone for the first time.' },
      { id: 'yoroshiku', kana: 'よろしくおねがいします', kanji: 'よろしくお願いします', romaji: 'yoroshiku onegai shimasu', fr: 'Ravi(e) de vous connaître / je compte sur vous', en: 'Pleased to meet you / I’m counting on you', note: 'Se dit après s’être présenté, et en début de travail avec quelqu’un.', noteEn: 'Said after introducing yourself, and when you start working with someone.' },
      { id: 'shitsureishimasu', kana: 'しつれいします', kanji: '失礼します', romaji: 'shitsurei shimasu', fr: 'Excusez-moi de vous déranger', en: 'Excuse me for disturbing you', note: 'En entrant ou en sortant d’un bureau, d’une salle.', noteEn: 'When entering or leaving an office or a room.' },
      { id: 'sayonara', kana: 'さようなら', romaji: 'sayōnara', fr: 'Au revoir', en: 'Goodbye', note: 'Assez solennel. Au travail, en partant : « osaki ni shitsurei shimasu ».', noteEn: 'Rather formal. At work, when leaving: “osaki ni shitsurei shimasu”.' },
    ],
  },
  {
    id: 'konbini',
    titre: 'Konbini et courses',
    icone: '🏪',
    description: 'Payer, refuser un sac, réchauffer un bentō',
    titreEn: 'Konbini and shopping',
    descriptionEn: 'Paying, refusing a bag, heating a bentō',
    mots: [
      { id: 'konbini', kana: 'コンビニ', romaji: 'konbini', fr: 'Supérette (ouverte 24 h/24)', en: 'Convenience store (open 24/7)' },
      { id: 'irasshaimase', kana: 'いらっしゃいませ', romaji: 'irasshaimase', fr: 'Bienvenue (dit par le personnel)', en: 'Welcome (said by staff)', note: 'Pas besoin de répondre : un petit signe de tête suffit.', noteEn: 'No need to answer: a little nod is enough.' },
      { id: 'kore', kana: 'これ', romaji: 'kore', fr: 'Ceci (près de moi)', en: 'This (near me)' },
      { id: 'sore', kana: 'それ', romaji: 'sore', fr: 'Cela (près de toi)', en: 'That (near you)' },
      { id: 'ikuradesuka', kana: 'いくらですか', romaji: 'ikura desu ka', fr: 'C’est combien ?', en: 'How much is it?' },
      { id: 'en', kana: 'えん', kanji: '円', romaji: 'en', fr: 'Yen (la monnaie)', en: 'Yen (the currency)', note: 'Ex. : 500円 = gohyaku en.', noteEn: 'E.g. 500円 = gohyaku en.' },
      { id: 'fukuro', kana: 'ふくろ', kanji: '袋', romaji: 'fukuro', fr: 'Sac', en: 'Bag', note: 'Les sacs sont payants. On te demandera : « Fukuro wa irimasu ka ? » (Voulez-vous un sac ?).', noteEn: 'Bags cost extra. You’ll be asked: “Fukuro wa irimasu ka?” (Do you need a bag?).' },
      { id: 'irimasen', kana: 'いりません', romaji: 'irimasen', fr: 'Je n’en ai pas besoin', en: 'I don’t need it' },
      { id: 'atatamemasuka', kana: 'あたためますか', kanji: '温めますか', romaji: 'atatamemasu ka', fr: 'Je vous le réchauffe ?', en: 'Shall I heat it up?', note: 'Pour un bentō. Oui : « hai, onegai shimasu ». Non : « daijōbu desu ».', noteEn: 'For a bentō. Yes: “hai, onegai shimasu”. No: “daijōbu desu”.' },
      { id: 'obento', kana: 'おべんとう', kanji: 'お弁当', romaji: 'obentō', fr: 'Bentō (repas en boîte)', en: 'Bentō (boxed meal)' },
      { id: 'ohashi', kana: 'おはし', kanji: 'お箸', romaji: 'ohashi', fr: 'Baguettes', en: 'Chopsticks' },
      { id: 'mizu', kana: 'みず', kanji: '水', romaji: 'mizu', fr: 'Eau', en: 'Water' },
      { id: 'reshito', kana: 'レシート', romaji: 'reshīto', fr: 'Ticket de caisse', en: 'Receipt' },
      { id: 'pointokado', kana: 'ポイントカード', romaji: 'pointo kādo', fr: 'Carte de fidélité', en: 'Loyalty card', note: 'Question fréquente à la caisse. Si tu n’en as pas : « nai desu ».', noteEn: 'A common question at the till. If you don’t have one: “nai desu”.' },
      { id: 'genkin', kana: 'げんきん', kanji: '現金', romaji: 'genkin', fr: 'Espèces (argent liquide)', en: 'Cash' },
      { id: 'kadodeonegai', kana: 'カードでおねがいします', kanji: 'カードでお願いします', romaji: 'kādo de onegai shimasu', fr: 'Par carte, s’il vous plaît', en: 'By card, please' },
    ],
  },
  {
    id: 'transports',
    titre: 'Transports',
    icone: '🚃',
    description: 'Train, métro, carte IC, trouver la sortie',
    titreEn: 'Transport',
    descriptionEn: 'Train, subway, IC card, finding the exit',
    mots: [
      { id: 'eki', kana: 'えき', kanji: '駅', romaji: 'eki', fr: 'Gare, station', en: 'Station' },
      { id: 'densha', kana: 'でんしゃ', kanji: '電車', romaji: 'densha', fr: 'Train', en: 'Train' },
      { id: 'chikatetsu', kana: 'ちかてつ', kanji: '地下鉄', romaji: 'chikatetsu', fr: 'Métro', en: 'Subway' },
      { id: 'basu', kana: 'バス', romaji: 'basu', fr: 'Bus', en: 'Bus' },
      { id: 'takushi', kana: 'タクシー', romaji: 'takushī', fr: 'Taxi', en: 'Taxi' },
      { id: 'kippu', kana: 'きっぷ', kanji: '切符', romaji: 'kippu', fr: 'Billet', en: 'Ticket' },
      { id: 'aishikado', kana: 'アイシーカード', kanji: 'ICカード', romaji: 'aishī kādo', fr: 'Carte IC (Suica, PASMO, ICOCA…)', en: 'IC card (Suica, PASMO, ICOCA…)', note: 'Carte rechargeable pour les trains, bus et konbini. Elle s’écrit avec les lettres « IC ».', noteEn: 'Top-up card for trains, buses and konbini. It’s written with the letters “IC”.' },
      { id: 'chaji', kana: 'チャージ', romaji: 'chāji', fr: 'Recharger (la carte IC)', en: 'Top up (the IC card)', note: 'Sur les machines de la gare, ou à la caisse d’un konbini.', noteEn: 'At the station machines, or at a konbini till.' },
      { id: 'kaisatsu', kana: 'かいさつ', kanji: '改札', romaji: 'kaisatsu', fr: 'Portiques (entrée des quais)', en: 'Ticket gates' },
      { id: 'norikae', kana: 'のりかえ', kanji: '乗り換え', romaji: 'norikae', fr: 'Correspondance', en: 'Transfer (change of train)' },
      { id: 'bansen', kana: 'ばんせん', kanji: '番線', romaji: 'bansen', fr: 'Quai n°…', en: 'Platform no.…', note: 'Ex. : 3番線 = sanbansen, le quai 3.', noteEn: 'E.g. 3番線 = sanbansen, platform 3.' },
      { id: 'yuki', kana: 'ゆき', kanji: '行き', romaji: 'yuki', fr: 'À destination de…', en: 'Bound for…', note: 'Sur les panneaux : 東京行き (Tōkyō yuki) = direction Tokyo.', noteEn: 'On signs: 東京行き (Tōkyō yuki) = bound for Tokyo.' },
      { id: 'deguchi', kana: 'でぐち', kanji: '出口', romaji: 'deguchi', fr: 'Sortie', en: 'Exit' },
      { id: 'iriguchi', kana: 'いりぐち', kanji: '入口', romaji: 'iriguchi', fr: 'Entrée', en: 'Entrance' },
      { id: 'dokodesuka', kana: 'どこですか', romaji: 'doko desu ka', fr: 'Où est-ce ?', en: 'Where is it?', note: 'Avec un lieu devant : « eki wa doko desu ka ? » = où est la gare ?', noteEn: 'With a place in front: “eki wa doko desu ka?” = where is the station?' },
      { id: 'shuden', kana: 'しゅうでん', kanji: '終電', romaji: 'shūden', fr: 'Dernier train', en: 'Last train', note: 'Souvent vers minuit. Après : taxi ou attendre le premier train.', noteEn: 'Often around midnight. After that: a taxi or wait for the first train.' },
    ],
  },
  {
    id: 'restaurant',
    titre: 'Restaurant',
    icone: '🍜',
    description: 'Combien de personnes, commander, l’addition',
    titreEn: 'Restaurant',
    descriptionEn: 'How many people, ordering, the bill',
    mots: [
      { id: 'nanmeisama', kana: 'なんめいさまですか', kanji: '何名様ですか', romaji: 'nanmeisama desu ka', fr: 'Combien de personnes ?', en: 'How many people?', note: 'Question posée à l’entrée. Réponds avec tes doigts, ou « hitori » / « futari ».', noteEn: 'Asked at the entrance. Answer with your fingers, or “hitori” / “futari”.' },
      { id: 'hitori', kana: 'ひとり', kanji: '一人', romaji: 'hitori', fr: 'Une personne (seul·e)', en: 'One person (alone)' },
      { id: 'futari', kana: 'ふたり', kanji: '二人', romaji: 'futari', fr: 'Deux personnes', en: 'Two people' },
      { id: 'menyu', kana: 'メニュー', romaji: 'menyū', fr: 'Menu, carte', en: 'Menu' },
      { id: 'osusume', kana: 'おすすめ', romaji: 'osusume', fr: 'Recommandation (du chef)', en: 'Recommendation (of the house)', note: '« Osusume wa nan desu ka ? » = qu’est-ce que vous me conseillez ?', noteEn: '“Osusume wa nan desu ka?” = what do you recommend?' },
      { id: 'koreokudasai', kana: 'これをください', romaji: 'kore o kudasai', fr: 'Je voudrais ceci', en: 'I’d like this', note: 'En montrant du doigt sur le menu : ça marche partout.', noteEn: 'Pointing at the menu: it works everywhere.' },
      { id: 'omizu', kana: 'おみず', kanji: 'お水', romaji: 'omizu', fr: 'De l’eau', en: 'Water', note: 'L’eau (ou le thé) est en général gratuite et servie d’office.', noteEn: 'Water (or tea) is usually free and served without asking.' },
      { id: 'tennai', kana: 'てんない', kanji: '店内', romaji: 'tennai', fr: 'Sur place', en: 'To eat in' },
      { id: 'mochikaeri', kana: 'もちかえり', kanji: '持ち帰り', romaji: 'mochikaeri', fr: 'À emporter', en: 'To take away' },
      { id: 'oishii', kana: 'おいしい', kanji: '美味しい', romaji: 'oishii', fr: 'C’est bon, délicieux', en: 'Tasty, delicious' },
      { id: 'karai', kana: 'からい', kanji: '辛い', romaji: 'karai', fr: 'Épicé (piquant)', en: 'Spicy (hot)' },
      { id: 'arerugi', kana: 'アレルギー', romaji: 'arerugī', fr: 'Allergie', en: 'Allergy' },
      { id: 'bejitarian', kana: 'ベジタリアン', romaji: 'bejitarian', fr: 'Végétarien·ne', en: 'Vegetarian', note: 'Peu courant : le bouillon contient souvent du poisson (dashi). Demande bien.', noteEn: 'Not common: the broth often contains fish (dashi). Ask carefully.' },
      { id: 'itadakimasu', kana: 'いただきます', romaji: 'itadakimasu', fr: 'Bon appétit (avant de manger)', en: 'Let’s eat (before eating)', note: 'Se dit avant chaque repas, même seul·e.', noteEn: 'Said before every meal, even when alone.' },
      { id: 'gochisosama', kana: 'ごちそうさまでした', romaji: 'gochisōsama deshita', fr: 'Merci pour le repas', en: 'Thank you for the meal', note: 'En partant du restaurant ou à la fin du repas : très apprécié.', noteEn: 'When leaving the restaurant or at the end of the meal: much appreciated.' },
      { id: 'okaikei', kana: 'おかいけい', kanji: 'お会計', romaji: 'okaikei', fr: 'L’addition', en: 'The bill', note: '« Okaikei onegai shimasu ». On paie souvent à la caisse près de la sortie, et on ne laisse pas de pourboire.', noteEn: '“Okaikei onegai shimasu”. You often pay at the till near the exit, and you don’t leave a tip.' },
    ],
  },
  {
    id: 'mairie',
    titre: 'Mairie et démarches',
    icone: '🏛',
    description: 'Inscription, jūminhyō, assurance, guichets',
    titreEn: 'City hall and paperwork',
    descriptionEn: 'Registration, jūminhyō, insurance, counters',
    mots: [
      { id: 'shiyakusho', kana: 'しやくしょ', kanji: '市役所', romaji: 'shiyakusho', fr: 'Mairie (de la ville)', en: 'City hall' },
      { id: 'kuyakusho', kana: 'くやくしょ', kanji: '区役所', romaji: 'kuyakusho', fr: 'Mairie d’arrondissement', en: 'Ward office', note: 'À Tokyo et dans les grandes villes, on va à celle de son arrondissement (ku).', noteEn: 'In Tokyo and big cities, you go to the office of your ward (ku).' },
      { id: 'tennyutodoke', kana: 'てんにゅうとどけ', kanji: '転入届', romaji: 'tennyū todoke', fr: 'Déclaration d’arrivée (d’adresse)', en: 'Moving-in notification (address)', note: 'À faire dans les 14 jours après avoir trouvé un logement.', noteEn: 'To do within 14 days of finding a place to live.' },
      { id: 'juminhyo', kana: 'じゅうみんひょう', kanji: '住民票', romaji: 'jūminhyō', fr: 'Certificat de résidence', en: 'Certificate of residence', note: 'Souvent demandé pour la banque, le téléphone, le travail.', noteEn: 'Often asked for by banks, phone companies and employers.' },
      { id: 'zairyukado', kana: 'ざいりゅうカード', kanji: '在留カード', romaji: 'zairyū kādo', fr: 'Carte de résident', en: 'Residence card' },
      { id: 'jusho', kana: 'じゅうしょ', kanji: '住所', romaji: 'jūsho', fr: 'Adresse', en: 'Address' },
      { id: 'mainanba', kana: 'マイナンバー', romaji: 'mainanbā', fr: 'My Number (numéro d’identification)', en: 'My Number (ID number)', note: 'Numéro personnel à 12 chiffres, demandé par les employeurs et les banques.', noteEn: 'Personal 12-digit number, asked for by employers and banks.' },
      { id: 'kokuminkenkohoken', kana: 'こくみんけんこうほけん', kanji: '国民健康保険', romaji: 'kokumin kenkō hoken', fr: 'Assurance maladie nationale', en: 'National Health Insurance' },
      { id: 'nenkin', kana: 'ねんきん', kanji: '年金', romaji: 'nenkin', fr: 'Retraite (cotisation de pension)', en: 'Pension (contributions)' },
      { id: 'madoguchi', kana: 'まどぐち', kanji: '窓口', romaji: 'madoguchi', fr: 'Guichet', en: 'Counter (service window)' },
      { id: 'bangofuda', kana: 'ばんごうふだ', kanji: '番号札', romaji: 'bangō fuda', fr: 'Ticket numéroté (file d’attente)', en: 'Numbered ticket (queue)' },
      { id: 'shinseisho', kana: 'しんせいしょ', kanji: '申請書', romaji: 'shinseisho', fr: 'Formulaire de demande', en: 'Application form' },
      { id: 'sain', kana: 'サイン', romaji: 'sain', fr: 'Signature', en: 'Signature' },
      { id: 'hanko', kana: 'はんこ', romaji: 'hanko', fr: 'Tampon personnel (sceau)', en: 'Personal stamp (seal)', note: 'Pour les étrangers, une signature suffit souvent.', noteEn: 'For foreigners, a signature is often enough.' },
      { id: 'eigo', kana: 'えいご', kanji: '英語', romaji: 'eigo', fr: 'Anglais (la langue)', en: 'English (the language)', note: '« Eigo wa daijōbu desu ka ? » = l’anglais, ça vous va ?', noteEn: '“Eigo wa daijōbu desu ka?” = is English OK for you?' },
    ],
  },
  {
    id: 'banque',
    titre: 'Banque',
    icone: '🏦',
    description: 'Ouvrir un compte, retirer, virer',
    titreEn: 'Bank',
    descriptionEn: 'Opening an account, withdrawing, transfers',
    mots: [
      { id: 'ginko', kana: 'ぎんこう', kanji: '銀行', romaji: 'ginkō', fr: 'Banque', en: 'Bank' },
      { id: 'yuchoginko', kana: 'ゆうちょぎんこう', kanji: 'ゆうちょ銀行', romaji: 'yūcho ginkō', fr: 'Banque de la Poste japonaise', en: 'Japan Post Bank', note: 'Souvent la plus simple pour les nouveaux arrivants.', noteEn: 'Often the easiest for newcomers.' },
      { id: 'koza', kana: 'こうざ', kanji: '口座', romaji: 'kōza', fr: 'Compte (bancaire)', en: '(Bank) account' },
      { id: 'kozaohirakitai', kana: 'こうざをひらきたいです', kanji: '口座を開きたいです', romaji: 'kōza o hirakitai desu', fr: 'Je voudrais ouvrir un compte', en: 'I’d like to open an account' },
      { id: 'tsucho', kana: 'つうちょう', kanji: '通帳', romaji: 'tsūchō', fr: 'Livret de compte (carnet)', en: 'Bankbook' },
      { id: 'kyasshukado', kana: 'キャッシュカード', romaji: 'kyasshu kādo', fr: 'Carte de retrait', en: 'Cash card (for withdrawals)' },
      { id: 'anshobango', kana: 'あんしょうばんごう', kanji: '暗証番号', romaji: 'anshō bangō', fr: 'Code secret (PIN)', en: 'PIN code' },
      { id: 'hikidashi', kana: 'ひきだし', kanji: '引き出し', romaji: 'hikidashi', fr: 'Retrait (d’argent)', en: 'Withdrawal (of money)', note: 'Les distributeurs des konbini (7-Eleven notamment) acceptent souvent les cartes étrangères.', noteEn: 'Konbini ATMs (7-Eleven in particular) often accept foreign cards.' },
      { id: 'furikomi', kana: 'ふりこみ', kanji: '振込', romaji: 'furikomi', fr: 'Virement', en: 'Bank transfer' },
      { id: 'zandaka', kana: 'ざんだか', kanji: '残高', romaji: 'zandaka', fr: 'Solde (du compte)', en: '(Account) balance' },
      { id: 'tesuryo', kana: 'てすうりょう', kanji: '手数料', romaji: 'tesūryō', fr: 'Frais (commission)', en: 'Fee (commission)' },
      { id: 'inkan', kana: 'いんかん', kanji: '印鑑', romaji: 'inkan', fr: 'Sceau enregistré', en: 'Registered seal', note: 'Certaines banques le demandent encore ; d’autres acceptent la signature.', noteEn: 'Some banks still ask for it; others accept a signature.' },
    ],
  },
  {
    id: 'logement',
    titre: 'Logement',
    icone: '🏠',
    description: 'Agence, loyer, caution, contrat',
    titreEn: 'Housing',
    descriptionEn: 'Agency, rent, deposit, contract',
    mots: [
      { id: 'fudosanya', kana: 'ふどうさんや', kanji: '不動産屋', romaji: 'fudōsan’ya', fr: 'Agence immobilière', en: 'Real estate agency' },
      { id: 'shea-hausu', kana: 'シェアハウス', romaji: 'shea hausu', fr: 'Share house (colocation)', en: 'Share house' },
      { id: 'apato', kana: 'アパート', romaji: 'apāto', fr: 'Appartement (petit immeuble)', en: 'Apartment (small building)' },
      { id: 'manshon', kana: 'マンション', romaji: 'manshon', fr: 'Appartement (immeuble en béton)', en: 'Apartment (concrete building)', note: 'Faux ami : ce n’est pas un manoir, juste un immeuble plus solide qu’une « apāto ».', noteEn: 'False friend: it isn’t a mansion, just a sturdier building than an “apāto”.' },
      { id: 'yachin', kana: 'やちん', kanji: '家賃', romaji: 'yachin', fr: 'Loyer', en: 'Rent' },
      { id: 'kanrihi', kana: 'かんりひ', kanji: '管理費', romaji: 'kanrihi', fr: 'Charges (frais de gestion)', en: 'Maintenance fee (service charges)' },
      { id: 'shikikin', kana: 'しききん', kanji: '敷金', romaji: 'shikikin', fr: 'Caution (dépôt de garantie)', en: 'Deposit' },
      { id: 'reikin', kana: 'れいきん', kanji: '礼金', romaji: 'reikin', fr: '« Argent de remerciement » au propriétaire', en: '“Key money” for the landlord', note: 'Somme versée à l’entrée, non remboursée.', noteEn: 'Paid when you move in, not refunded.' },
      { id: 'hoshonin', kana: 'ほしょうにん', kanji: '保証人', romaji: 'hoshōnin', fr: 'Garant (personne)', en: 'Guarantor (person)' },
      { id: 'hoshogaisha', kana: 'ほしょうがいしゃ', kanji: '保証会社', romaji: 'hoshō gaisha', fr: 'Société de garantie', en: 'Guarantor company', note: 'Remplace le garant, contre paiement : fréquent pour les étrangers.', noteEn: 'Replaces the guarantor, for a fee: common for foreigners.' },
      { id: 'keiyaku', kana: 'けいやく', kanji: '契約', romaji: 'keiyaku', fr: 'Contrat', en: 'Contract' },
      { id: 'naiken', kana: 'ないけん', kanji: '内見', romaji: 'naiken', fr: 'Visite (du logement)', en: 'Viewing (of the place)' },
      { id: 'toho', kana: 'とほ', kanji: '徒歩', romaji: 'toho', fr: 'À pied', en: 'On foot', note: 'Sur les annonces : « 駅徒歩5分 » = 5 minutes à pied de la gare.', noteEn: 'In listings: “駅徒歩5分” = 5 minutes’ walk from the station.' },
      { id: 'gomidashi', kana: 'ごみだし', kanji: 'ゴミ出し', romaji: 'gomidashi', fr: 'Sortir les poubelles', en: 'Taking out the rubbish', note: 'Tri strict et jours fixes selon la mairie : demande le calendrier.', noteEn: 'Strict sorting and fixed days set by the city: ask for the calendar.' },
    ],
  },
  {
    id: 'travail',
    titre: 'Petit boulot',
    icone: '💼',
    description: 'Entretien, horaires, salaire, collègues',
    titreEn: 'Part-time job',
    descriptionEn: 'Interview, hours, pay, colleagues',
    mots: [
      { id: 'arubaito', kana: 'アルバイト', romaji: 'arubaito', fr: 'Petit boulot', en: 'Part-time job', note: 'Souvent raccourci en « baito ».', noteEn: 'Often shortened to “baito”.' },
      { id: 'mensetsu', kana: 'めんせつ', kanji: '面接', romaji: 'mensetsu', fr: 'Entretien d’embauche', en: 'Job interview' },
      { id: 'rirekisho', kana: 'りれきしょ', kanji: '履歴書', romaji: 'rirekisho', fr: 'CV (format japonais)', en: 'CV (Japanese format)', note: 'Modèle vendu en konbini, avec une photo d’identité.', noteEn: 'Template sold in konbini, with an ID photo.' },
      { id: 'jikyu', kana: 'じきゅう', kanji: '時給', romaji: 'jikyū', fr: 'Salaire horaire', en: 'Hourly wage' },
      { id: 'kyuryo', kana: 'きゅうりょう', kanji: '給料', romaji: 'kyūryō', fr: 'Salaire, paie', en: 'Salary, pay' },
      { id: 'kotsuhi', kana: 'こうつうひ', kanji: '交通費', romaji: 'kōtsūhi', fr: 'Frais de transport', en: 'Travel expenses', note: 'Souvent remboursés par l’employeur : demande.', noteEn: 'Often paid back by the employer: ask.' },
      { id: 'shifuto', kana: 'シフト', romaji: 'shifuto', fr: 'Planning (horaires de travail)', en: 'Shift schedule' },
      { id: 'shukkin', kana: 'しゅっきん', kanji: '出勤', romaji: 'shukkin', fr: 'Arriver au travail, prendre son poste', en: 'Arriving at work, starting your shift' },
      { id: 'zangyo', kana: 'ざんぎょう', kanji: '残業', romaji: 'zangyō', fr: 'Heures supplémentaires', en: 'Overtime' },
      { id: 'yasumi', kana: 'やすみ', kanji: '休み', romaji: 'yasumi', fr: 'Repos, jour de congé', en: 'Rest, day off' },
      { id: 'chikoku', kana: 'ちこく', kanji: '遅刻', romaji: 'chikoku', fr: 'Retard', en: 'Being late', note: 'Très mal vu : préviens toujours avant si tu vas être en retard.', noteEn: 'Badly seen: always let them know beforehand if you’ll be late.' },
      { id: 'otsukaresama', kana: 'おつかれさまです', kanji: 'お疲れさまです', romaji: 'otsukaresama desu', fr: 'Merci pour ton travail (salut entre collègues)', en: 'Thanks for your hard work (greeting between colleagues)', note: 'Se dit en arrivant, en croisant un collègue, en partant.', noteEn: 'Said when arriving, when passing a colleague, when leaving.' },
      { id: 'osakini', kana: 'おさきにしつれいします', kanji: 'お先に失礼します', romaji: 'osaki ni shitsurei shimasu', fr: 'Je pars avant vous (en quittant le travail)', en: 'I’m leaving before you (when leaving work)' },
      { id: 'nihongosukoshi', kana: 'にほんごがすこしできます', kanji: '日本語が少しできます', romaji: 'nihongo ga sukoshi dekimasu', fr: 'Je parle un peu japonais', en: 'I speak a little Japanese' },
    ],
  },
  {
    id: 'urgences',
    titre: 'Urgences et santé',
    icone: '🚑',
    description: 'Appeler à l’aide, médecin, séisme',
    titreEn: 'Emergencies and health',
    descriptionEn: 'Calling for help, doctor, earthquake',
    mots: [
      { id: 'tasukete', kana: 'たすけて', kanji: '助けて', romaji: 'tasukete', fr: 'À l’aide !', en: 'Help!' },
      { id: 'kyukyusha', kana: 'きゅうきゅうしゃ', kanji: '救急車', romaji: 'kyūkyūsha', fr: 'Ambulance', en: 'Ambulance', note: 'Numéro 119 (ambulance et pompiers).', noteEn: 'Number 119 (ambulance and fire).' },
      { id: 'keisatsu', kana: 'けいさつ', kanji: '警察', romaji: 'keisatsu', fr: 'Police', en: 'Police', note: 'Numéro 110.', noteEn: 'Number 110.' },
      { id: 'koban', kana: 'こうばん', kanji: '交番', romaji: 'kōban', fr: 'Petit poste de police de quartier', en: 'Neighbourhood police box', note: 'Aussi pour les objets perdus ou demander ton chemin.', noteEn: 'Also for lost property or asking for directions.' },
      { id: 'kaji', kana: 'かじ', kanji: '火事', romaji: 'kaji', fr: 'Incendie', en: 'Fire' },
      { id: 'jishin', kana: 'じしん', kanji: '地震', romaji: 'jishin', fr: 'Tremblement de terre', en: 'Earthquake' },
      { id: 'hinanjo', kana: 'ひなんじょ', kanji: '避難所', romaji: 'hinanjo', fr: 'Centre d’évacuation (refuge)', en: 'Evacuation centre (shelter)' },
      { id: 'byoin', kana: 'びょういん', kanji: '病院', romaji: 'byōin', fr: 'Hôpital, clinique', en: 'Hospital, clinic', note: 'Attention : « biyōin » (びよういん) = salon de coiffure !', noteEn: 'Careful: “biyōin” (びよういん) = hair salon!' },
      { id: 'yakkyoku', kana: 'やっきょく', kanji: '薬局', romaji: 'yakkyoku', fr: 'Pharmacie', en: 'Pharmacy' },
      { id: 'kusuri', kana: 'くすり', kanji: '薬', romaji: 'kusuri', fr: 'Médicament', en: 'Medicine' },
      { id: 'hokensho', kana: 'ほけんしょう', kanji: '保険証', romaji: 'hokenshō', fr: 'Carte d’assurance maladie', en: 'Health insurance card', note: 'À montrer à chaque visite chez le médecin.', noteEn: 'Show it at every doctor’s visit.' },
      { id: 'itai', kana: 'いたい', kanji: '痛い', romaji: 'itai', fr: 'J’ai mal, ça fait mal', en: 'It hurts' },
      { id: 'netsu', kana: 'ねつ', kanji: '熱', romaji: 'netsu', fr: 'Fièvre', en: 'Fever' },
      { id: 'guaigawarui', kana: 'ぐあいがわるいです', kanji: '具合が悪いです', romaji: 'guai ga warui desu', fr: 'Je ne me sens pas bien', en: 'I don’t feel well' },
      { id: 'nakushimashita', kana: 'なくしました', romaji: 'nakushimashita', fr: 'J’ai perdu (quelque chose)', en: 'I lost (something)', note: 'Avec l’objet devant : « saifu o nakushimashita » = j’ai perdu mon portefeuille.', noteEn: 'With the item in front: “saifu o nakushimashita” = I lost my wallet.' },
    ],
  },
]

export const MOT_PAR_ID = new Map(THEMES.flatMap((t) => t.mots.map((m) => [m.id, m])))
