// Grille de kana façon tableau japonais : une ligne par rangée (a, ka, sa…),
// 5 colonnes (a i u e o) ou 3 pour les combinaisons (ya yu yo).

import type { Ligne } from '../data/kana'

type Props = {
  lignes: Ligne[]
  selectionId?: string
  appris?: Set<string> // kana déjà appris, mis en valeur
  onChoisir: (kana: string) => void
}

export default function GrilleKana({ lignes, selectionId, appris, onChoisir }: Props) {
  const colonnes = lignes[0]?.cases.length ?? 5

  return (
    <div className="grille" style={{ gridTemplateColumns: `repeat(${colonnes}, 1fr)` }}>
      {lignes.flatMap((ligne) =>
        ligne.cases.map((c, i) =>
          c === null ? (
            <div key={`${ligne.nom}-${i}`} className="case case-vide" aria-hidden="true" />
          ) : (
            <button
              key={c[0]}
              type="button"
              className={`case${appris?.has(c[0]) ? ' case-apprise' : ''}${c[0] === selectionId ? ' case-choisie' : ''}`}
              onClick={() => onChoisir(c[0])}
              aria-label={`${c[0]}, ${c[1]}`}
            >
              <span className="case-kana" lang="ja">
                {c[0]}
              </span>
              <span className="case-romaji">{c[1]}</span>
              {c[2] && <span className="case-pastille" aria-hidden="true" />}
            </button>
          ),
        ),
      )}
    </div>
  )
}
