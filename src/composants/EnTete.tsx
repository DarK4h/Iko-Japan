// Barre du haut de chaque écran : un bouton retour (facultatif) et un titre.

import { lienVers, type Ecran } from '../navigation'

type Props = {
  titre: string
  retour?: Ecran // écran où mène le bouton retour ; pas de bouton si absent
}

export default function EnTete({ titre, retour }: Props) {
  return (
    <header className="entete">
      {retour && (
        <a className="entete-retour" href={lienVers(retour)} aria-label="Retour">
          ←
        </a>
      )}
      <h1 className="entete-titre">{titre}</h1>
    </header>
  )
}
