// Compte à rebours du séjour au Japon, affiché dans « Carte de résident » une fois sur place.
// Par défaut, la fin est estimée à 1 an après l'arrivée. On peut saisir la date exacte,
// écrite sur la carte de résident : elle est rangée dans le profil (synchronisé avec le compte).

import { IconHourglass } from '@tabler/icons-react'
import { useState } from 'react'
import { avecFinSejour, enregistrerProfil, finDeSejour, joursJusqua, lireProfil } from '../profil'
import { formaterDate } from './CompteVisa'
import { t } from '../langue'

export default function CompteSejour() {
  const [profil, setProfil] = useState(lireProfil)
  const fin = finDeSejour(profil)
  if (!profil || !fin) return null
  const jours = joursJusqua(fin.date)

  function changer(date: string | null) {
    if (!profil) return
    const nouveau = avecFinSejour(profil, date)
    enregistrerProfil(nouveau)
    setProfil(nouveau)
  }

  return (
    <section className="compte-visa" aria-label={t('Durée de ton séjour', 'Length of your stay')}>
      <IconHourglass className="compte-visa-icone" size={30} stroke={1.8} aria-hidden="true" />
      <div className="compte-visa-texte">
        <p className="compte-visa-titre">
          {jours > 0
            ? t(
                `Il te reste ${jours} jour${jours > 1 ? 's' : ''} au Japon`,
                `${jours} day${jours > 1 ? 's' : ''} left in Japan`,
              )
            : jours === 0
              ? t('Dernier jour de ton séjour au Japon', 'Last day of your stay in Japan')
              : t('La date de fin de ton séjour est passée', 'Your stay end date has passed')}
        </p>
        <p className="compte-visa-detail">
          {fin.estimee
            ? t(
                `Fin du séjour le ${formaterDate(fin.date)} environ (1 an après ton arrivée). La date exacte est écrite sur ta carte de résident : tu peux la saisir ici.`,
                `Your stay ends around ${formaterDate(fin.date)} (1 year after you arrived). The exact date is on your residence card: you can enter it here.`,
              )
            : t(
                `Fin du séjour le ${formaterDate(fin.date)}, d'après ta carte de résident.`,
                `Your stay ends on ${formaterDate(fin.date)}, according to your residence card.`,
              )}
        </p>
        <label className="champ-doc">
          <span className="champ-doc-libelle">
            {t("Date d'expiration de ta carte de résident", 'Expiry date on your residence card')}
          </span>
          <input
            className="champ-date"
            type="date"
            value={profil.dateFinSejour ?? ''}
            onChange={(e) => changer(e.target.value || null)}
          />
        </label>
      </div>
    </section>
  )
}
