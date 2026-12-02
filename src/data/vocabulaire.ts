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
  {
    id: 'restaurant',
    titre: 'Restaurant',
    icone: '🍜',
    description: 'Combien de personnes, commander, l’addition',
    mots: [
      { id: 'nanmeisama', kana: 'なんめいさまですか', kanji: '何名様ですか', romaji: 'nanmeisama desu ka', fr: 'Combien de personnes ?', note: 'Question posée à l’entrée. Réponds avec tes doigts, ou « hitori » / « futari ».' },
      { id: 'hitori', kana: 'ひとり', kanji: '一人', romaji: 'hitori', fr: 'Une personne (seul·e)' },
      { id: 'futari', kana: 'ふたり', kanji: '二人', romaji: 'futari', fr: 'Deux personnes' },
      { id: 'menyu', kana: 'メニュー', romaji: 'menyū', fr: 'Menu, carte' },
      { id: 'osusume', kana: 'おすすめ', romaji: 'osusume', fr: 'Recommandation (du chef)', note: '« Osusume wa nan desu ka ? » = qu’est-ce que vous me conseillez ?' },
      { id: 'koreokudasai', kana: 'これをください', romaji: 'kore o kudasai', fr: 'Je voudrais ceci', note: 'En montrant du doigt sur le menu : ça marche partout.' },
      { id: 'omizu', kana: 'おみず', kanji: 'お水', romaji: 'omizu', fr: 'De l’eau', note: 'L’eau (ou le thé) est en général gratuite et servie d’office.' },
      { id: 'tennai', kana: 'てんない', kanji: '店内', romaji: 'tennai', fr: 'Sur place' },
      { id: 'mochikaeri', kana: 'もちかえり', kanji: '持ち帰り', romaji: 'mochikaeri', fr: 'À emporter' },
      { id: 'oishii', kana: 'おいしい', kanji: '美味しい', romaji: 'oishii', fr: 'C’est bon, délicieux' },
      { id: 'karai', kana: 'からい', kanji: '辛い', romaji: 'karai', fr: 'Épicé (piquant)' },
      { id: 'arerugi', kana: 'アレルギー', romaji: 'arerugī', fr: 'Allergie' },
      { id: 'bejitarian', kana: 'ベジタリアン', romaji: 'bejitarian', fr: 'Végétarien·ne', note: 'Peu courant : le bouillon contient souvent du poisson (dashi). Demande bien.' },
      { id: 'itadakimasu', kana: 'いただきます', romaji: 'itadakimasu', fr: 'Bon appétit (avant de manger)', note: 'Se dit avant chaque repas, même seul·e.' },
      { id: 'gochisosama', kana: 'ごちそうさまでした', romaji: 'gochisōsama deshita', fr: 'Merci pour le repas', note: 'En partant du restaurant ou à la fin du repas : très apprécié.' },
      { id: 'okaikei', kana: 'おかいけい', kanji: 'お会計', romaji: 'okaikei', fr: 'L’addition', note: '« Okaikei onegai shimasu ». On paie souvent à la caisse près de la sortie, et on ne laisse pas de pourboire.' },
    ],
  },
  {
    id: 'mairie',
    titre: 'Mairie et démarches',
    icone: '🏛',
    description: 'Inscription, jūminhyō, assurance, guichets',
    mots: [
      { id: 'shiyakusho', kana: 'しやくしょ', kanji: '市役所', romaji: 'shiyakusho', fr: 'Mairie (de la ville)' },
      { id: 'kuyakusho', kana: 'くやくしょ', kanji: '区役所', romaji: 'kuyakusho', fr: 'Mairie d’arrondissement', note: 'À Tokyo et dans les grandes villes, on va à celle de son arrondissement (ku).' },
      { id: 'tennyutodoke', kana: 'てんにゅうとどけ', kanji: '転入届', romaji: 'tennyū todoke', fr: 'Déclaration d’arrivée (d’adresse)', note: 'À faire dans les 14 jours après avoir trouvé un logement.' },
      { id: 'juminhyo', kana: 'じゅうみんひょう', kanji: '住民票', romaji: 'jūminhyō', fr: 'Certificat de résidence', note: 'Souvent demandé pour la banque, le téléphone, le travail.' },
      { id: 'zairyukado', kana: 'ざいりゅうカード', kanji: '在留カード', romaji: 'zairyū kādo', fr: 'Carte de résident' },
      { id: 'jusho', kana: 'じゅうしょ', kanji: '住所', romaji: 'jūsho', fr: 'Adresse' },
      { id: 'mainanba', kana: 'マイナンバー', romaji: 'mainanbā', fr: 'My Number (numéro d’identification)', note: 'Numéro personnel à 12 chiffres, demandé par les employeurs et les banques.' },
      { id: 'kokuminkenkohoken', kana: 'こくみんけんこうほけん', kanji: '国民健康保険', romaji: 'kokumin kenkō hoken', fr: 'Assurance maladie nationale' },
      { id: 'nenkin', kana: 'ねんきん', kanji: '年金', romaji: 'nenkin', fr: 'Retraite (cotisation de pension)' },
      { id: 'madoguchi', kana: 'まどぐち', kanji: '窓口', romaji: 'madoguchi', fr: 'Guichet' },
      { id: 'bangofuda', kana: 'ばんごうふだ', kanji: '番号札', romaji: 'bangō fuda', fr: 'Ticket numéroté (file d’attente)' },
      { id: 'shinseisho', kana: 'しんせいしょ', kanji: '申請書', romaji: 'shinseisho', fr: 'Formulaire de demande' },
      { id: 'sain', kana: 'サイン', romaji: 'sain', fr: 'Signature' },
      { id: 'hanko', kana: 'はんこ', romaji: 'hanko', fr: 'Tampon personnel (sceau)', note: 'Pour les étrangers, une signature suffit souvent.' },
      { id: 'eigo', kana: 'えいご', kanji: '英語', romaji: 'eigo', fr: 'Anglais (la langue)', note: '« Eigo wa daijōbu desu ka ? » = l’anglais, ça vous va ?' },
    ],
  },
  {
    id: 'banque',
    titre: 'Banque',
    icone: '🏦',
    description: 'Ouvrir un compte, retirer, virer',
    mots: [
      { id: 'ginko', kana: 'ぎんこう', kanji: '銀行', romaji: 'ginkō', fr: 'Banque' },
      { id: 'yuchoginko', kana: 'ゆうちょぎんこう', kanji: 'ゆうちょ銀行', romaji: 'yūcho ginkō', fr: 'Banque de la Poste japonaise', note: 'Souvent la plus simple pour les nouveaux arrivants.' },
      { id: 'koza', kana: 'こうざ', kanji: '口座', romaji: 'kōza', fr: 'Compte (bancaire)' },
      { id: 'kozaohirakitai', kana: 'こうざをひらきたいです', kanji: '口座を開きたいです', romaji: 'kōza o hirakitai desu', fr: 'Je voudrais ouvrir un compte' },
      { id: 'tsucho', kana: 'つうちょう', kanji: '通帳', romaji: 'tsūchō', fr: 'Livret de compte (carnet)' },
      { id: 'kyasshukado', kana: 'キャッシュカード', romaji: 'kyasshu kādo', fr: 'Carte de retrait' },
      { id: 'anshobango', kana: 'あんしょうばんごう', kanji: '暗証番号', romaji: 'anshō bangō', fr: 'Code secret (PIN)' },
      { id: 'hikidashi', kana: 'ひきだし', kanji: '引き出し', romaji: 'hikidashi', fr: 'Retrait (d’argent)', note: 'Les distributeurs des konbini (7-Eleven notamment) acceptent souvent les cartes étrangères.' },
      { id: 'furikomi', kana: 'ふりこみ', kanji: '振込', romaji: 'furikomi', fr: 'Virement' },
      { id: 'zandaka', kana: 'ざんだか', kanji: '残高', romaji: 'zandaka', fr: 'Solde (du compte)' },
      { id: 'tesuryo', kana: 'てすうりょう', kanji: '手数料', romaji: 'tesūryō', fr: 'Frais (commission)' },
      { id: 'inkan', kana: 'いんかん', kanji: '印鑑', romaji: 'inkan', fr: 'Sceau enregistré', note: 'Certaines banques le demandent encore ; d’autres acceptent la signature.' },
    ],
  },
  {
    id: 'logement',
    titre: 'Logement',
    icone: '🏠',
    description: 'Agence, loyer, caution, contrat',
    mots: [
      { id: 'fudosanya', kana: 'ふどうさんや', kanji: '不動産屋', romaji: 'fudōsan’ya', fr: 'Agence immobilière' },
      { id: 'shea-hausu', kana: 'シェアハウス', romaji: 'shea hausu', fr: 'Share house (colocation)' },
      { id: 'apato', kana: 'アパート', romaji: 'apāto', fr: 'Appartement (petit immeuble)' },
      { id: 'manshon', kana: 'マンション', romaji: 'manshon', fr: 'Appartement (immeuble en béton)', note: 'Faux ami : ce n’est pas un manoir, juste un immeuble plus solide qu’une « apāto ».' },
      { id: 'yachin', kana: 'やちん', kanji: '家賃', romaji: 'yachin', fr: 'Loyer' },
      { id: 'kanrihi', kana: 'かんりひ', kanji: '管理費', romaji: 'kanrihi', fr: 'Charges (frais de gestion)' },
      { id: 'shikikin', kana: 'しききん', kanji: '敷金', romaji: 'shikikin', fr: 'Caution (dépôt de garantie)' },
      { id: 'reikin', kana: 'れいきん', kanji: '礼金', romaji: 'reikin', fr: '« Argent de remerciement » au propriétaire', note: 'Somme versée à l’entrée, non remboursée.' },
      { id: 'hoshonin', kana: 'ほしょうにん', kanji: '保証人', romaji: 'hoshōnin', fr: 'Garant (personne)' },
      { id: 'hoshogaisha', kana: 'ほしょうがいしゃ', kanji: '保証会社', romaji: 'hoshō gaisha', fr: 'Société de garantie', note: 'Remplace le garant, contre paiement : fréquent pour les étrangers.' },
      { id: 'keiyaku', kana: 'けいやく', kanji: '契約', romaji: 'keiyaku', fr: 'Contrat' },
      { id: 'naiken', kana: 'ないけん', kanji: '内見', romaji: 'naiken', fr: 'Visite (du logement)' },
      { id: 'toho', kana: 'とほ', kanji: '徒歩', romaji: 'toho', fr: 'À pied', note: 'Sur les annonces : « 駅徒歩5分 » = 5 minutes à pied de la gare.' },
      { id: 'gomidashi', kana: 'ごみだし', kanji: 'ゴミ出し', romaji: 'gomidashi', fr: 'Sortir les poubelles', note: 'Tri strict et jours fixes selon la mairie : demande le calendrier.' },
    ],
  },
  {
    id: 'travail',
    titre: 'Petit boulot',
    icone: '💼',
    description: 'Entretien, horaires, salaire, collègues',
    mots: [
      { id: 'arubaito', kana: 'アルバイト', romaji: 'arubaito', fr: 'Petit boulot', note: 'Souvent raccourci en « baito ».' },
      { id: 'mensetsu', kana: 'めんせつ', kanji: '面接', romaji: 'mensetsu', fr: 'Entretien d’embauche' },
      { id: 'rirekisho', kana: 'りれきしょ', kanji: '履歴書', romaji: 'rirekisho', fr: 'CV (format japonais)', note: 'Modèle vendu en konbini, avec une photo d’identité.' },
      { id: 'jikyu', kana: 'じきゅう', kanji: '時給', romaji: 'jikyū', fr: 'Salaire horaire' },
      { id: 'kyuryo', kana: 'きゅうりょう', kanji: '給料', romaji: 'kyūryō', fr: 'Salaire, paie' },
      { id: 'kotsuhi', kana: 'こうつうひ', kanji: '交通費', romaji: 'kōtsūhi', fr: 'Frais de transport', note: 'Souvent remboursés par l’employeur : demande.' },
      { id: 'shifuto', kana: 'シフト', romaji: 'shifuto', fr: 'Planning (horaires de travail)' },
      { id: 'shukkin', kana: 'しゅっきん', kanji: '出勤', romaji: 'shukkin', fr: 'Arriver au travail, prendre son poste' },
      { id: 'zangyo', kana: 'ざんぎょう', kanji: '残業', romaji: 'zangyō', fr: 'Heures supplémentaires' },
      { id: 'yasumi', kana: 'やすみ', kanji: '休み', romaji: 'yasumi', fr: 'Repos, jour de congé' },
      { id: 'chikoku', kana: 'ちこく', kanji: '遅刻', romaji: 'chikoku', fr: 'Retard', note: 'Très mal vu : préviens toujours avant si tu vas être en retard.' },
      { id: 'otsukaresama', kana: 'おつかれさまです', kanji: 'お疲れさまです', romaji: 'otsukaresama desu', fr: 'Merci pour ton travail (salut entre collègues)', note: 'Se dit en arrivant, en croisant un collègue, en partant.' },
      { id: 'osakini', kana: 'おさきにしつれいします', kanji: 'お先に失礼します', romaji: 'osaki ni shitsurei shimasu', fr: 'Je pars avant vous (en quittant le travail)' },
      { id: 'nihongosukoshi', kana: 'にほんごがすこしできます', kanji: '日本語が少しできます', romaji: 'nihongo ga sukoshi dekimasu', fr: 'Je parle un peu japonais' },
    ],
  },
  {
    id: 'urgences',
    titre: 'Urgences et santé',
    icone: '🚑',
    description: 'Appeler à l’aide, médecin, séisme',
    mots: [
      { id: 'tasukete', kana: 'たすけて', kanji: '助けて', romaji: 'tasukete', fr: 'À l’aide !' },
      { id: 'kyukyusha', kana: 'きゅうきゅうしゃ', kanji: '救急車', romaji: 'kyūkyūsha', fr: 'Ambulance', note: 'Numéro 119 (ambulance et pompiers).' },
      { id: 'keisatsu', kana: 'けいさつ', kanji: '警察', romaji: 'keisatsu', fr: 'Police', note: 'Numéro 110.' },
      { id: 'koban', kana: 'こうばん', kanji: '交番', romaji: 'kōban', fr: 'Petit poste de police de quartier', note: 'Aussi pour les objets perdus ou demander ton chemin.' },
      { id: 'kaji', kana: 'かじ', kanji: '火事', romaji: 'kaji', fr: 'Incendie' },
      { id: 'jishin', kana: 'じしん', kanji: '地震', romaji: 'jishin', fr: 'Tremblement de terre' },
      { id: 'hinanjo', kana: 'ひなんじょ', kanji: '避難所', romaji: 'hinanjo', fr: 'Centre d’évacuation (refuge)' },
      { id: 'byoin', kana: 'びょういん', kanji: '病院', romaji: 'byōin', fr: 'Hôpital, clinique', note: 'Attention : « biyōin » (びよういん) = salon de coiffure !' },
      { id: 'yakkyoku', kana: 'やっきょく', kanji: '薬局', romaji: 'yakkyoku', fr: 'Pharmacie' },
      { id: 'kusuri', kana: 'くすり', kanji: '薬', romaji: 'kusuri', fr: 'Médicament' },
      { id: 'hokensho', kana: 'ほけんしょう', kanji: '保険証', romaji: 'hokenshō', fr: 'Carte d’assurance maladie', note: 'À montrer à chaque visite chez le médecin.' },
      { id: 'itai', kana: 'いたい', kanji: '痛い', romaji: 'itai', fr: 'J’ai mal, ça fait mal' },
      { id: 'netsu', kana: 'ねつ', kanji: '熱', romaji: 'netsu', fr: 'Fièvre' },
      { id: 'guaigawarui', kana: 'ぐあいがわるいです', kanji: '具合が悪いです', romaji: 'guai ga warui desu', fr: 'Je ne me sens pas bien' },
      { id: 'nakushimashita', kana: 'なくしました', romaji: 'nakushimashita', fr: 'J’ai perdu (quelque chose)', note: 'Avec l’objet devant : « saifu o nakushimashita » = j’ai perdu mon portefeuille.' },
    ],
  },
]

export const MOT_PAR_ID = new Map(THEMES.flatMap((t) => t.mots.map((m) => [m.id, m])))
