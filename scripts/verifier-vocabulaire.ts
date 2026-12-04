// Vérifie automatiquement src/data/vocabulaire.ts :
//  - identifiants uniques, champs remplis, kana uniquement en kana ;
//  - romaji recalculé à partir des kana (Hepburn, voyelles longues ō ū ā ī ē) et comparé.
// Utilisation : npm run verifier-vocabulaire  (à lancer après chaque modification du vocabulaire)

import * as K from '../src/data/kana.ts'
import { SITUATIONS } from '../src/data/phrases.ts'
import { THEMES } from '../src/data/vocabulaire.ts'
import { MOTS_ANNONCES, RUBRIQUES_RIREKISHO } from '../src/data/travail.ts'
import { MOTS_URGENCES } from '../src/data/urgences.ts'
import { PARTIES } from '../src/data/viePratique.ts'
import { MOTS_VISA } from '../src/data/visas.ts'
import { CATEGORIES_PROCHES } from '../src/data/proximite.ts'
import { MOTS_CARTE } from '../src/data/carte.ts'

let erreurs = 0
const err = (m: string) => {
  erreurs++
  console.log('ERREUR:', m)
}

// Table kana -> romaji, à partir des données des kana (déjà vérifiées par verifier-kana)
const table = new Map<string, string>()
for (const lignes of [
  K.HIRAGANA_BASE,
  K.HIRAGANA_DAKUTEN,
  K.HIRAGANA_YOON,
  K.KATAKANA_BASE,
  K.KATAKANA_DAKUTEN,
  K.KATAKANA_YOON,
]) {
  for (const l of lignes) for (const c of l.cases) if (c) table.set(c[0], c[1])
}
table.set('を', 'o')
table.set('ヲ', 'o')
// Katakana « étendus » (mots étrangers)
for (const [k, r] of Object.entries({
  シェ: 'she',
  ジェ: 'je',
  チェ: 'che',
  ティ: 'ti',
  ディ: 'di',
  ファ: 'fa',
  フィ: 'fi',
  フェ: 'fe',
  フォ: 'fo',
  ウィ: 'wi',
  ウェ: 'we',
  ウォ: 'wo',
}))
  table.set(k, r)

const MACRONS: Record<string, string> = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' }

// Transforme des kana en romaji Hepburn. « haEnWa » = lire les は comme « wa » (particule).
function versRomaji(kana: string, haEnWa: boolean[]): string | null {
  const syllabes: string[] = []
  let doubler = false
  let iHa = 0
  for (let i = 0; i < kana.length;) {
    const c = kana[i]
    if (c === 'っ' || c === 'ッ') {
      doubler = true
      i++
      continue
    }
    if (c === 'ー') {
      const prec = syllabes.pop()
      if (!prec) return null
      const v = prec.at(-1)!
      syllabes.push(prec.slice(0, -1) + (MACRONS[v] ?? v))
      i++
      continue
    }
    let s = i + 1 < kana.length ? table.get(kana.slice(i, i + 2)) : undefined
    let n = 2
    if (!s) {
      s = table.get(c)
      n = 1
    }
    if (!s) return null
    if (c === 'は' && n === 1) s = haEnWa[iHa++] ? 'wa' : 'ha'
    if (doubler) {
      s = (s.startsWith('ch') ? 't' : s[0]) + s
      doubler = false
    }
    syllabes.push(s)
    i += n
  }
  // ん devant une voyelle ou un y : n'
  let r = ''
  syllabes.forEach((s, i) => {
    const suivante = syllabes[i + 1]
    r += s === 'n' && suivante && /^[aiueoy]/.test(suivante) ? "n'" : s
  })
  // Voyelles longues en hiragana : ou, oo -> ō ; uu -> ū
  return voyellesLongues(r)
}

function voyellesLongues(r: string): string {
  return r.replace(/o[ou]/g, 'ō').replace(/uu/g, 'ū')
}

// Toutes les lectures possibles (chaque は peut être « ha » ou « wa »)
function lecturesPossibles(kana: string): string[] {
  const nbHa = [...kana].filter((c) => c === 'は').length
  const res: string[] = []
  for (let m = 0; m < 1 << nbHa; m++) {
    const choix = Array.from({ length: nbHa }, (_, b) => Boolean(m & (1 << b)))
    const r = versRomaji(kana, choix)
    if (r) res.push(r)
  }
  return res
}

const ids = new Set<string>()
const idsThemes = new Set<string>()
let nbMots = 0
// Les modules Travail, Urgences, Au quotidien et Mon visa ont aussi des mots japonais.
const AUTRES = [
  { id: 'annonces', mots: MOTS_ANNONCES },
  { id: 'rirekisho', mots: RUBRIQUES_RIREKISHO },
  { id: 'urgences-mots', mots: MOTS_URGENCES },
  { id: 'visa-mots', mots: MOTS_VISA },
  { id: 'proximite-mots', mots: CATEGORIES_PROCHES.map((c) => c.mot) },
  { id: 'carte-mots', mots: MOTS_CARTE },
  ...PARTIES.map((p) => ({ id: 'vie-' + p.id, mots: p.mots })),
]
// Module Apprendre : chaque mot, chaque note et chaque thème existent aussi en anglais.
for (const t of [...THEMES, ...SITUATIONS]) {
  if (!t.titreEn?.trim() || !t.descriptionEn?.trim())
    err(`thème ${t.id} : titre ou description en anglais manquant`)
  for (const m of t.mots) {
    if (!m.en?.trim()) err(`${m.id} : traduction anglaise (en) manquante`)
    if (m.note && !m.noteEn?.trim()) err(`${m.id} : note anglaise (noteEn) manquante`)
    if (!m.note && m.noteEn) err(`${m.id} : noteEn sans note en français`)
  }
}

for (const t of [...THEMES, ...SITUATIONS, ...AUTRES]) {
  // (un même identifiant de thème peut exister côté vocabulaire et côté phrases)
  idsThemes.add(t.id)
  for (const m of t.mots) {
    nbMots++
    if (ids.has(m.id)) err(`id en double : ${m.id}`)
    ids.add(m.id)
    if (!/^[a-z0-9-]+$/.test(m.id)) err(`${m.id} : id invalide (minuscules, chiffres, tirets)`)
    if (!m.fr.trim()) err(`${m.id} : traduction vide`)
    if (!/^[ぁ-ゖァ-ヺー]+$/.test(m.kana))
      err(`${m.id} : « ${m.kana} » contient autre chose que des kana`)
    const lectures = lecturesPossibles(m.kana)
    if (lectures.length === 0) err(`${m.id} : kana inconnus dans « ${m.kana} »`)
    // Les espaces séparent les mots : « ichido onegai » n'est pas une voyelle longue.
    // On applique la même règle des voyelles longues au romaji écrit, une fois les espaces retirés.
    const attendu = voyellesLongues(m.romaji.replace(/ /g, '').replace(/’/g, "'").toLowerCase())
    if (!lectures.includes(attendu))
      err(`${m.id} : romaji « ${m.romaji} », attendu « ${lectures.join(' » ou « ')} »`)
  }
}

console.log(
  `${THEMES.length} thèmes de vocabulaire + ${SITUATIONS.length} situations, ${nbMots} mots et phrases vérifiés.`,
)
if (erreurs) {
  console.log(`${erreurs} erreur(s).`)
  process.exit(1)
}
console.log('Tout est bon ✔')
