// Module « Carte interactive » : les grandes villes du Japon, les grandes étapes touristiques
// (Nara, Hiroshima, Hakone, Nikkō, Kanazawa) et quelques quartiers connus,
// pour regarder la carte d'un quartier sans y être (avant le départ, ou pour choisir où se loger).
// Chaque ville et chaque quartier a son nom japonais (vérifié par « npm run verifier-vocabulaire »)
// et un point sur la carte : la gare principale du quartier, ou son lieu le plus connu.
// Coordonnées relevées sur OpenStreetMap, vérifiées le 4 décembre 2026.
// Pas de prix ni d'avis sur les quartiers : seulement la carte et les lieux d'OpenStreetMap.

import type { CategorieProche } from './proximite'
import type { Mot } from './vocabulaire'

export const CARTE_VERIFIE_LE = '4 décembre 2026'
export const CARTE_VERIFIE_LE_EN = '4 December 2026'

export type Quartier = {
  id: string
  nom: string // nom en lettres latines, tel qu'on le voit sur les panneaux
  lat: number
  lon: number
  mot: Mot // le nom japonais (kana, kanji, romaji Hepburn)
}

export type Ville = {
  id: string
  nom: string
  mot: Mot
  quartiers: Quartier[]
}

// Raccourci : un lieu (ville ou quartier) et son nom japonais
function lieu(id: string, kana: string, kanji: string | undefined, romaji: string, fr: string) {
  return { id: 'carte-' + id, kana, ...(kanji ? { kanji } : {}), romaji, fr, en: fr }
}

