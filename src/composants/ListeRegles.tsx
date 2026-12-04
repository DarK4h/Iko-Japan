// Ce qu'un visa permet (coche verte) et interdit (croix rouge) : modules Travail et Mes études.

import { IconCircleCheck, IconCircleX } from '@tabler/icons-react'
import type { Regle } from '../data/travail'
import { t } from '../langue'

export default function ListeRegles({ regles }: { regles: Regle[] }) {
  return (
    <ul className="regles">
      {regles.map((r) => (
        <li key={r.titre} className={`regle regle-${r.type}`}>
          {r.type === 'ok' ? (
            <IconCircleCheck size={26} stroke={2} aria-label={t('Permis', 'Allowed')} />
          ) : (
            <IconCircleX size={26} stroke={2} aria-label={t('Interdit', 'Forbidden')} />
          )}
          <div>
            <p className="regle-titre">{r.titre}</p>
            <p className="regle-texte">{r.texte}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
