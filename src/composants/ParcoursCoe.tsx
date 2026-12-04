// Le parcours commun des visas de long séjour (travail, mariage, études) :
// le COE (certificat d'éligibilité) d'abord, le visa ensuite. Des pastilles numérotées reliées.

import { ETAPES_COE, ETAPES_COE_EN } from '../data/visas'
import { selonLangue } from '../langue'

export default function ParcoursCoe() {
  return (
    <div className="bloc">
      <ol className="parcours">
        {selonLangue(ETAPES_COE, ETAPES_COE_EN).map((e) => (
          <li key={e.titre}>
            <div>
              <p className="parcours-titre">{e.titre}</p>
              <p className="parcours-texte">{e.texte}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
