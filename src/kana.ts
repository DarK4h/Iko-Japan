// Transforme les tableaux de src/data/kana.ts en une liste simple,
// rangée dans l'ordre où on va apprendre les kana.

import {
  HIRAGANA_BASE,
  HIRAGANA_DAKUTEN,
  HIRAGANA_YOON,
  KATAKANA_BASE,
  KATAKANA_DAKUTEN,
  KATAKANA_YOON,
  type Ligne,
} from './data/kana'

export type Alphabet = 'hiragana' | 'katakana'
export type Groupe = 'base' | 'dakuten' | 'yoon'

export type Kana = {
  id: string // le caractère lui-même (unique) : 'あ', 'きゃ', 'ア'…
  kana: string
  romaji: string
  remarque?: string
  remarqueEn?: string // la remarque en anglais
  alphabet: Alphabet
  groupe: Groupe
  ligne: string // 'a', 'ka', 'kya'…
}

export type Paquet = {
  alphabet: Alphabet
  groupe: Groupe
  titre: string
  titreEn: string // le titre en anglais (appli en anglais)
  lignes: Ligne[]
}

// Les paquets de kana, DANS L'ORDRE D'APPRENTISSAGE.
// Pour changer l'ordre, il suffit de déplacer une ligne ici.
export const PAQUETS: Paquet[] = [
  { alphabet: 'hiragana', groupe: 'base', titre: 'Hiragana de base', titreEn: 'Basic hiragana', lignes: HIRAGANA_BASE },
  { alphabet: 'katakana', groupe: 'base', titre: 'Katakana de base', titreEn: 'Basic katakana', lignes: KATAKANA_BASE },
  { alphabet: 'hiragana', groupe: 'dakuten', titre: 'Hiragana avec ゛ et ゜', titreEn: 'Hiragana with ゛ and ゜', lignes: HIRAGANA_DAKUTEN },
  { alphabet: 'katakana', groupe: 'dakuten', titre: 'Katakana avec ゛ et ゜', titreEn: 'Katakana with ゛ and ゜', lignes: KATAKANA_DAKUTEN },
  { alphabet: 'hiragana', groupe: 'yoon', titre: 'Hiragana combinés', titreEn: 'Combined hiragana', lignes: HIRAGANA_YOON },
  { alphabet: 'katakana', groupe: 'yoon', titre: 'Katakana combinés', titreEn: 'Combined katakana', lignes: KATAKANA_YOON },
]

// Tous les kana, à plat, dans l'ordre d'apprentissage (ligne par ligne,
// de gauche à droite, en sautant les cases vides).
export const ORDRE_APPRENTISSAGE: Kana[] = PAQUETS.flatMap((paquet) =>
  paquet.lignes.flatMap((ligne) =>
    ligne.cases
      .filter((c) => c !== null)
      .map(([kana, romaji, remarque, remarqueEn]) => ({
        id: kana,
        kana,
        romaji,
        remarque,
        remarqueEn,
        alphabet: paquet.alphabet,
        groupe: paquet.groupe,
        ligne: ligne.nom,
      })),
  ),
)

// Pour retrouver un kana à partir de son id : KANA_PAR_ID.get('あ')
export const KANA_PAR_ID = new Map(ORDRE_APPRENTISSAGE.map((k) => [k.id, k]))
