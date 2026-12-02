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
    mots: [
      { id: 'p-nihongo-wakarimasen', kana: 'にほんごがわかりません', kanji: '日本語が分かりません', romaji: 'nihongo ga wakarimasen', fr: 'Je ne comprends pas le japonais.' },
      { id: 'p-mo-ichido', kana: 'もういちどおねがいします', kanji: 'もう一度お願いします', romaji: 'mō ichido onegai shimasu', fr: 'Encore une fois, s’il vous plaît.' },
      { id: 'p-yukkuri', kana: 'ゆっくりおねがいします', kanji: 'ゆっくりお願いします', romaji: 'yukkuri onegai shimasu', fr: 'Plus lentement, s’il vous plaît.' },
      { id: 'p-eigo', kana: 'えいごははなせますか', kanji: '英語は話せますか', romaji: 'eigo wa hanasemasu ka', fr: 'Vous parlez anglais ?' },
      { id: 'p-kaite', kana: 'かいてもらえますか', kanji: '書いてもらえますか', romaji: 'kaite moraemasu ka', fr: 'Vous pouvez me l’écrire ?', note: 'Pratique avec un traducteur photo sur le téléphone.' },
    ],
  },
  {
    id: 'konbini',
    titre: 'Au konbini',
    icone: '🏪',
    description: 'Sac, bentō, carte de fidélité',
    mots: [
      { id: 'p-kore-kudasai', kana: 'これをください', romaji: 'kore o kudasai', fr: 'Je voudrais ceci.' },
      { id: 'p-fukuro', kana: 'ふくろはいりません', kanji: '袋はいりません', romaji: 'fukuro wa irimasen', fr: 'Je n’ai pas besoin de sac.' },
      { id: 'p-atatamete', kana: 'あたためてください', kanji: '温めてください', romaji: 'atatamete kudasai', fr: 'Réchauffez-le, s’il vous plaît.' },
      { id: 'p-pointo', kana: 'ポイントカードはないです', romaji: 'pointo kādo wa nai desu', fr: 'Je n’ai pas de carte de fidélité.' },
      { id: 'p-toire', kana: 'トイレはどこですか', romaji: 'toire wa doko desu ka', fr: 'Où sont les toilettes ?' },
    ],
  },
  {
    id: 'restaurant',
    titre: 'Au restaurant',
    icone: '🍜',
    description: 'Entrer, commander, payer',
    mots: [
      { id: 'p-futari', kana: 'ふたりです', kanji: '二人です', romaji: 'futari desu', fr: 'Nous sommes deux.' },
      { id: 'p-menyu', kana: 'メニューをください', romaji: 'menyū o kudasai', fr: 'Le menu, s’il vous plaît.' },
      { id: 'p-osusume', kana: 'おすすめはなんですか', kanji: 'おすすめは何ですか', romaji: 'osusume wa nan desu ka', fr: 'Qu’est-ce que vous me conseillez ?' },
      { id: 'p-arerugi', kana: 'たまごアレルギーがあります', kanji: '卵アレルギーがあります', romaji: 'tamago arerugī ga arimasu', fr: 'Je suis allergique aux œufs.', note: 'Remplace « tamago » (œuf) par ton allergie.' },
      { id: 'p-okaikei', kana: 'おかいけいおねがいします', kanji: 'お会計お願いします', romaji: 'okaikei onegai shimasu', fr: 'L’addition, s’il vous plaît.' },
    ],
  },
  {
    id: 'transports',
    titre: 'Dans les transports',
    icone: '🚃',
    description: 'Trouver son train et son quai',
    mots: [
      { id: 'p-eki-doko', kana: 'えきはどこですか', kanji: '駅はどこですか', romaji: 'eki wa doko desu ka', fr: 'Où est la gare ?' },
      { id: 'p-nanbansen', kana: 'なんばんせんですか', kanji: '何番線ですか', romaji: 'nanbansen desu ka', fr: 'C’est quel quai ?' },
      { id: 'p-tomarimasu', kana: 'このでんしゃはしんじゅくにとまりますか', kanji: 'この電車は新宿に止まりますか', romaji: 'kono densha wa Shinjuku ni tomarimasu ka', fr: 'Ce train s’arrête-t-il à Shinjuku ?', note: 'Remplace « Shinjuku » par ta gare.' },
      { id: 'p-chaji', kana: 'チャージしたいです', romaji: 'chāji shitai desu', fr: 'Je voudrais recharger (ma carte).' },
      { id: 'p-kippu', kana: 'きっぷをなくしました', kanji: '切符をなくしました', romaji: 'kippu o nakushimashita', fr: 'J’ai perdu mon billet.' },
    ],
  },
  {
    id: 'demarches',
    titre: 'Mairie et banque',
    icone: '🏛',
    description: 'S’inscrire, ouvrir un compte',
    mots: [
      { id: 'p-wakingu', kana: 'ワーキングホリデーです', romaji: 'wākingu horidē desu', fr: 'Je suis en visa vacances-travail.' },
      { id: 'p-tennyu', kana: 'てんにゅうとどけをだしたいです', kanji: '転入届を出したいです', romaji: 'tennyū todoke o dashitai desu', fr: 'Je voudrais déclarer mon arrivée (mon adresse).' },
      { id: 'p-juminhyo', kana: 'じゅうみんひょうをください', kanji: '住民票をください', romaji: 'jūminhyō o kudasai', fr: 'Un certificat de résidence, s’il vous plaît.' },
      { id: 'p-doko-kakeba', kana: 'どこにかけばいいですか', kanji: 'どこに書けばいいですか', romaji: 'doko ni kakeba ii desu ka', fr: 'Où dois-je écrire ?' },
      { id: 'p-koza', kana: 'こうざをひらきたいです', kanji: '口座を開きたいです', romaji: 'kōza o hirakitai desu', fr: 'Je voudrais ouvrir un compte.' },
    ],
  },
  {
    id: 'urgences',
    titre: 'Urgences',
    icone: '🚑',
    description: 'Demander de l’aide, se soigner',
    mots: [
      { id: 'p-tasukete', kana: 'たすけて', kanji: '助けて', romaji: 'tasukete', fr: 'À l’aide !' },
      { id: 'p-kyukyusha', kana: 'きゅうきゅうしゃをよんでください', kanji: '救急車を呼んでください', romaji: 'kyūkyūsha o yonde kudasai', fr: 'Appelez une ambulance !', note: 'Toi-même : compose le 119.' },
      { id: 'p-byoin', kana: 'びょういんにいきたいです', kanji: '病院に行きたいです', romaji: 'byōin ni ikitai desu', fr: 'Je voudrais aller à l’hôpital.' },
      { id: 'p-koko-itai', kana: 'ここがいたいです', kanji: 'ここが痛いです', romaji: 'koko ga itai desu', fr: 'J’ai mal ici.', note: 'En montrant l’endroit.' },
      { id: 'p-saifu', kana: 'さいふをなくしました', kanji: '財布をなくしました', romaji: 'saifu o nakushimashita', fr: 'J’ai perdu mon portefeuille.', note: 'Va au kōban (poste de police) : les objets perdus y sont souvent rapportés.' },
    ],
  },
]
