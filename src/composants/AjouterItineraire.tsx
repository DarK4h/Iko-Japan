// Bouton « + Ajouter à mon itinéraire » sous un lieu choisi sur la Carte interactive.
// On choisit le jour ; un hébergement devient « où je dors » ce jour-là, les autres lieux
// s'ajoutent à la liste des choses à voir. Pas de dates encore : lien vers « Mon itinéraire ».

import { IconCheck, IconPlus } from '@tabler/icons-react'
import { useState } from 'react'
import { CLE_JOUR_CHOISI } from '../ecrans/EcranItineraire'
import { ajouterAuJour, joursDuVoyage, lireItineraire, type LieuItineraire } from '../itineraire'
import { localeDates, t } from '../langue'
import { lienVers } from '../navigation'
import { dateDuJour } from '../temps'

type Props = {
  lieu: LieuItineraire
  estHebergement: boolean
  ville: string | null // id de la ville affichée sur la carte
}

function jourPropose(jours: string[]): string {
  let retenu = ''
  try {
    retenu = sessionStorage.getItem(CLE_JOUR_CHOISI) ?? ''
  } catch {
    // stockage indisponible
  }
  if (jours.includes(retenu)) return retenu
  const aujourdhui = dateDuJour()
  return jours.includes(aujourdhui) ? aujourdhui : (jours[0] ?? '')
}

export default function AjouterItineraire({ lieu, estHebergement, ville }: Props) {
  const jours = joursDuVoyage(lireItineraire())
  const [ouvert, setOuvert] = useState(false)
  const [jour, setJour] = useState(() => jourPropose(jours))
  const [ajouteLe, setAjouteLe] = useState<string | null>(null)
  const locale = localeDates()
  const libelle = (d: string, i: number) =>
    `${t('Jour', 'Day')} ${i + 1} · ${new Date(d + 'T12:00:00').toLocaleDateString(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })}`

  if (ajouteLe) {
    return (
      <p className="ajouter-itineraire-ok" role="status">
        <IconCheck size={18} stroke={2.4} aria-hidden="true" />
        {estHebergement
          ? t('Ajouté comme hébergement du', 'Added as the accommodation for')
          : t('Ajouté au', 'Added to')}{' '}
        {libelle(ajouteLe, jours.indexOf(ajouteLe)).replace(/\.?$/, '.')}{' '}
        <a href={lienVers('itineraire', ajouteLe)}>
          {t('Voir mon itinéraire', 'See my itinerary')}
        </a>
      </p>
    )
  }

  if (!ouvert) {
    return (
      <button
        type="button"
        className="bouton bouton-secondaire bouton-large"
        onClick={() => setOuvert(true)}
      >
        <IconPlus size={20} stroke={2} aria-hidden="true" />
        {t('Ajouter à mon itinéraire', 'Add to my itinerary')}
      </button>
    )
  }

  if (jours.length === 0) {
    return (
      <p className="astuce ajouter-itineraire">
        {t(
          'Choisis d’abord les dates de ton voyage dans « Mon itinéraire ».',
          'First choose your travel dates in “My itinerary”.',
        )}{' '}
        <a href={lienVers('itineraire')}>{t('Mon itinéraire', 'My itinerary')}</a>
      </p>
    )
  }

  return (
    <div className="ajouter-itineraire">
      <label className="champ">
        <span>
          {estHebergement
            ? t('Je dors ici le…', 'I’m sleeping here on…')
            : t('Je veux y aller le…', 'I want to go there on…')}
        </span>
        <select className="champ-texte" value={jour} onChange={(e) => setJour(e.target.value)}>
          {jours.map((d, i) => (
            <option key={d} value={d}>
              {libelle(d, i)}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        className="bouton bouton-large"
        onClick={() => {
          ajouterAuJour(jour, lieu, estHebergement, ville)
          setAjouteLe(jour)
        }}
      >
        <IconPlus size={20} stroke={2} aria-hidden="true" />
        {t('Ajouter', 'Add')}
      </button>
    </div>
  )
}
