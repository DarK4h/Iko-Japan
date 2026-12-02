// Barre du haut de chaque écran : un bouton retour (facultatif), un titre,
// un raccourci vers la carte de résident et un bouton Réglages (facultatifs),
// et dessous une fine rayure aux couleurs des 7 modules.

import { IconId, IconSettings } from '@tabler/icons-react'
import type { MouseEvent } from 'react'
import { useBalayageRetour } from '../balayage'
import { MODULES } from '../modules'
import { lienVers, peutRevenirEnArriere, type Ecran } from '../navigation'

type Props = {
  titre: string
  retour?: Ecran // écran où mène le bouton retour ; pas de bouton si absent
  raccourcis?: boolean // affiche la carte de résident (à côté du titre) et ⚙ (à droite)
}

export default function EnTete({ titre, retour, raccourcis = false }: Props) {
  // Si on est arrivé ici depuis un autre écran de l'appli, ← revient à cet écran-là.
  // Sinon (appli ouverte directement sur cet écran), ← mène à l'écran « retour ».
  function quandRetour(e: MouseEvent) {
    if (peutRevenirEnArriere()) {
      e.preventDefault()
      history.back()
    }
  }

  // Balayer de gauche à droite depuis le bord de l'écran = comme le bouton ←
  useBalayageRetour(retour !== undefined, () => {
    if (peutRevenirEnArriere()) history.back()
    else if (retour) window.location.hash = lienVers(retour)
  })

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
        {raccourcis && (
          <>
            <a
              className="entete-carte"
              href={lienVers('carte')}
              aria-label="Ma carte de résident"
              title="Ma carte de résident"
            >
              <IconId size={24} stroke={1.8} aria-hidden="true" />
            </a>
            <a className="entete-action" href={lienVers('reglages')} aria-label="Réglages">
              <IconSettings size={26} stroke={1.8} aria-hidden="true" />
            </a>
          </>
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
