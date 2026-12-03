// Liste de mots repliée : une ligne « Titre · N mots ⌄ » qu'on touche pour dérouler les mots
// (avec l'audio). Utilisée dans les modules (Au quotidien, Urgences, Travail, CV) pour
// libérer de la place à l'écran. Le vocabulaire d'« Apprendre » reste toujours affiché.

import type { ReactNode } from 'react'
import type { Mot } from '../data/vocabulaire'
import { CarteMot } from '../ecrans/EcranTheme'
import { t } from '../langue'
import Deroulant from './Deroulant'

type Props = {
  titre: string
  mots: Mot[]
  children?: ReactNode // petite explication affichée en haut, une fois la liste ouverte
}

export default function MotsDeroulants({ titre, mots, children }: Props) {
  return (
    <Deroulant
      titre={titre}
      resume={`${mots.length} ${t('mots', 'words')}`}
      icone={<span lang="ja">あ</span>}
    >
      {children}
      <ul className="liste-mots">
        {mots.map((m) => (
          <CarteMot key={m.id} mot={m} affichage="kana" />
        ))}
      </ul>
    </Deroulant>
  )
}
