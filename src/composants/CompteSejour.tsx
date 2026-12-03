// Compte à rebours du séjour au Japon, affiché dans « Carte de résident » une fois sur place.
// Par défaut, la fin est estimée à 1 an après l'arrivée. On peut saisir la date exacte,
// écrite sur la carte de résident : elle est rangée dans le profil (synchronisé avec le compte).

import { IconHourglass } from '@tabler/icons-react'
import { useState } from 'react'
import { avecFinSejour, enregistrerProfil, finDeSejour, joursJusqua, lireProfil } from '../profil'
import { formaterDate } from './CompteVisa'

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
    <section className="compte-visa" aria-label="Durée de ton séjour">
      <IconHourglass className="compte-visa-icone" size={30} stroke={1.8} aria-hidden="true" />
      <div className="compte-visa-texte">
        <p className="compte-visa-titre">
          {jours > 0
            ? `Il te reste ${jours} jour${jours > 1 ? 's' : ''} au Japon`
            : jours === 0
              ? 'Dernier jour de ton séjour au Japon'
              : 'La date de fin de ton séjour est passée'}
        </p>
        <p className="compte-visa-detail">
          {fin.estimee
            ? `Fin du séjour le ${formaterDate(fin.date)} environ (1 an après ton arrivée). La date exacte est écrite sur ta carte de résident : tu peux la saisir ici.`
            : `Fin du séjour le ${formaterDate(fin.date)}, d'après ta carte de résident.`}
        </p>
        <label className="champ-doc">
          <span className="champ-doc-libelle">Date d'expiration de ta carte de résident</span>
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