export const VILLES: Ville[] = [
  {
    id: 'tokyo',
    nom: 'Tokyo',
    mot: lieu('tokyo', 'とうきょう', '東京', 'tōkyō', 'Tokyo'),
    quartiers: [
      {
        id: 'shinjuku',
        nom: 'Shinjuku',
        lat: 35.6896,
        lon: 139.7006,
        mot: lieu('shinjuku', 'しんじゅく', '新宿', 'shinjuku', 'Shinjuku'),
      },
      {
        id: 'shibuya',
        nom: 'Shibuya',
        lat: 35.658,
        lon: 139.7016,
        mot: lieu('shibuya', 'しぶや', '渋谷', 'shibuya', 'Shibuya'),
      },
      {
        id: 'ikebukuro',
        nom: 'Ikebukuro',
        lat: 35.7295,
        lon: 139.7109,
        mot: lieu('ikebukuro', 'いけぶくろ', '池袋', 'ikebukuro', 'Ikebukuro'),
      },
      {
        id: 'asakusa',
        nom: 'Asakusa',
        lat: 35.712,
        lon: 139.796,
        mot: lieu('asakusa', 'あさくさ', '浅草', 'asakusa', 'Asakusa'),
      },
      {
        id: 'ueno',
        nom: 'Ueno',
        lat: 35.7138,
        lon: 139.777,
        mot: lieu('ueno', 'うえの', '上野', 'ueno', 'Ueno'),
      },
      {
        id: 'akihabara',
        nom: 'Akihabara',
        lat: 35.6984,
        lon: 139.7731,
        mot: lieu('akihabara', 'あきはばら', '秋葉原', 'akihabara', 'Akihabara'),
      },
      {
        id: 'nakano',
        nom: 'Nakano',
        lat: 35.7058,
        lon: 139.6657,
        mot: lieu('nakano', 'なかの', '中野', 'nakano', 'Nakano'),
      },
      {
        id: 'koenji',
        nom: 'Kōenji',
        lat: 35.7054,
        lon: 139.6496,
        mot: lieu('koenji', 'こうえんじ', '高円寺', 'kōenji', 'Kōenji'),
      },
      {
        id: 'kichijoji',
        nom: 'Kichijōji',
        lat: 35.7032,
        lon: 139.5797,
        mot: lieu('kichijoji', 'きちじょうじ', '吉祥寺', 'kichijōji', 'Kichijōji'),
      },
    ],
  },
  {
    id: 'osaka',
    nom: 'Osaka',
    mot: lieu('osaka', 'おおさか', '大阪', 'ōsaka', 'Osaka'),
    quartiers: [
      {
        id: 'umeda',
        nom: 'Umeda',
        lat: 34.7025,
        lon: 135.4959,
        mot: lieu('umeda', 'うめだ', '梅田', 'umeda', 'Umeda'),
      },
      {
        id: 'namba',
        nom: 'Namba',
        lat: 34.6663,
        lon: 135.5003,
        mot: lieu('namba', 'なんば', '難波', 'nanba', 'Namba'),
      },
      {
        id: 'tennoji',
        nom: 'Tennōji',
        lat: 34.6466,
        lon: 135.5133,
        mot: lieu('tennoji', 'てんのうじ', '天王寺', 'tennōji', 'Tennōji'),
      },
    ],
  },
  {
    id: 'kyoto',
    nom: 'Kyoto',
    mot: lieu('kyoto', 'きょうと', '京都', 'kyōto', 'Kyoto'),
    quartiers: [
      {
        id: 'kyoto-eki',
        nom: 'Gare de Kyoto',
        lat: 34.9858,
        lon: 135.7588,
        mot: lieu('kyoto-eki', 'きょうとえき', '京都駅', 'kyōto eki', 'Gare de Kyoto'),
      },
      {
        id: 'gion',
        nom: 'Gion',
        lat: 35.0036,
        lon: 135.775,
        mot: lieu('gion', 'ぎおん', '祇園', 'gion', 'Gion'),
      },
      {
        id: 'arashiyama',
        nom: 'Arashiyama',
        lat: 35.0128,
        lon: 135.6777,
        mot: lieu('arashiyama', 'あらしやま', '嵐山', 'arashiyama', 'Arashiyama'),
      },
    ],
  },
  {
    id: 'fukuoka',
    nom: 'Fukuoka',
    mot: lieu('fukuoka', 'ふくおか', '福岡', 'fukuoka', 'Fukuoka'),
    quartiers: [
      {
        id: 'hakata',
        nom: 'Hakata',
        lat: 33.5902,
        lon: 130.4207,
        mot: lieu('hakata', 'はかた', '博多', 'hakata', 'Hakata'),
      },
      {
        id: 'tenjin',
        nom: 'Tenjin',
        lat: 33.5913,
        lon: 130.3989,
        mot: lieu('tenjin', 'てんじん', '天神', 'tenjin', 'Tenjin'),
      },
    ],
  },
  {
    id: 'sapporo',
    nom: 'Sapporo',
    mot: lieu('sapporo', 'さっぽろ', '札幌', 'sapporo', 'Sapporo'),
    quartiers: [
      {
        id: 'sapporo-eki',
        nom: 'Gare de Sapporo',
        lat: 43.0686,
        lon: 141.3507,
        mot: lieu('sapporo-eki', 'さっぽろえき', '札幌駅', 'sapporo eki', 'Gare de Sapporo'),
      },
      {
        id: 'susukino',
        nom: 'Susukino',
        lat: 43.0553,
        lon: 141.3531,
        // Le nom officiel s'écrit en hiragana
        mot: lieu('susukino', 'すすきの', undefined, 'susukino', 'Susukino'),
      },
    ],
  },
  {
    id: 'nagoya',
    nom: 'Nagoya',
    mot: lieu('nagoya', 'なごや', '名古屋', 'nagoya', 'Nagoya'),
    quartiers: [
      {
        id: 'nagoya-eki',
        nom: 'Gare de Nagoya',
        lat: 35.1709,
        lon: 136.8815,
        mot: lieu('nagoya-eki', 'なごやえき', '名古屋駅', 'nagoya eki', 'Gare de Nagoya'),
      },
      {
        id: 'sakae',
        nom: 'Sakae',
        lat: 35.1696,
        lon: 136.9084,
        mot: lieu('sakae', 'さかえ', '栄', 'sakae', 'Sakae'),
      },
    ],
  },
  {
    id: 'yokohama',
    nom: 'Yokohama',
    mot: lieu('yokohama', 'よこはま', '横浜', 'yokohama', 'Yokohama'),
    quartiers: [
      {
        id: 'yokohama-eki',
        nom: 'Gare de Yokohama',
        lat: 35.4658,
        lon: 139.6224,
        mot: lieu('yokohama-eki', 'よこはまえき', '横浜駅', 'yokohama eki', 'Gare de Yokohama'),
      },
      {
        id: 'minato-mirai',
        nom: 'Minato Mirai',
        lat: 35.4575,
        lon: 139.6325,
        // Le nom du quartier s'écrit en hiragana
        mot: lieu('minato-mirai', 'みなとみらい', undefined, 'minato mirai', 'Minato Mirai'),
      },
      {
        id: 'chinatown',
        nom: 'Chinatown',
        lat: 35.4427,
        lon: 139.6455,
        mot: lieu('chukagai', 'ちゅうかがい', '中華街', 'chūkagai', 'Chinatown'),
      },
    ],
  },
  {
    id: 'nara',
    nom: 'Nara',
    mot: lieu('nara', 'なら', '奈良', 'nara', 'Nara'),
    quartiers: [
      {
        id: 'nara-koen',
        nom: 'Parc de Nara',
        lat: 34.6851,
        lon: 135.843,
        mot: lieu('nara-koen', 'ならこうえん', '奈良公園', 'nara kōen', 'Parc de Nara'),
      },
    ],
  },
  {
    id: 'hiroshima',
    nom: 'Hiroshima',
    mot: lieu('hiroshima', 'ひろしま', '広島', 'hiroshima', 'Hiroshima'),
    quartiers: [
      {
        id: 'parc-paix',
        nom: 'Parc du Mémorial de la Paix',
        lat: 34.3955,
        lon: 132.4536,
        mot: lieu(
          'heiwa-kinen-koen',
          'へいわきねんこうえん',
          '平和記念公園',
          'heiwa kinen kōen',
          'Parc du Mémorial de la Paix',
        ),
      },
      {
        id: 'miyajima',
        nom: 'Miyajima',
        lat: 34.296,
        lon: 132.3198,
        mot: lieu('miyajima', 'みやじま', '宮島', 'miyajima', 'Miyajima'),
      },
    ],
  },
  {
    id: 'hakone',
    nom: 'Hakone',
    mot: lieu('hakone', 'はこね', '箱根', 'hakone', 'Hakone'),
    quartiers: [
      {
        id: 'hakone-yumoto',
        nom: 'Hakone-Yumoto',
        lat: 35.2326,
        lon: 139.1069,
        mot: lieu('hakone-yumoto', 'はこねゆもと', '箱根湯本', 'hakone yumoto', 'Hakone-Yumoto'),
      },
    ],
  },
  {
    id: 'nikko',
    nom: 'Nikkō',
    mot: lieu('nikko', 'にっこう', '日光', 'nikkō', 'Nikkō'),
    quartiers: [
      {
        id: 'toshogu',
        nom: 'Tōshō-gū',
        lat: 36.758,
        lon: 139.5988,
        mot: lieu('toshogu', 'とうしょうぐう', '東照宮', 'tōshōgū', 'Tōshō-gū'),
      },
    ],
  },
  {
    id: 'kanazawa',
    nom: 'Kanazawa',
    mot: lieu('kanazawa', 'かなざわ', '金沢', 'kanazawa', 'Kanazawa'),
    quartiers: [
      {
        id: 'kanazawa-eki',
        nom: 'Gare de Kanazawa',
        lat: 36.578,
        lon: 136.648,
        mot: lieu('kanazawa-eki', 'かなざわえき', '金沢駅', 'kanazawa eki', 'Gare de Kanazawa'),
      },
      {
        id: 'kenrokuen',
        nom: 'Kenroku-en',
        lat: 36.5621,
        lon: 136.6627,
        mot: lieu('kenrokuen', 'けんろくえん', '兼六園', 'kenrokuen', 'Kenroku-en'),
      },
    ],
  },
]

