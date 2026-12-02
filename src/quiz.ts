// Fabrique les questions du quiz (QCM à 4 choix).

import { ORDRE_APPRENTISSAGE, type Kana } from './kana'

export type Sens = 'kana-romaji' | 'romaji-kana'

export type Question = {
  cle: string // identifiant unique de la question
  kana: Kana // le kana testé
  sens: Sens
  enonce: string // ce qu'on affiche en grand
  bonneReponse: string
  choix: string[] // 4 réponses possibles, mélangées
}

// Kana qui se ressemblent : on les propose en priorité comme pièges.
// (Pour en ajouter, mets-les dans le même groupe.)
const SOSIES: string[][] = [
  ['シ', 'ツ'],
  ['ソ', 'ン'],
  ['ぬ', 'め'],
  ['は', 'ほ'],
  ['る', 'ろ'],
  ['わ', 'れ', 'ね'],
  ['さ', 'ち'],
  ['き', 'さ'],
  ['あ', 'お'],
  ['い', 'こ'],
  ['く', 'へ'],
  ['ク', 'ケ', 'タ'],
  ['ウ', 'ワ', 'フ'],
  ['コ', 'ユ'],
  ['チ', 'テ'],
  ['ナ', 'メ', 'ノ'],
  ['マ', 'ム'],
]

// Mélange une liste (algorithme de Fisher-Yates)
export function melanger<T>(liste: T[]): T[] {
  const copie = [...liste]
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copie[i], copie[j]] = [copie[j], copie[i]]
  }
  return copie
}

function creerQuestion(kana: Kana, sens: Sens): Question {
  const valeur = (k: Kana) => (sens === 'kana-romaji' ? k.romaji : k.kana)

  // Pièges : d'abord les sosies, puis des kana du même alphabet et du même groupe
  const sosies = (SOSIES.find((g) => g.includes(kana.kana)) ?? [])
    .filter((c) => c !== kana.kana)
    .map((c) => ORDRE_APPRENTISSAGE.find((k) => k.kana === c))
    .filter((k): k is Kana => k !== undefined)
  const memeGroupe = ORDRE_APPRENTISSAGE.filter(
    (k) => k.alphabet === kana.alphabet && k.groupe === kana.groupe && k.id !== kana.id,
  )

  const pieges: string[] = []
  for (const k of [...melanger(sosies), ...melanger(memeGroupe)]) {
    // Jamais deux réponses identiques, ni un kana qui se lit pareil (じ / ぢ…)
    if (k.romaji === kana.romaji) continue
    const v = valeur(k)
    if (!pieges.includes(v)) pieges.push(v)
    if (pieges.length === 3) break
  }

  return {
    cle: `${kana.id}-${sens}-${Math.random()}`,
    kana,
    sens,
    enonce: sens === 'kana-romaji' ? kana.kana : kana.romaji,
    bonneReponse: valeur(kana),
    choix: melanger([valeur(kana), ...pieges]),
  }
}

// Deux questions par kana (dans les deux sens), dans un ordre mélangé
export function creerQuiz(kanas: Kana[]): Question[] {
  return melanger(
    kanas.flatMap((k) => [creerQuestion(k, 'kana-romaji'), creerQuestion(k, 'romaji-kana')]),
  )
}

// Révisions : une seule question par kana, dans un sens tiré au hasard
export function creerQuizRevision(kanas: Kana[]): Question[] {
  return melanger(
    kanas.map((k) => creerQuestion(k, Math.random() < 0.5 ? 'kana-romaji' : 'romaji-kana')),
  )
}

// Recrée une question ratée (nouveaux choix mélangés) pour la reposer plus tard
export function reposer(q: Question): Question {
  return creerQuestion(q.kana, q.sens)
}
