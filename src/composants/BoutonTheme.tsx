// Bouton soleil / lune : passe du mode clair au mode sombre et inversement.
// Dans l'en-tête de l'accueil (téléphone et ordinateur) et en bas du menu ordinateur.
// Le choix « Auto » (suivre l'appareil) se trouve dans les Réglages.

import { IconMoon, IconSun } from '@tabler/icons-react'
import { choisirTheme, themeAffiche, useTheme } from '../theme'
import { t } from '../langue'

type Props = {
  className: string
  avecTexte?: boolean // affiche aussi « Mode sombre » / « Mode clair » (menu ordinateur)
}

export default function BoutonTheme({ className, avecTexte = false }: Props) {
  const theme = useTheme()
  const sombre = themeAffiche(theme) === 'sombre'
  const texte = sombre
    ? t('Passer en mode clair', 'Switch to light mode')
    : t('Passer en mode sombre', 'Switch to dark mode')
  const Icone = sombre ? IconSun : IconMoon

  return (
    <button
      type="button"
      className={className}
      onClick={() => choisirTheme(sombre ? 'clair' : 'sombre')}
      aria-label={avecTexte ? undefined : texte}
      title={texte}
    >
      <Icone
        className={avecTexte ? 'menu-pc-icone' : undefined}
        size={avecTexte ? 22 : 24}
        stroke={1.8}
        aria-hidden="true"
      />
      {avecTexte && (
        <span>{sombre ? t('Mode clair', 'Light mode') : t('Mode sombre', 'Dark mode')}</span>
      )}
    </button>
  )
}
