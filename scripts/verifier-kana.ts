// Vérifie automatiquement src/data/kana.ts (nombres, alphabets, romaji Hepburn, ゛゜, combinaisons).
// Utilisation : npm run verifier-kana  (à lancer après chaque modification des kana)

import * as D from '../src/data/kana.ts'

let erreurs = 0
const err = (m: string) => { erreurs++; console.log('ERREUR:', m) }
type L = { nom: string; cases: readonly (readonly [string, string, string?] | null)[] }
const cases = (ls: L[]) => ls.flatMap((l) => l.cases.filter((c) => c !== null)) as [string, string][]

// 1. Nombres
const attendus: [string, L[], number][] = [
  ['HIRAGANA_BASE', D.HIRAGANA_BASE, 46], ['KATAKANA_BASE', D.KATAKANA_BASE, 46],
  ['HIRAGANA_DAKUTEN', D.HIRAGANA_DAKUTEN, 25], ['KATAKANA_DAKUTEN', D.KATAKANA_DAKUTEN, 25],
  ['HIRAGANA_YOON', D.HIRAGANA_YOON, 33], ['KATAKANA_YOON', D.KATAKANA_YOON, 33],
]
for (const [n, ls, nb] of attendus) if (cases(ls).length !== nb) err(`${n}: ${cases(ls).length} au lieu de ${nb}`)

// 2. Hiragana uniquement dans les tableaux hiragana, katakana dans katakana
const estHira = (s: string) => [...s].every((c) => c >= '\u3041' && c <= '\u3096')
const estKata = (s: string) => [...s].every((c) => c >= '\u30A1' && c <= '\u30F6')
for (const [n, ls] of attendus) for (const [k] of cases(ls))
  if (n.startsWith('HIRA') ? !estHira(k) : !estKata(k)) err(`${n}: ${k} n'est pas du bon alphabet`)

// 3. Katakana = hiragana décalé de 0x60, même romaji, mêmes cases vides
const versKata = (s: string) => [...s].map((c) => String.fromCodePoint(c.codePointAt(0)! + 0x60)).join('')
for (const [h, k] of [[D.HIRAGANA_BASE, D.KATAKANA_BASE], [D.HIRAGANA_DAKUTEN, D.KATAKANA_DAKUTEN], [D.HIRAGANA_YOON, D.KATAKANA_YOON]] as [L[], L[]][]) {
  h.forEach((lh, i) => {
    const lk = k[i]
    if (lh.nom !== lk.nom) err(`ligne ${lh.nom} != ${lk.nom}`)
    lh.cases.forEach((ch, j) => {
      const ck = lk.cases[j]
      if ((ch === null) !== (ck === null)) return err(`case vide différente ligne ${lh.nom} col ${j}`)
      if (ch && ck && (versKata(ch[0]) !== ck[0] || ch[1] !== ck[1])) err(`${ch[0]}/${ch[1]} ne correspond pas à ${ck[0]}/${ck[1]}`)
    })
  })
}

// 4. Hepburn de base : romaji attendu calculé à partir de la position dans le tableau
const consonnes: Record<string, string> = { a: '', ka: 'k', sa: 's', ta: 't', na: 'n', ha: 'h', ma: 'm', ya: 'y', ra: 'r', wa: 'w' }
const voyelles = ['a', 'i', 'u', 'e', 'o']
const exceptions: Record<string, string> = { si: 'shi', ti: 'chi', tu: 'tsu', hu: 'fu', wo: 'o' }
for (const l of D.HIRAGANA_BASE) {
  if (l.nom === 'n') { if (l.cases[0]?.[1] !== 'n') err('ん doit être n'); continue }
  l.cases.forEach((c, j) => {
    if (!c) return
    const brut = consonnes[l.nom] + voyelles[j]
    const att = exceptions[brut] ?? brut
    if (c[1] !== att) err(`${c[0]}: ${c[1]} au lieu de ${att}`)
  })
}
// Ordre des kana de base = ordre Unicode du gojūon
const gojuon = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'
if (cases(D.HIRAGANA_BASE).map((c) => c[0]).join('') !== gojuon) err('ordre des hiragana de base incorrect')

// 5. Dakuten : caractère = base +1 (゛) ou +2 (゜) en Unicode, romaji transformé
const sourde: Record<string, string> = { k: 'g', s: 'z', t: 'd', h: 'b' }
const baseParNom = Object.fromEntries(D.HIRAGANA_BASE.map((l) => [l.nom, l]))
for (const l of D.HIRAGANA_DAKUTEN) {
  const src = baseParNom[{ ga: 'ka', za: 'sa', da: 'ta', ba: 'ha', pa: 'ha' }[l.nom]!]
  const decal = l.nom === 'pa' ? 2 : 1
  l.cases.forEach((c, j) => {
    const b = src.cases[j]!
    if (c![0].codePointAt(0) !== b[0].codePointAt(0)! + decal) err(`${c![0]} n'est pas ${b[0]} + ゛/゜`)
    const brut = (l.nom === 'pa' ? 'p' : sourde[l.nom[0] === 'g' ? 'k' : l.nom[0] === 'z' ? 's' : l.nom[0] === 'd' ? 't' : 'h']) + voyelles[j]
    const exc: Record<string, string> = { zi: 'ji', di: 'ji', du: 'zu' }
    const att = exc[brut] ?? brut
    if (c![1] !== att) err(`${c![0]}: ${c![1]} au lieu de ${att}`)
  })
}

// 6. Yōon : kana en « i » + petit ゃゅょ, romaji calculé
const tousHira = new Map([...cases(D.HIRAGANA_BASE), ...cases(D.HIRAGANA_DAKUTEN)])
const petits = ['ゃ', 'ゅ', 'ょ']
for (const l of D.HIRAGANA_YOON) l.cases.forEach((c, j) => {
  const [k, r] = c!
  if (k.length !== 2 || k[1] !== petits[j]) err(`${k}: 2e caractère doit être ${petits[j]}`)
  const r1 = tousHira.get(k[0])
  if (!r1 || !r1.endsWith('i')) return err(`${k}: ${k[0]} n'est pas un kana en i`)
  const v = 'auo'[j]
  const att = ['shi', 'chi', 'ji'].includes(r1) ? r1.slice(0, -1) + v : r1.slice(0, -1) + 'y' + v
  if (r !== att) err(`${k}: ${r} au lieu de ${att}`)
})

// 7. Identifiants uniques
const ids = attendus.flatMap(([, ls]) => cases(ls).map((c) => c[0]))
if (new Set(ids).size !== ids.length) err('des kana apparaissent deux fois')

console.log(erreurs ? `${erreurs} erreur(s)` : `OK : ${ids.length} kana vérifiés, aucune erreur`)
