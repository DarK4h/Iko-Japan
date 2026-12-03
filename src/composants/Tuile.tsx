// Tuile colorée d'un module sur l'accueil.
//  - Sans « vers », la tuile est affichée avec la mention « Bientôt » et ne s'ouvre pas.
//  - Avec « verrou », elle est grisée avec un cadenas et la raison (ex. « Après l'éligibilité »).

import { IconLock } from '@tabler/icons-react'
import type { CSSProperties } from 'react'
import { MOTS_DES_MODULES, type Module } from '../modules'
import { lienVers } from '../navigation'
import { t } from '../langue'

export default function Tuile({ module, large = false }: { module: Module; large?: boolean }) {
  const { id, titre, description, icone: Icone, vers, couleur, verrou } = module

  // Les couleurs viennent de index.css : --m-apprendre, --m-apprendre-texte…
  const c = couleur ?? id
  const couleurs = {
    '--tuile-fond': `var(--m-${c})`,
    '--tuile-texte': `var(--m-${c}-texte)`,
  } as CSSProperties

  const ouvrable = vers !== undefined && !verrou
  const classes = `tuile${large ? ' tuile-large' : ''}${verrou ? ' tuile-verrouillee' : ''}`
  // Le mot japonais du module, en filigrane dans le coin (pas pour les étapes du dossier PVT)
  const mot = MOTS_DES_MODULES[id]
  const contenu = (
    <>
      {mot && (
        <span className="tuile-kanji" lang="ja" aria-hidden="true">
          {mot.kanji}
        </span>
      )}
      <Icone className="icone" size={30} stroke={1.8} aria-hidden="true" />
      <span>
        <span className="tuile-titre">{titre}</span>
        <br />
        <span className="tuile-description">{description}</span>
      </span>
      {verrou ? (
        <span className="tuile-bientot tuile-verrou">
          <IconLock size={14} stroke={2.2} aria-hidden="true" /> {verrou}
        </span>
      ) : (
        !vers && <span className="tuile-bientot">{t('Bientôt', 'Soon')}</span>
      )}
    </>
  )

  return ouvrable ? (
    <a className={classes} style={couleurs} href={lienVers(vers)}>
      {contenu}
    </a>
  ) : (
    <div className={classes} style={couleurs} aria-disabled="true">
      {contenu}
    </div>
  )
}
