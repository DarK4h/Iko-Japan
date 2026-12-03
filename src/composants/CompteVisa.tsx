// Compte à rebours du visa : 12 mois après la délivrance pour entrer au Japon.
// Affiché sur l'accueil et dans « Avant le départ » (où l'on peut aussi changer la date).

import { IconPlaneArrival } from '@tabler/icons-react'
import { dateLimiteEntree, joursJusqua } from '../profil'
import { dateDuJour } from '../temps'
import { localeDates, t } from '../langue'

export function formaterDate(date: string): string {
  const [a, m, j] = date.split('-').map(Number)
  return new Date(a, m - 1, j).toLocaleDateString(localeDates(), {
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
    <section className="compte-visa" aria-label={t('Validité de ton visa', 'Your visa validity')}>
      <IconPlaneArrival className="compte-visa-icone" size={30} stroke={1.8} aria-hidden="true" />
      <div className="compte-visa-texte">
        <p className="compte-visa-titre">
          {jours > 0
            ? t(
                `Encore ${jours} jour${jours > 1 ? 's' : ''} pour entrer au Japon`,
                `${jours} day${jours > 1 ? 's' : ''} left to enter Japan`,
              )
            : jours === 0
              ? t('Dernier jour pour entrer au Japon !', 'Last day to enter Japan!')
              : t(
                  'Le délai pour entrer au Japon est dépassé',
                  'The deadline to enter Japan has passed',
                )}
        </p>
        <p className="compte-visa-detail">
          {t(
            `Visa délivré le ${formaterDate(dateVisa)}, à utiliser avant le ${formaterDate(limite)} environ. La date exacte est écrite sur ton visa.`,
            `Visa issued on ${formaterDate(dateVisa)}, to be used before about ${formaterDate(limite)}. The exact date is written on your visa.`,
          )}
        </p>
        {modifiable && onChanger && (
          <label className="champ-doc">
            <span className="champ-doc-libelle">
              {t('Date de délivrance du visa', 'Visa issue date')}
            </span>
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
