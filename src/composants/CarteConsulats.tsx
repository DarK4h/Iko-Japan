// Carte de France par département, colorée selon le consulat du Japon dont il dépend.
// On touche un département pour le choisir. (Les tout petits départements d'Île-de-France
// sont plus faciles à choisir avec la recherche, sous la carte.)

import { CARTE_HAUTEUR, CARTE_LARGEUR, CONTOURS_DEPARTEMENTS } from '../data/carteDepartements'
import { CONSULATS, CONSULATS_CARTE, consulatDe } from '../data/consulats'
import { t } from '../langue'

type Props = {
  selection: string | null // code du département choisi
  onChoisir: (code: string) => void
}

export default function CarteConsulats({ selection, onChoisir }: Props) {
  const choisi = CONTOURS_DEPARTEMENTS.find((d) => d.code === selection)

  return (
    <figure className="carte-consulats">
      <svg
        viewBox={`0 0 ${CARTE_LARGEUR} ${CARTE_HAUTEUR}`}
        role="group"
        aria-label={t(
          'Carte des départements de France, colorée par consulat',
          'Map of the French départements, coloured by consulate',
        )}
      >
        {CONTOURS_DEPARTEMENTS.map((d) => {
          const couleur = CONSULATS[consulatDe(d.code) ?? 'paris'].couleur
          return (
            <path
              key={d.code}
              d={d.d}
              className="carte-departement"
              style={{ fill: `var(--m-${couleur}-texte)` }}
              role="button"
              aria-label={`${d.code} ${d.nom}`}
              onClick={() => onChoisir(d.code)}
            >
              <title>{`${d.code} · ${d.nom}`}</title>
            </path>
          )
        })}
        {/* Le département choisi, redessiné par-dessus pour bien ressortir */}
        {choisi && (
          <path
            d={choisi.d}
            className="carte-departement-choisi"
            style={{
              fill: `var(--m-${CONSULATS[consulatDe(choisi.code) ?? 'paris'].couleur}-texte)`,
            }}
            aria-hidden="true"
          />
        )}
      </svg>
      <figcaption className="carte-legende">
        {CONSULATS_CARTE.map((id) => (
          <span key={id} className="carte-legende-element">
            <span
              className="carte-legende-pastille"
              style={{ background: `var(--m-${CONSULATS[id].couleur}-texte)` }}
              aria-hidden="true"
            />
            {CONSULATS[id].ville}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
