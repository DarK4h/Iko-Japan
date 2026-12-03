// Liste de liens repliée : une ligne « Titre · N liens ⌄ » qu'on touche pour voir les sites.
// Utilisée dans les modules (Logement, Travail, Au quotidien, Urgences) pour libérer de la place.

import type { ReactNode } from 'react'
import type { LienUtile } from '../data/avantDepart'
import { t } from '../langue'
import Deroulant from './Deroulant'
import ListeLiens from './ListeLiens'

type Props = {
  titre: string
  liens: LienUtile[]
  children?: ReactNode // petite explication affichée en haut, une fois la liste ouverte
}

export default function LiensDeroulants({ titre, liens, children }: Props) {
  const n = liens.length
  return (
    <Deroulant titre={titre} resume={`${n} ${n > 1 ? t('liens', 'links') : t('lien', 'link')}`}>
      {children}
      <ListeLiens liens={liens} />
    </Deroulant>
  )
}
