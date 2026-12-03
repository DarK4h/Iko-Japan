// ============================================================
//  DONNÉES DES KANA
// ============================================================
// Ce fichier ne contient que du contenu : tu peux le corriger ou le compléter
// sans toucher au reste du code.
//
// Chaque tableau reprend les lignes du tableau traditionnel japonais.
// Une case s'écrit ['kana', 'romaji'] ou ['kana', 'romaji', 'remarque', 'remarque en anglais'].
// « null » = case vide (par exemple entre や et ゆ).
//
// Romaji : système Hepburn (celui des gares et des panneaux au Japon).
// ============================================================

export type Case =
  | readonly [kana: string, romaji: string, remarque?: string, remarqueEn?: string]
  | null

export type Ligne = {
  nom: string // nom de la ligne, d'après son premier son : 'a', 'ka', 'sa'…
  cases: readonly Case[]
}

// ---------- HIRAGANA ----------

// 46 hiragana de base
export const HIRAGANA_BASE: Ligne[] = [
  { nom: 'a', cases: [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o']] },
  { nom: 'ka', cases: [['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko']] },
  { nom: 'sa', cases: [['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so']] },
  { nom: 'ta', cases: [['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to']] },
  { nom: 'na', cases: [['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no']] },
  {
    nom: 'ha',
    cases: [
      ['は', 'ha', 'Se prononce « wa » quand il sert de particule (こんにちは, konnichiwa).', 'Pronounced “wa” when used as a particle (こんにちは, konnichiwa).'],
      ['ひ', 'hi'],
      ['ふ', 'fu', 'Entre « fou » et « hou » : on souffle entre les lèvres, sans toucher les dents.', 'Between “f” and “h”: blow air between your lips, without touching your teeth.'],
      ['へ', 'he', 'Se prononce « e » quand il sert de particule (direction).', 'Pronounced “e” when used as a particle (direction).'],
      ['ほ', 'ho'],
    ],
  },
  { nom: 'ma', cases: [['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo']] },
  { nom: 'ya', cases: [['や', 'ya'], null, ['ゆ', 'yu'], null, ['よ', 'yo']] },
  {
    nom: 'ra',
    cases: [
      ['ら', 'ra', 'Le « r » japonais est roulé très légèrement, entre « r » et « l ».', 'The Japanese “r” is a light tap, between “r” and “l”.'],
      ['り', 'ri'],
      ['る', 'ru'],
      ['れ', 're'],
      ['ろ', 'ro'],
    ],
  },
  {
    nom: 'wa',
    cases: [
      ['わ', 'wa'],
      null,
      null,
      null,
      ['を', 'o', 'Se prononce « o ». Souvent écrit « wo ». Sert presque uniquement de particule.', 'Pronounced “o”. Often written “wo”. Used almost only as a particle.'],
    ],
  },
  { nom: 'n', cases: [['ん', 'n', 'Seul kana fait d’une consonne seule.', 'The only kana made of a consonant on its own.'], null, null, null, null] },
]

// 25 hiragana avec dakuten ゛ (son « sonore » : les cordes vocales vibrent) ou handakuten ゜ (ligne pa)
export const HIRAGANA_DAKUTEN: Ligne[] = [
  { nom: 'ga', cases: [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go']] },
  { nom: 'za', cases: [['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo']] },
  {
    nom: 'da',
    cases: [
      ['だ', 'da'],
      ['ぢ', 'ji', 'Rare : se prononce comme じ, qu’on utilise presque toujours.', 'Rare: pronounced like じ, which is used almost always.'],
      ['づ', 'zu', 'Rare : se prononce comme ず, qu’on utilise presque toujours.', 'Rare: pronounced like ず, which is used almost always.'],
      ['で', 'de'],
      ['ど', 'do'],
    ],
  },
  { nom: 'ba', cases: [['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo']] },
  { nom: 'pa', cases: [['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']] },
]

// 33 combinaisons (yōon) : un kana en « i » + petit ゃ, ゅ ou ょ
export const HIRAGANA_YOON: Ligne[] = [
  { nom: 'kya', cases: [['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo']] },
  { nom: 'sha', cases: [['しゃ', 'sha'], ['しゅ', 'shu'], ['しょ', 'sho']] },
  { nom: 'cha', cases: [['ちゃ', 'cha'], ['ちゅ', 'chu'], ['ちょ', 'cho']] },
  { nom: 'nya', cases: [['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo']] },
  { nom: 'hya', cases: [['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo']] },
  { nom: 'mya', cases: [['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo']] },
  { nom: 'rya', cases: [['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo']] },
  { nom: 'gya', cases: [['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo']] },
  { nom: 'ja', cases: [['じゃ', 'ja'], ['じゅ', 'ju'], ['じょ', 'jo']] },
  { nom: 'bya', cases: [['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo']] },
  { nom: 'pya', cases: [['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']] },
]

// ---------- KATAKANA ----------

// 46 katakana de base
export const KATAKANA_BASE: Ligne[] = [
  { nom: 'a', cases: [['ア', 'a'], ['イ', 'i'], ['ウ', 'u'], ['エ', 'e'], ['オ', 'o']] },
  { nom: 'ka', cases: [['カ', 'ka'], ['キ', 'ki'], ['ク', 'ku'], ['ケ', 'ke'], ['コ', 'ko']] },
  {
    nom: 'sa',
    cases: [
      ['サ', 'sa'],
      ['シ', 'shi', 'Ne pas confondre avec ツ (tsu) : les petits traits de シ sont plutôt à plat, sur la gauche.', 'Don’t mix it up with ツ (tsu): the small strokes of シ are rather flat, on the left.'],
      ['ス', 'su'],
      ['セ', 'se'],
      ['ソ', 'so', 'Ne pas confondre avec ン (n) : le trait long de ソ part du haut vers le bas.', 'Don’t mix it up with ン (n): the long stroke of ソ goes from top to bottom.'],
    ],
  },
  {
    nom: 'ta',
    cases: [
      ['タ', 'ta'],
      ['チ', 'chi'],
      ['ツ', 'tsu', 'Ne pas confondre avec シ (shi) : les petits traits de ツ sont plutôt verticaux, en haut.', 'Don’t mix it up with シ (shi): the small strokes of ツ are rather vertical, at the top.'],
      ['テ', 'te'],
      ['ト', 'to'],
    ],
  },
  { nom: 'na', cases: [['ナ', 'na'], ['ニ', 'ni'], ['ヌ', 'nu'], ['ネ', 'ne'], ['ノ', 'no']] },
  { nom: 'ha', cases: [['ハ', 'ha'], ['ヒ', 'hi'], ['フ', 'fu'], ['ヘ', 'he'], ['ホ', 'ho']] },
  { nom: 'ma', cases: [['マ', 'ma'], ['ミ', 'mi'], ['ム', 'mu'], ['メ', 'me'], ['モ', 'mo']] },
  { nom: 'ya', cases: [['ヤ', 'ya'], null, ['ユ', 'yu'], null, ['ヨ', 'yo']] },
  { nom: 'ra', cases: [['ラ', 'ra'], ['リ', 'ri'], ['ル', 'ru'], ['レ', 're'], ['ロ', 'ro']] },
  {
    nom: 'wa',
    cases: [['ワ', 'wa'], null, null, null, ['ヲ', 'o', 'Très rare en katakana.', 'Very rare in katakana.']],
  },
  {
    nom: 'n',
    cases: [
      ['ン', 'n', 'Ne pas confondre avec ソ (so) : le trait long de ン part du bas vers le haut.', 'Don’t mix it up with ソ (so): the long stroke of ン goes from bottom to top.'],
      null,
      null,
      null,
      null,
    ],
  },
]

// 25 katakana avec dakuten ゛ ou handakuten ゜
export const KATAKANA_DAKUTEN: Ligne[] = [
  { nom: 'ga', cases: [['ガ', 'ga'], ['ギ', 'gi'], ['グ', 'gu'], ['ゲ', 'ge'], ['ゴ', 'go']] },
  { nom: 'za', cases: [['ザ', 'za'], ['ジ', 'ji'], ['ズ', 'zu'], ['ゼ', 'ze'], ['ゾ', 'zo']] },
  {
    nom: 'da',
    cases: [
      ['ダ', 'da'],
      ['ヂ', 'ji', 'Rare : se prononce comme ジ, qu’on utilise presque toujours.', 'Rare: pronounced like ジ, which is used almost always.'],
      ['ヅ', 'zu', 'Rare : se prononce comme ズ, qu’on utilise presque toujours.', 'Rare: pronounced like ズ, which is used almost always.'],
      ['デ', 'de'],
      ['ド', 'do'],
    ],
  },
  { nom: 'ba', cases: [['バ', 'ba'], ['ビ', 'bi'], ['ブ', 'bu'], ['ベ', 'be'], ['ボ', 'bo']] },
  { nom: 'pa', cases: [['パ', 'pa'], ['ピ', 'pi'], ['プ', 'pu'], ['ペ', 'pe'], ['ポ', 'po']] },
]

// 33 combinaisons (yōon) en katakana
export const KATAKANA_YOON: Ligne[] = [
  { nom: 'kya', cases: [['キャ', 'kya'], ['キュ', 'kyu'], ['キョ', 'kyo']] },
  { nom: 'sha', cases: [['シャ', 'sha'], ['シュ', 'shu'], ['ショ', 'sho']] },
  { nom: 'cha', cases: [['チャ', 'cha'], ['チュ', 'chu'], ['チョ', 'cho']] },
  { nom: 'nya', cases: [['ニャ', 'nya'], ['ニュ', 'nyu'], ['ニョ', 'nyo']] },
  { nom: 'hya', cases: [['ヒャ', 'hya'], ['ヒュ', 'hyu'], ['ヒョ', 'hyo']] },
  { nom: 'mya', cases: [['ミャ', 'mya'], ['ミュ', 'myu'], ['ミョ', 'myo']] },
  { nom: 'rya', cases: [['リャ', 'rya'], ['リュ', 'ryu'], ['リョ', 'ryo']] },
  { nom: 'gya', cases: [['ギャ', 'gya'], ['ギュ', 'gyu'], ['ギョ', 'gyo']] },
  { nom: 'ja', cases: [['ジャ', 'ja'], ['ジュ', 'ju'], ['ジョ', 'jo']] },
  { nom: 'bya', cases: [['ビャ', 'bya'], ['ビュ', 'byu'], ['ビョ', 'byo']] },
  { nom: 'pya', cases: [['ピャ', 'pya'], ['ピュ', 'pyu'], ['ピョ', 'pyo']] },
]
