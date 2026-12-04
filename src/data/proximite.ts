// Module « À proximité » : les catégories de lieux à chercher autour de soi.
// Les lieux viennent d'OpenStreetMap (la carte libre faite par ses utilisateurs), lus avec
// l'API Overpass : gratuit, sans clé. Pas Tabelog : ses conditions d'utilisation interdisent
// de copier ou republier son contenu (on ouvre seulement son site).
//
// Chaque catégorie : ses filtres OpenStreetMap, le rayon de recherche, et le mot japonais
// à chercher dans Google Maps (vérifié par « npm run verifier-vocabulaire »).
// Sources des étiquettes : wiki OpenStreetMap (amenity=*, shop=*, railway=station),
// vérifié le 4 décembre 2026.

import type { Mot } from './vocabulaire'

export const PROXIMITE_VERIFIE_LE = '4 décembre 2026'

export type CategorieProche = {
  id: string
  nom: string // au pluriel, pour le bouton
  unLieu: string // nom d'un lieu sans nom sur la carte (« Toilettes »)
  emoji: string
  filtres: string[] // filtres Overpass (constantes : jamais de texte venant de l'utilisateur)
  rayon: number // en mètres
  mot: Mot // le mot japonais, pour chercher dans Google Maps (et l'apprendre au passage)
}

