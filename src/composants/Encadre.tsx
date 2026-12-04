// Encadré : une info importante, mise en avant aux couleurs du module de l'écran
// (ou en rouge avec « attention », pour ce qui peut poser problème).

import type { ReactNode } from 'react'

type Props = {
  icone: ReactNode // une icône Tabler
  titre: string
  attention?: boolean
  children: ReactNode
}

export default function Encadre({ icone, titre, attention = false, children }: Props) {
  return (
    <aside className={`encadre${attention ? ' encadre-attention' : ''}`}>
      {/* L'icône à côté du titre : le texte dessous garde toute la largeur du téléphone */}
      <div className="encadre-haut">
        <span className="encadre-icone" aria-hidden="true">
          {icone}
        </span>
        <p className="encadre-titre">{titre}</p>
      </div>
      <div className="encadre-texte">{children}</div>
    </aside>
  )
}