// Noms anglais des quartiers qui changent (les autres restent identiques)
export const QUARTIERS_NOMS_ANGLAIS: Record<string, string> = {
  'kyoto-eki': 'Kyoto Station',
  'sapporo-eki': 'Sapporo Station',
  'nagoya-eki': 'Nagoya Station',
  'yokohama-eki': 'Yokohama Station',
  'nara-koen': 'Nara Park',
  'parc-paix': 'Peace Memorial Park',
  'kanazawa-eki': 'Kanazawa Station',
}

// La catégorie en plus de celles d'« À proximité » : où dormir (auberges, guesthouses, hôtels).
// Sans prix : ils changent tout le temps, chacun regarde sur les sites de réservation.
// Les share houses ne sont presque jamais sur les cartes : bouton vers le module Logement.
export const CATEGORIE_SE_LOGER: CategorieProche = {
  id: 'se-loger',
  nom: 'Se loger',
  unLieu: 'Hébergement',
  emoji: '🛏️',
  filtres: ['nwr["tourism"~"^(hostel|guest_house|hotel|apartment)$"]'],
  rayon: 1000,
  mot: {
    id: 'carte-yado',
    kana: 'やど',
    kanji: '宿',
    romaji: 'yado',
    fr: 'Hébergement, auberge',
    en: 'Accommodation, inn',
  },
}

export const CATEGORIE_SE_LOGER_EN = { nom: 'Places to stay', unLieu: 'Accommodation' }

// Le mot pour chercher les share houses dans Google Maps
export const MOT_SHARE_HOUSE: Mot = {
  id: 'carte-shea-hausu',
  kana: 'シェアハウス',
  romaji: 'shea hausu',
  fr: 'Share house (colocation)',
  en: 'Share house',
}

// Tous les mots japonais du module, pour « npm run verifier-vocabulaire »
export const MOTS_CARTE: Mot[] = [
  ...VILLES.flatMap((v) => [v.mot, ...v.quartiers.map((q) => q.mot)]),
  CATEGORIE_SE_LOGER.mot,
  MOT_SHARE_HOUSE,
]
