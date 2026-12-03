// Bloc replié : une ligne « Titre · résumé ⌄ » qu'on touche pour dérouler le contenu.
// Sert aux listes de mots et aux listes de liens des modules, pour libérer de la place à l'écran.

import { IconChevronDown } from '@tabler/icons-react'
import type { ReactNode } from 'react'

type Props = {
  titre: string
  resume: string // petite ligne sous le titre, ex. « 5 mots », « 4 liens »
  icone?: ReactNode // petite icône à gauche, aux couleurs du module (--mod-fond / --mod-texte)
  children: ReactNode
}

export default function Deroulant({ titre, resume, icone, children }: Props) {
  return (
    <details className="deroulant">
      <summary className="deroulant-ligne">
        {icone && (
          <span className="deroulant-icone" aria-hidden="true">
            {icone}
          </span>
        )}
        <span className="deroulant-textes">
          <span className="deroulant-titre">{titre}</span>
          <span className="deroulant-resume">{resume}</span>
        </span>
        <IconChevronDown className="deroulant-fleche" size={22} stroke={2} aria-hidden="true" />
      </summary>
      <div className="deroulant-contenu">{children}</div>
    </details>
  )
}
