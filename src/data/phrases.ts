// ============================================================
//  PHRASES UTILES, PAR SITUATION
// ============================================================
// Même format que le vocabulaire (voir vocabulaire.ts) : kana, kanji éventuel, romaji Hepburn,
// traduction, note. Vérification : « npm run verifier-vocabulaire » (vérifie aussi ce fichier).
//
// Particules : は se lit « wa », を se lit « o ».
// ============================================================

import type { Theme } from './vocabulaire'

export const SITUATIONS: Theme[] = [
  {
    id: 'base',
    titre: 'Se débrouiller',
    icone: '🧭',
    description: 'Quand tu ne comprends pas',
    titreEn: 'Getting by',
    descriptionEn: 'When you don’t understand',
    mots: [
      { id: 'p-nihongo-wakarimasen', kana: 'にほんごがわかりません', kanji: '日本語が分かりません', romaji: 'nihongo ga wakarimasen', fr: 'Je ne comprends pas le japonais.', en: 'I don’t understand Japanese.' },
      { id: 'p-mo-ichido', kana: 'もういちどおねがいします', kanji: 'もう一度お願いします', romaji: 'mō ichido onegai shimasu', fr: 'Encore une fois, s’il vous plaît.', en: 'Once more, please.' },
      { id: 'p-yukkuri', kana: 'ゆっくりおねがいします', kanji: 'ゆっくりお願いします', romaji: 'yukkuri onegai shimasu', fr: 'Plus lentement, s’il vous plaît.', en: 'More slowly, please.' },
      { id: 'p-eigo', kana: 'えいごははなせますか', kanji: '英語は話せますか', romaji: 'eigo wa hanasemasu ka', fr: 'Vous parlez anglais ?', en: 'Do you speak English?' },
      { id: 'p-kaite', kana: 'かいてもらえますか', kanji: '書いてもらえますか', romaji: 'kaite moraemasu ka', fr: 'Vous pouvez me l’écrire ?', en: 'Could you write it down for me?', note: 'Pratique avec un traducteur photo sur le téléphone.', noteEn: 'Handy with a photo translator on your phone.' },
    ],
  },
  {
    id: 'konbini',
    titre: 'Au konbini',
    icone: '🏪',
    description: 'Sac, bentō, carte de fidélité',
    titreEn: 'At the konbini',
    descriptionEn: 'Bag, bentō, loyalty card',
    mots: [
      { id: 'p-kore-kudasai', kana: 'これをください', romaji: 'kore o kudasai', fr: 'Je voudrais ceci.', en: 'I’d like this.' },
      { id: 'p-fukuro', kana: 'ふくろはいりません', kanji: '袋はいりません', romaji: 'fukuro wa irimasen', fr: 'Je n’ai pas besoin de sac.', en: 'I don’t need a bag.' },
      { id: 'p-atatamete', kana: 'あたためてください', kanji: '温めてください', romaji: 'atatamete kudasai', fr: 'Réchauffez-le, s’il vous plaît.', en: 'Please heat it up.' },
      { id: 'p-pointo', kana: 'ポイントカードはないです', romaji: 'pointo kādo wa nai desu', fr: 'Je n’ai pas de carte de fidélité.', en: 'I don’t have a loyalty card.' },
      { id: 'p-toire', kana: 'トイレはどこですか', romaji: 'toire wa doko desu ka', fr: 'Où sont les toilettes ?', en: 'Where is the toilet?' },
    ],
  },
  {
    id: 'restaurant',
    titre: 'Au restaurant',
    icone: '🍜',
    description: 'Entrer, commander, payer',
    titreEn: 'At the restaurant',
    descriptionEn: 'Going in, ordering, paying',
    mots: [
      { id: 'p-futari', kana: 'ふたりです', kanji: '二人です', romaji: 'futari desu', fr: 'Nous sommes deux.', en: 'There are two of us.' },
      { id: 'p-menyu', kana: 'メニューをください', romaji: 'menyū o kudasai', fr: 'Le menu, s’il vous plaît.', en: 'The menu, please.' },
      { id: 'p-osusume', kana: 'おすすめはなんですか', kanji: 'おすすめは何ですか', romaji: 'osusume wa nan desu ka', fr: 'Qu’est-ce que vous me conseillez ?', en: 'What do you recommend?' },
      { id: 'p-arerugi', kana: 'たまごアレルギーがあります', kanji: '卵アレルギーがあります', romaji: 'tamago arerugī ga arimasu', fr: 'Je suis allergique aux œufs.', en: 'I’m allergic to eggs.', note: 'Remplace « tamago » (œuf) par ton allergie.', noteEn: 'Replace “tamago” (egg) with your allergy.' },
      { id: 'p-okaikei', kana: 'おかいけいおねがいします', kanji: 'お会計お願いします', romaji: 'okaikei onegai shimasu', fr: 'L’addition, s’il vous plaît.', en: 'The bill, please.' },
    ],
  },
  {
    id: 'transports',
    titre: 'Dans les transports',
    icone: '🚃',
    description: 'Trouver son train et son quai',
    titreEn: 'On public transport',
    descriptionEn: 'Finding your train and platform',
    mots: [
      { id: 'p-eki-doko', kana: 'えきはどこですか', kanji: '駅はどこですか', romaji: 'eki wa doko desu ka', fr: 'Où est la gare ?', en: 'Where is the station?' },
      { id: 'p-nanbansen', kana: 'なんばんせんですか', kanji: '何番線ですか', romaji: 'nanbansen desu ka', fr: 'C’est quel quai ?', en: 'Which platform is it?' },
      { id: 'p-tomarimasu', kana: 'このでんしゃはしんじゅくにとまりますか', kanji: 'この電車は新宿に止まりますか', romaji: 'kono densha wa Shinjuku ni tomarimasu ka', fr: 'Ce train s’arrête-t-il à Shinjuku ?', en: 'Does this train stop at Shinjuku?', note: 'Remplace « Shinjuku » par ta gare.', noteEn: 'Replace “Shinjuku” with your station.' },
      { id: 'p-chaji', kana: 'チャージしたいです', romaji: 'chāji shitai desu', fr: 'Je voudrais recharger (ma carte).', en: 'I’d like to top up (my card).' },
      { id: 'p-kippu', kana: 'きっぷをなくしました', kanji: '切符をなくしました', romaji: 'kippu o nakushimashita', fr: 'J’ai perdu mon billet.', en: 'I lost my ticket.' },
    ],
  },
  {
    id: 'demarches',
    titre: 'Mairie et banque',
    icone: '🏛',
    description: 'S’inscrire, ouvrir un compte',
    titreEn: 'City hall and bank',
    descriptionEn: 'Registering, opening an account',
    mots: [
      { id: 'p-wakingu', kana: 'ワーキングホリデーです', romaji: 'wākingu horidē desu', fr: 'Je suis en visa vacances-travail.', en: 'I’m on a working holiday visa.' },
      { id: 'p-tennyu', kana: 'てんにゅうとどけをだしたいです', kanji: '転入届を出したいです', romaji: 'tennyū todoke o dashitai desu', fr: 'Je voudrais déclarer mon arrivée (mon adresse).', en: 'I’d like to register my arrival (my address).' },
      { id: 'p-juminhyo', kana: 'じゅうみんひょうをください', kanji: '住民票をください', romaji: 'jūminhyō o kudasai', fr: 'Un certificat de résidence, s’il vous plaît.', en: 'A certificate of residence, please.' },
      { id: 'p-doko-kakeba', kana: 'どこにかけばいいですか', kanji: 'どこに書けばいいですか', romaji: 'doko ni kakeba ii desu ka', fr: 'Où dois-je écrire ?', en: 'Where should I write?' },
      { id: 'p-koza', kana: 'こうざをひらきたいです', kanji: '口座を開きたいです', romaji: 'kōza o hirakitai desu', fr: 'Je voudrais ouvrir un compte.', en: 'I’d like to open an account.' },
    ],
  },
  {
    id: 'travail',
    titre: 'Petit boulot',
    icone: '💼',
    description: 'Appeler pour une annonce, l’entretien',
    titreEn: 'Part-time job',
    descriptionEn: 'Calling about an ad, the interview',
    mots: [
      { id: 'p-boshu-denwa', kana: 'アルバイトのぼしゅうをみてでんわしました', kanji: 'アルバイトの募集を見て、電話しました', romaji: 'arubaito no boshū o mite denwa shimashita', fr: 'J’appelle pour l’annonce de petit boulot.', en: 'I’m calling about the part-time job ad.' },
      { id: 'p-mensetsu-kimashita', kana: 'めんせつにきました', kanji: '面接に来ました', romaji: 'mensetsu ni kimashita', fr: 'Je viens pour l’entretien.', en: 'I’m here for the interview.' },
      { id: 'p-furansu-kara', kana: 'はじめましてフランスからきました', kanji: 'はじめまして。フランスから来ました', romaji: 'hajimemashite Furansu kara kimashita', fr: 'Enchanté(e), je viens de France.', en: 'Nice to meet you, I’m from France.', note: 'Pour dire ton nom : « (ton nom) to mōshimasu » (je m’appelle…).', noteEn: 'To say your name: “(your name) to mōshimasu” (my name is…).' },
      { id: 'p-itsukara', kana: 'いつからはたらけますか', kanji: 'いつから働けますか', romaji: 'itsu kara hatarakemasu ka', fr: 'À partir de quand pouvez-vous travailler ?', en: 'From when can you work?', note: 'Une question qu’on te posera.', noteEn: 'A question you’ll be asked.' },
      { id: 'p-sugu', kana: 'すぐにはたらけます', kanji: 'すぐに働けます', romaji: 'sugu ni hatarakemasu', fr: 'Je peux commencer tout de suite.', en: 'I can start right away.' },
      { id: 'p-nannichi', kana: 'しゅうになんにちはいれますか', kanji: '週に何日入れますか', romaji: 'shū ni nannichi hairemasu ka', fr: 'Combien de jours par semaine pouvez-vous travailler ?', en: 'How many days a week can you work?', note: 'Une question qu’on te posera.', noteEn: 'A question you’ll be asked.' },
      { id: 'p-mikka', kana: 'しゅうにみっかはたらけます', kanji: '週に三日働けます', romaji: 'shū ni mikka hatarakemasu', fr: 'Je peux travailler 3 jours par semaine.', en: 'I can work 3 days a week.', note: '2 jours : futsuka, 4 jours : yokka, 5 jours : itsuka.', noteEn: '2 days: futsuka, 4 days: yokka, 5 days: itsuka.' },
      { id: 'p-donichi', kana: 'どにちもはたらけます', kanji: '土日も働けます', romaji: 'donichi mo hatarakemasu', fr: 'Je peux aussi travailler le week-end.', en: 'I can also work weekends.' },
      { id: 'p-dono-kurai', kana: 'にほんごはどのくらいできますか', kanji: '日本語はどのくらいできますか', romaji: 'nihongo wa dono kurai dekimasu ka', fr: 'Quel est votre niveau de japonais ?', en: 'How good is your Japanese?', note: 'Une question qu’on te posera. Réponse possible : « nihongo ga sukoshi dekimasu » (je parle un peu japonais).', noteEn: 'A question you’ll be asked. Possible answer: “nihongo ga sukoshi dekimasu” (I speak a little Japanese).' },
      { id: 'p-resutoran', kana: 'レストランではたらいたことがあります', kanji: 'レストランで働いたことがあります', romaji: 'resutoran de hataraita koto ga arimasu', fr: 'J’ai déjà travaillé dans un restaurant.', en: 'I have worked in a restaurant before.', note: 'Remplace « resutoran » par ton expérience : hoteru (hôtel), kafe (café).', noteEn: 'Replace “resutoran” with your experience: hoteru (hotel), kafe (café).' },
      { id: 'p-arigato-mensetsu', kana: 'ありがとうございました', romaji: 'arigatō gozaimashita', fr: 'Merci beaucoup (en partant).', en: 'Thank you very much (when leaving).' },
    ],
  },
  {
    id: 'urgences',
    titre: 'Urgences',
    icone: '🚑',
    description: 'Demander de l’aide, se soigner',
    titreEn: 'Emergencies',
    descriptionEn: 'Asking for help, getting treated',
    mots: [
      { id: 'p-tasukete', kana: 'たすけて', kanji: '助けて', romaji: 'tasukete', fr: 'À l’aide !', en: 'Help!' },
      { id: 'p-kyukyusha', kana: 'きゅうきゅうしゃをよんでください', kanji: '救急車を呼んでください', romaji: 'kyūkyūsha o yonde kudasai', fr: 'Appelez une ambulance !', en: 'Call an ambulance!', note: 'Toi-même : compose le 119.', noteEn: 'Yourself: dial 119.' },
      { id: 'p-byoin', kana: 'びょういんにいきたいです', kanji: '病院に行きたいです', romaji: 'byōin ni ikitai desu', fr: 'Je voudrais aller à l’hôpital.', en: 'I’d like to go to the hospital.' },
      { id: 'p-koko-itai', kana: 'ここがいたいです', kanji: 'ここが痛いです', romaji: 'koko ga itai desu', fr: 'J’ai mal ici.', en: 'It hurts here.', note: 'En montrant l’endroit.', noteEn: 'Pointing at the spot.' },
      { id: 'p-kaji', kana: 'かじです', kanji: '火事です', romaji: 'kaji desu', fr: 'C’est un incendie.', en: 'There’s a fire.', note: 'Au 119, pour les pompiers.', noteEn: 'On 119, for the fire brigade.' },
      { id: 'p-kyukyu', kana: 'きゅうきゅうです', kanji: '救急です', romaji: 'kyūkyū desu', fr: 'C’est une urgence médicale.', en: 'It’s a medical emergency.', note: 'Au 119, pour l’ambulance.', noteEn: 'On 119, for the ambulance.' },
      { id: 'p-kega', kana: 'けがをしました', kanji: '怪我をしました', romaji: 'kega o shimashita', fr: 'Je suis blessé(e).', en: 'I’m injured.' },
      { id: 'p-hinanjo-doko', kana: 'ひなんじょはどこですか', kanji: '避難所はどこですか', romaji: 'hinanjo wa doko desu ka', fr: 'Où est l’abri ?', en: 'Where is the shelter?' },
      { id: 'p-pasupoto', kana: 'パスポートをなくしました', romaji: 'pasupōto o nakushimashita', fr: 'J’ai perdu mon passeport.', en: 'I lost my passport.', note: 'Au kōban, puis contacte l’ambassade.', noteEn: 'At the kōban, then contact your embassy.' },
      { id: 'p-saifu', kana: 'さいふをなくしました', kanji: '財布をなくしました', romaji: 'saifu o nakushimashita', fr: 'J’ai perdu mon portefeuille.', en: 'I lost my wallet.', note: 'Va au kōban (poste de police) : les objets perdus y sont souvent rapportés.', noteEn: 'Go to the kōban (police box): lost items are often handed in there.' },
    ],
  },
]
