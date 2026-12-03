// Liste de liens repliée : une ligne « Titre · N liens ⌄ » qu'on touche pour voir les sites.
// Utilisée dans les modules (Logement, Travail, Au quotidien, Urgences) pour libérer de la place.

import { IconLink } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import type { LienUtile } from '../data/avantDepart'
import { t } from '../langue'
import Deroulant from './Deroulant'
import ListeLiens from './ListeLiens'

type Props = {
  titre: string
  liens: LienUtile[]
  children?: ReactNode // petite explication affichée en haut, une fois la liste ouverte
  icone?: ReactNode // par défaut, une icône de lien
}

export default function LiensDeroulants({ titre, liens, children, icone }: Props) {
  const n = liens.length
  return (
    <Deroulant
      titre={titre}
      resume={`${n} ${n > 1 ? t('liens', 'links') : t('lien', 'link')}`}
      icone={icone ?? <IconLink size={20} stroke={2} />}
    >
      {children}
      <ListeLiens liens={liens} />
    </Deroulant>
  )
}
