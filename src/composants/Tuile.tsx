// Tuile colorée d'un module sur l'accueil.
// Sans « vers », la tuile est affichée avec la mention « Bientôt » et ne s'ouvre pas.

import type { CSSProperties } from 'react'
import type { Module } from '../modules'
import { lienVers } from '../navigation'

export default function Tuile({ module, large = false }: { module: Module; large?: boolean }) {
  const { id, titre, description, icone: Icone, vers } = module

  // Les couleurs viennent de index.css : --m-apprendre, --m-apprendre-texte…
  const couleurs = {
    '--tuile-fond': `var(--m-${id})`,
    '--tuile-texte': `var(--m-${id}-texte)`,
  } as CSSProperties

  const classes = `tuile${large ? ' tuile-large' : ''}`
  const contenu = (
    <>
      <Icone className="icone" size={30} stroke={1.8} aria-hidden="true" />
      <span>
        <span className="tuile-titre">{titre}</span>
        <br />
        <span className="tuile-description">{description}</span>
      </span>
      {!vers && <span className="tuile-bientot">Bientôt</span>}
    </>
  )

  return vers ? (
    <a className={classes} style={couleurs} href={lienVers(vers)}>
      {contenu}
    </a>
  ) : (
    <div className={classes} style={couleurs} aria-disabled="true">
      {contenu}
    </div>
  )
}
