// Liste de liens utiles vers d'autres sites (ils s'ouvrent dans un nouvel onglet).

import { IconExternalLink } from '@tabler/icons-react'
import type { LienUtile } from '../data/avantDepart'

export default function ListeLiens({ liens }: { liens: LienUtile[] }) {
  return (
    <ul className="liens">
      {liens.map((l) => (
        <li key={l.url}>
          {/* noopener : le site ouvert ne peut pas agir sur notre appli */}
          <a className="lien" href={l.url} target="_blank" rel="noopener noreferrer">
            <span className="lien-haut">
              <span className="lien-nom">{l.nom}</span>
              <IconExternalLink className="lien-icone" size={20} stroke={1.8} aria-hidden="true" />
            </span>
            <span className="lien-description">{l.description}</span>
            {l.budget && <span className="lien-budget">≈ {l.budget}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
