// Gros bouton de menu : une icône, un titre, une description.
// Sans « vers », le bouton est grisé avec la mention « Bientôt ».

import type { ReactNode } from 'react'
import { lienVers, type Ecran } from '../navigation'
import { t } from '../langue'
import { couleursModule } from '../modules'

type Props = {
  icone: ReactNode // un caractère (« あ », un emoji) ou une icône Tabler
  titre: string
  description: string
  vers?: Ecran
  couleur?: string // couleur d'un module pour l'icône (ex. « apprendre ») ; sinon celle de l'écran
}

export default function CarteMenu({ icone, titre, description, vers, couleur }: Props) {
  const style = couleur ? couleursModule(couleur) : undefined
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
      <div className="carte carte-inactive" aria-disabled="true" style={style}>
        {contenu}
      </div>
    )
  }

  return (
    <a className="carte" href={lienVers(vers)} style={style}>
      {contenu}
    </a>
  )
}