export const CATEGORIES_PROCHES: CategorieProche[] = [
  {
    id: 'konbini',
    nom: 'Konbini',
    unLieu: 'Konbini',
    emoji: '🏪',
    filtres: ['nwr["shop"="convenience"]'],
    rayon: 800,
    mot: {
      id: 'proche-konbini',
      kana: 'コンビニ',
      romaji: 'konbini',
      fr: 'Supérette',
      en: 'Convenience store',
    },
  },
  {
    id: 'toilettes',
    nom: 'Toilettes',
    unLieu: 'Toilettes',
    emoji: '🚻',
    filtres: ['nwr["amenity"="toilets"]'],
    rayon: 800,
    mot: { id: 'proche-toire', kana: 'トイレ', romaji: 'toire', fr: 'Toilettes', en: 'Toilets' },
  },
  {
    id: 'casiers',
    nom: 'Casiers',
    unLieu: 'Casiers à bagages',
    emoji: '🧳',
    filtres: ['nwr["amenity"="locker"]'],
    rayon: 1500,
    mot: {
      id: 'proche-koin-rokka',
      kana: 'コインロッカー',
      romaji: 'koin rokkā',
      fr: 'Casier à pièces (consigne)',
      en: 'Coin locker',
    },
  },
  {
    id: 'restaurants',
    nom: 'Restaurants',
    unLieu: 'Restaurant',
    emoji: '🍜',
    filtres: ['nwr["amenity"~"^(restaurant|fast_food|food_court)$"]'],
    rayon: 500,
    mot: {
      id: 'proche-resutoran',
      kana: 'レストラン',
      romaji: 'resutoran',
      fr: 'Restaurant',
      en: 'Restaurant',
    },
  },
  {
    id: 'cafes',
    nom: 'Cafés',
    unLieu: 'Café',
    emoji: '☕',
    filtres: ['nwr["amenity"="cafe"]'],
    rayon: 600,
    mot: { id: 'proche-kafe', kana: 'カフェ', romaji: 'kafe', fr: 'Café', en: 'Café' },
  },
  {
    id: 'a-visiter',
    nom: 'À visiter',
    unLieu: 'Lieu à visiter',
    emoji: '⛩️',
    // Sites touristiques, musées, points de vue, châteaux, et temples ou sanctuaires qui ont un nom
    filtres: [
      'nwr["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|aquarium|theme_park)$"]["name"]',
      'nwr["historic"~"^(castle|monument)$"]["name"]',
      'nwr["amenity"="place_of_worship"]["religion"~"^(buddhist|shinto)$"]["name"]',
    ],
    rayon: 1000,
    mot: {
      id: 'proche-kankochi',
      kana: 'かんこうち',
      kanji: '観光地',
      romaji: 'kankōchi',
      fr: 'Site touristique',
      en: 'Tourist spot',
    },
  },
  {
    id: 'supermarches',
    nom: 'Supermarchés',
    unLieu: 'Supermarché',
    emoji: '🛒',
    filtres: ['nwr["shop"="supermarket"]'],
    rayon: 1200,
    mot: {
      id: 'proche-supa',
      kana: 'スーパー',
      romaji: 'sūpā',
      fr: 'Supermarché',
      en: 'Supermarket',
    },
  },
  {
    id: 'cent-yens',
    nom: 'Magasins à 100 yens',
    unLieu: 'Magasin à 100 yens',
    emoji: '💯',
    filtres: ['nwr["shop"="variety_store"]'],
    rayon: 1500,
    mot: {
      id: 'proche-hyakuen-shoppu',
      kana: 'ひゃくえんショップ',
      kanji: '100円ショップ',
      romaji: 'hyakuen shoppu',
      fr: 'Magasin à 100 yens',
      en: '100-yen shop',
    },
  },
  {
    id: 'laveries',
    nom: 'Laveries',
    unLieu: 'Laverie',
    emoji: '🧺',
    filtres: ['nwr["shop"="laundry"]', 'nwr["amenity"="laundry"]'],
    rayon: 1500,
    mot: {
      id: 'proche-koin-randori',
      kana: 'コインランドリー',
      romaji: 'koin randorī',
      fr: 'Laverie automatique',
      en: 'Coin laundry',
    },
  },
  {
    id: 'distributeurs',
    nom: 'Distributeurs',
    unLieu: 'Distributeur de billets',
    emoji: '🏧',
    filtres: ['nwr["amenity"="atm"]', 'nwr["atm"="yes"]'],
    rayon: 1000,
    mot: {
      id: 'proche-atm',
      kana: 'エーティーエム',
      romaji: 'ētīemu',
      fr: 'Distributeur (ATM)',
      en: 'Cash machine (ATM)',
      note: 'On écrit simplement « ATM ».',
      noteEn: 'Usually just written “ATM”.',
    },
  },
  {
    id: 'pharmacies',
    nom: 'Pharmacies',
    unLieu: 'Pharmacie',
    emoji: '💊',
    filtres: ['nwr["amenity"="pharmacy"]', 'nwr["shop"="chemist"]'],
    rayon: 1000,
    mot: {
      id: 'proche-doraggu-sutoa',
      kana: 'ドラッグストア',
      romaji: 'doraggu sutoa',
      fr: 'Pharmacie, droguerie',
      en: 'Drugstore',
    },
  },
  {
    id: 'gares',
    nom: 'Gares',
    unLieu: 'Gare',
    emoji: '🚉',
    filtres: ['nwr["railway"="station"]'],
    rayon: 1500,
    mot: { id: 'proche-eki', kana: 'えき', kanji: '駅', romaji: 'eki', fr: 'Gare', en: 'Station' },
  },
  {
    id: 'koban',
    nom: 'Kōban (police)',
    unLieu: 'Kōban',
    emoji: '👮',
    filtres: ['nwr["amenity"="police"]'],
    rayon: 1500,
    mot: {
      id: 'proche-koban',
      kana: 'こうばん',
      kanji: '交番',
      romaji: 'kōban',
      fr: 'Poste de police de quartier',
      en: 'Police box',
    },
  },
]

// =====================================================================
// Version anglaise (même ordre que le français, voir « npm run verifier-traductions »)
// =====================================================================

export const PROXIMITE_VERIFIE_LE_EN = '4 December 2026'

export const CATEGORIES_PROCHES_EN: { nom: string; unLieu: string }[] = [
  { nom: 'Konbini', unLieu: 'Konbini' },
  { nom: 'Toilets', unLieu: 'Toilets' },
  { nom: 'Lockers', unLieu: 'Luggage lockers' },
  { nom: 'Restaurants', unLieu: 'Restaurant' },
  { nom: 'Cafés', unLieu: 'Café' },
  { nom: 'Things to see', unLieu: 'Place to visit' },
  { nom: 'Supermarkets', unLieu: 'Supermarket' },
  { nom: '100-yen shops', unLieu: '100-yen shop' },
  { nom: 'Laundries', unLieu: 'Laundry' },
  { nom: 'Cash machines', unLieu: 'Cash machine' },
  { nom: 'Pharmacies', unLieu: 'Pharmacy' },
  { nom: 'Stations', unLieu: 'Station' },
  { nom: 'Kōban (police)', unLieu: 'Kōban' },
]
