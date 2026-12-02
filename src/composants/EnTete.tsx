// Barre du haut de chaque écran : un bouton retour (facultatif) et un titre,
// avec dessous une fine rayure aux couleurs des 7 modules.

import { MODULES } from '../modules'
import { lienVers, type Ecran } from '../navigation'

type Props = {
  titre: string
  retour?: Ecran // écran où mène le bouton retour ; pas de bouton si absent
}

export default function EnTete({ titre, retour }: Props) {
  return (
    <header className="entete-bloc">
      <div className="entete">
        {retour && (
          <a className="entete-retour" href={lienVers(retour)} aria-label="Retour">
            ←
          </a>
        )}
        <h1 className="entete-titre">{titre}</h1>
      </div>
      <div className="rayure" aria-hidden="true">
        {MODULES.map((m) => (
          <span key={m.id} style={{ background: `var(--m-${m.id}-texte)` }} />
        ))}
      </div>
    </header>
  )
}
