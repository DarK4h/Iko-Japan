// Des fiches à la suite : un statut de visa (son nom japonais en couleur, sa lecture,
// son nom en français) ou un simple cas (mariage en France ou au Japon, type d'échange…).

import type { EtapeVisa, Statut } from '../data/visas'

type Props = { fiches: (Statut | EtapeVisa)[] }

export default function FichesVisa({ fiches }: Props) {
  return (
    <ul className="fiches-visa">
      {fiches.map((f) =>
        'jp' in f ? (
          <li key={f.jp} className="fiche-visa">
            <p className="fiche-visa-jp" lang="ja">
              {f.jp}
            </p>
            <p className="fiche-visa-lecture">{f.lecture}</p>
            <p className="fiche-visa-titre">{f.nom}</p>
            <p className="fiche-visa-texte">{f.texte}</p>
          </li>
        ) : (
          <li key={f.titre} className="fiche-visa">
            <p className="fiche-visa-titre">{f.titre}</p>
            <p className="fiche-visa-texte">{f.texte}</p>
          </li>
        ),
      )}
    </ul>
  )
}
