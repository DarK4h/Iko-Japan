// Barre du haut de chaque écran : un bouton retour (facultatif), un titre,
// un bouton Réglages (facultatif), et dessous une fine rayure aux couleurs des 7 modules.

import { IconSettings } from '@tabler/icons-react'
import type { MouseEvent } from 'react'
import { MODULES } from '../modules'
import { lienVers, peutRevenirEnArriere, type Ecran } from '../navigation'

type Props = {
  titre: string
  retour?: Ecran // écran où mène le bouton retour ; pas de bouton si absent
  reglages?: boolean // affiche le bouton ⚙ vers les réglages
}

export default function EnTete({ titre, retour, reglages = false }: Props) {
  // Si on est arrivé ici depuis un autre écran de l'appli, ← revient à cet écran-là.
  // Sinon (appli ouverte directement sur cet écran), ← mène à l'écran « retour ».
  function quandRetour(e: MouseEvent) {
    if (peutRevenirEnArriere()) {
      e.preventDefault()
      history.back()
    }
  }

  return (
    <header className="entete-bloc">
      <div className="entete">
        {retour && (
          <a
            className="entete-retour"
            href={lienVers(retour)}
            onClick={quandRetour}
            aria-label="Retour"
          >
            ←
          </a>
        )}
        <h1 className="entete-titre">{titre}</h1>
        {reglages && (
          <a className="entete-action" href={lienVers('reglages')} aria-label="Réglages">
            <IconSettings size={26} stroke={1.8} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="rayure" aria-hidden="true">
        {MODULES.map((m) => (
          <span key={m.id} style={{ background: `var(--m-${m.id}-texte)` }} />
        ))}
      </div>
    </header>
  )
}
