// Gros bouton de menu : une icône, un titre, une description.
// Sans « vers », le bouton est grisé avec la mention « Bientôt ».

import type { ReactNode } from 'react'
import { lienVers, type Ecran } from '../navigation'
import { t } from '../langue'

type Props = {
  icone: ReactNode // un caractère (« あ », un emoji) ou une icône Tabler
  titre: string
  description: string
  vers?: Ecran
}

export default function CarteMenu({ icone, titre, description, vers }: Props) {
  const contenu = (
    <>
      <span className="carte-icone" aria-hidden="true">
        {icone}
      </span>
      <span className="carte-texte">
        <span className="carte-titre">{titre}</span>
        <span className="carte-description">{description}</span>
      </span>
      {vers ? (
        <span className="carte-fleche" aria-hidden="true">
          ›
        </span>
      ) : (
        <span className="carte-bientot">{t('Bientôt', 'Soon')}</span>
      )}
    </>
  )

  if (!vers) {
    return (
      <div className="carte carte-inactive" aria-disabled="true">
        {contenu}
      </div>
    )
  }

  return (
    <a className="carte" href={lienVers(vers)}>
      {contenu}
    </a>
  )
}
