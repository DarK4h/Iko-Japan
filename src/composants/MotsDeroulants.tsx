// Liste de mots repliée : une ligne « Titre · N mots ⌄ » qu'on touche pour dérouler les mots
// (avec l'audio). Utilisée dans les modules (Au quotidien, Urgences, Travail, CV) pour
// libérer de la place à l'écran. Le vocabulaire d'« Apprendre » reste toujours affiché.

import { IconChevronDown } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import type { Mot } from '../data/vocabulaire'
import { CarteMot } from '../ecrans/EcranTheme'
import { t } from '../langue'

type Props = {
  titre: string
  mots: Mot[]
  children?: ReactNode // petite explication affichée en haut, une fois la liste ouverte
}

export default function MotsDeroulants({ titre, mots, children }: Props) {
  return (
    <details className="mots-deroulants">
      <summary className="mots-deroulants-ligne">
        <span className="mots-deroulants-textes">
          <span className="mots-deroulants-titre">{titre}</span>
          <span className="mots-deroulants-nombre">
            {mots.length} {t('mots', 'words')}
          </span>
        </span>
        <IconChevronDown
          className="mots-deroulants-fleche"
          size={22}
          stroke={2}
          aria-hidden="true"
        />
      </summary>
      <div className="mots-deroulants-contenu">
        {children}
        <ul className="liste-mots">
          {mots.map((m) => (
            <CarteMot key={m.id} mot={m} affichage="kana" />
          ))}
        </ul>
      </div>
    </details>
  )
}
