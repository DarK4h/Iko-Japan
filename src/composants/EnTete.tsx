// Barre du haut de chaque écran : un bouton retour (facultatif), un titre,
// un raccourci vers la carte de résident, le bouton clair / sombre et Réglages (facultatifs),
// et dessous une fine rayure aux couleurs des 7 modules.

import { IconId, IconSettings } from '@tabler/icons-react'
import type { MouseEvent } from 'react'
import { MODULES } from '../modules'
import BoutonTheme from './BoutonTheme'
import { lienVers, revenir, type Ecran } from '../navigation'
import { t } from '../langue'

type Props = {
  titre: string
  retour?: Ecran // écran où mène le bouton retour ; pas de bouton si absent
  raccourcis?: boolean // affiche la carte de résident (à côté du titre) et ⚙ (à droite)
  carte?: boolean // false = pas de raccourci carte de résident (profil « avant le visa »)
}

export default function EnTete({ titre, retour, raccourcis = false, carte = true }: Props) {
  // ← revient à l'écran d'où l'on vient (ou à « retour » si l'appli a été ouverte ici).
  // Voir revenir() dans navigation.ts : pas de history.back(), qui fait flasher l'iPhone.
  function quandRetour(e: MouseEvent) {
    e.preventDefault()
    if (retour) revenir(retour)
  }

  return (
    <header className="entete-bloc">
      <div className="entete">
        {retour && (
          <a
            className="entete-retour"
            href={lienVers(retour)}
            onClick={quandRetour}
            aria-label={t('Retour', 'Back')}
          >
            ←
          </a>
        )}
        <h1 className="entete-titre">{titre}</h1>
        {raccourcis && (
          <>
            {carte && (
              <a
                className="entete-carte"
                href={lienVers('carte')}
                aria-label={t('Ma carte de résident', 'My residence card')}
                title={t('Ma carte de résident', 'My residence card')}
              >
                <IconId size={24} stroke={1.8} aria-hidden="true" />
              </a>
            )}
            <BoutonTheme className="entete-theme" />
            <a
              className="entete-action"
              href={lienVers('reglages')}
              aria-label={t('Réglages', 'Settings')}
            >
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
