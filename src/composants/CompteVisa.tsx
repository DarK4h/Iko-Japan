// Compte à rebours du visa : 12 mois après la délivrance pour entrer au Japon.
// Affiché sur l'accueil et dans « Avant le départ » (où l'on peut aussi changer la date).

import { IconPlaneArrival } from '@tabler/icons-react'
import { dateLimiteEntree, joursJusqua } from '../profil'
import { dateDuJour } from '../temps'

export function formaterDate(date: string): string {
  const [a, m, j] = date.split('-').map(Number)
  return new Date(a, m - 1, j).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

type Props = {
  dateVisa: string
  modifiable?: boolean // affiche un champ pour changer la date de délivrance
  onChanger?: (date: string | null) => void
}

export default function CompteVisa({ dateVisa, modifiable = false, onChanger }: Props) {
  const limite = dateLimiteEntree(dateVisa)
  const jours = joursJusqua(limite)

  return (
    <section className="compte-visa" aria-label="Validité de ton visa">
      <IconPlaneArrival className="compte-visa-icone" size={30} stroke={1.8} aria-hidden="true" />
      <div className="compte-visa-texte">
        <p className="compte-visa-titre">
          {jours > 0
            ? `Encore ${jours} jour${jours > 1 ? 's' : ''} pour entrer au Japon`
            : jours === 0
              ? 'Dernier jour pour entrer au Japon !'
              : 'Le délai pour entrer au Japon est dépassé'}
        </p>
        <p className="compte-visa-detail">
          Visa délivré le {formaterDate(dateVisa)}, à utiliser avant le {formaterDate(limite)}{' '}
          environ. La date exacte est écrite sur ton visa.
        </p>
        {modifiable && onChanger && (
          <label className="champ-doc">
            <span className="champ-doc-libelle">Date de délivrance du visa</span>
            <input
              className="champ-date"
              type="date"
              value={dateVisa}
              max={dateDuJour()}
              onChange={(e) => onChanger(e.target.value || null)}
            />
          </label>
        )}
      </div>
    </section>
  )
}
