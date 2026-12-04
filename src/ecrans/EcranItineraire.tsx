// Module « Mon itinéraire » : le voyage jour par jour.
// Pour chaque jour : la ville, l'hébergement, les lieux à voir (dans l'ordre), une note,
// une petite carte avec les lieux numérotés et les trajets en transports (Google Maps).
// Les lieux s'ajoutent depuis la Carte interactive (bouton « + Ajouter à mon itinéraire »).
// Adresse : #/itineraire, ou #/itineraire/2027-03-12 pour ouvrir un jour précis.
// Tout reste sur le téléphone (voir itineraire.ts). Pas de prix.

import {
  IconArrowDown,
  IconArrowUp,
  IconCalendarEvent,
  IconMap,
  IconPlus,
  IconRoute,
  IconX,
} from '@tabler/icons-react'
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import EnTete from '../composants/EnTete'
import { VILLES } from '../data/carte'
import {
  changerDates,
  EVENEMENT_ITINERAIRE,
  jourDe,
  joursDuVoyage,
  lireItineraire,
  MAX_JOURS,
  modifierJour,
  type LieuItineraire,
} from '../itineraire'
import { localeDates, t } from '../langue'
import { couleursModule } from '../modules'
import { lienVers, parametreEcran } from '../navigation'
import { lienLieuGoogle, lienTrajet, type LieuProche } from '../proximite'
import { dateDuJour } from '../temps'
import { themeAffiche, useTheme } from '../theme'

const CarteProximite = lazy(() => import('../composants/CarteProximite'))

// Le jour ouvert, retenu pour la Carte interactive (le bouton « Ajouter » propose ce jour-là)
export const CLE_JOUR_CHOISI = 'pvt.itineraire.jourChoisi'

// Un lieu de l'itinéraire, sous la forme attendue par la carte
function pourLaCarte(l: LieuItineraire): LieuProche {
  return {
    id: l.id,
    lat: l.lat,
    lon: l.lon,
    nom: l.nom,
    nomJaponais: l.nomJaponais,
    distance: 0,
    heures24: false,
    gratuit: false,
    accessible: false,
    hebergement: null,
    categorie: '',
  }
}

function useItineraire() {
  const [it, setIt] = useState(lireItineraire)
  useEffect(() => {
    const relire = () => setIt(lireItineraire())
    window.addEventListener(EVENEMENT_ITINERAIRE, relire)
    return () => window.removeEventListener(EVENEMENT_ITINERAIRE, relire)
  }, [])
  return it
}

export default function EcranItineraire() {
  const it = useItineraire()
  const jours = joursDuVoyage(it)
  const locale = localeDates()
  const sombre = themeAffiche(useTheme()) === 'sombre'

  // Le jour ouvert : celui de l'adresse, sinon aujourd'hui (pendant le voyage), sinon le premier
  const [jourOuvert, setJourOuvert] = useState(() => {
    const demande = parametreEcran()
    const aujourdhui = dateDuJour()
    if (jours.includes(demande)) return demande
    if (jours.includes(aujourdhui)) return aujourdhui
    return jours[0] ?? ''
  })
  const jour = jours.includes(jourOuvert) ? jourOuvert : (jours[0] ?? '')
  useEffect(() => {
    try {
      if (jour) sessionStorage.setItem(CLE_JOUR_CHOISI, jour)
    } catch {
      // stockage indisponible
    }
  }, [jour])

  const [modifierDates, setModifierDates] = useState(jours.length === 0)
  const [debut, setDebut] = useState(it.debut ?? '')
  const [fin, setFin] = useState(it.fin ?? '')
  const programme = jour ? jourDe(it, jour) : null
  const numero = jours.indexOf(jour) + 1
  const veille = numero > 1 ? jourDe(it, jours[numero - 2]) : null
  const [note, setNote] = useState(programme?.note ?? '')
  useEffect(() => setNote(programme?.note ?? ''), [jour]) // eslint-disable-line react-hooks/exhaustive-deps

  const dateLongue = (d: string) =>
    new Date(d + 'T12:00:00').toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })
  const dateCourte = (d: string) =>
    new Date(d + 'T12:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'short' })

  // La carte du jour : l'hébergement (🛏️) puis les lieux numérotés.
  // Recalculée seulement quand ces lieux changent (pas à chaque lettre de la note).
  const cleCarte = JSON.stringify([programme?.hebergement, programme?.lieux])
  const pointsCarte = useMemo(() => {
    const [hebergement, lieuxDuJour] = JSON.parse(cleCarte) as [
      LieuItineraire | null | undefined,
      LieuItineraire[] | undefined,
    ]
    const lieux = [
      ...(hebergement ? [pourLaCarte(hebergement)] : []),
      ...(lieuxDuJour ?? []).map(pourLaCarte),
    ]
    const etiquettes: Record<string, string> = {}
    if (hebergement) etiquettes[hebergement.id] = '🛏️'
    ;(lieuxDuJour ?? []).forEach((l, i) => (etiquettes[l.id] = String(i + 1)))
    const centre = lieux[0]
      ? { lat: lieux[0].lat, lon: lieux[0].lon }
      : { lat: 35.6812, lon: 139.7671 }
    return { lieux, etiquettes, centre }
  }, [cleCarte])

  function enregistrerDates() {
    if (!debut || !fin || fin < debut) return
    changerDates(debut, fin)
    setModifierDates(false)
    setJourOuvert(debut)
  }

  function deplacer(i: number, sens: -1 | 1) {
    modifierJour(jour, (j) => {
      const lieux = [...j.lieux]
      const [l] = lieux.splice(i, 1)
      lieux.splice(i + sens, 0, l)
      return { ...j, lieux }
    })
  }

  // Ouvre la Carte interactive sur la ville du jour (et une catégorie)
  const versLaCarte = (categorie: string) =>
    lienVers('explorer', `${programme?.ville ?? VILLES[0].id}:${categorie}`)

  const datesInvalides = Boolean(debut && fin && fin < debut)
  const tropLong = jours.length >= MAX_JOURS

  return (
    <>
      <EnTete titre={t('Mon itinéraire', 'My itinerary')} retour="accueil" module="itineraire" />
      <main className="contenu" style={couleursModule('itineraire')}>
        <p className="intro">
          {t(
            'Ton voyage jour par jour : la ville, où tu dors, ce que tu veux voir. Ajoute des lieux depuis la Carte interactive.',
            'Your trip day by day: the city, where you sleep, what you want to see. Add places from the Interactive map.',
          )}
        </p>

        {modifierDates ? (
          <section className="bloc">
            <h2 className="bloc-titre">{t('Les dates de ton voyage', 'Your travel dates')}</h2>
            <label className="champ">
              <span>{t('Premier jour au Japon', 'First day in Japan')}</span>
              <input
                className="champ-date"
                type="date"
                value={debut}
                onChange={(e) => setDebut(e.target.value)}
              />
            </label>
            <label className="champ">
              <span>{t('Dernier jour au Japon', 'Last day in Japan')}</span>
              <input
                className="champ-date"
                type="date"
                value={fin}
                min={debut || undefined}
                onChange={(e) => setFin(e.target.value)}
              />
            </label>
            {datesInvalides && (
              <p className="alerte">
                {t(
                  'Le dernier jour doit être après le premier.',
                  'The last day must be after the first one.',
                )}
              </p>
            )}
            <button
              type="button"
              className="bouton bouton-large"
              onClick={enregistrerDates}
              disabled={!debut || !fin || datesInvalides}
            >
              {t('Créer mes jours', 'Create my days')}
            </button>
            <p className="astuce">
              {t(
                `Jusqu’à ${MAX_JOURS} jours. Changer les dates plus tard garde ce que tu as déjà prévu.`,
                `Up to ${MAX_JOURS} days. Changing the dates later keeps what you’ve already planned.`,
              )}
            </p>
          </section>
        ) : (
          <>
            <div
              className="choix-categories itineraire-jours"
              role="group"
              aria-label={t('Jours', 'Days')}
            >
              {jours.map((d, i) => {
                const prevu = jourDe(it, d)
                const rempli = Boolean(prevu.lieux.length || prevu.hebergement || prevu.ville)
                return (
                  <button
                    key={d}
                    type="button"
                    className={`puce-categorie itineraire-puce-jour${d === jour ? ' puce-active' : ''}`}
                    aria-pressed={d === jour}
                    onClick={() => setJourOuvert(d)}
                  >
                    <strong>
                      {t('J', 'D')}
                      {i + 1}
                    </strong>{' '}
                    {dateCourte(d)}
                    {rempli && <span className="itineraire-point" aria-hidden="true" />}
                  </button>
                )
              })}
            </div>
            {tropLong && (
              <p className="astuce">
                {t(
                  `Affiché : les ${MAX_JOURS} premiers jours.`,
                  `Showing the first ${MAX_JOURS} days.`,
                )}
              </p>
            )}
          </>
        )}

        {programme && !modifierDates && (
          <>
            <h2 className="itineraire-titre-jour">
              {t('Jour', 'Day')} {numero} ·{' '}
              <span className="itineraire-date">{dateLongue(jour)}</span>
            </h2>

            <h3 className="explorer-etiquette">{t('Ville', 'City')}</h3>
            <div className="choix-categories" role="group" aria-label={t('Ville', 'City')}>
              {VILLES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className={`puce-categorie${v.id === programme.ville ? ' puce-active' : ''}`}
                  aria-pressed={v.id === programme.ville}
                  onClick={() =>
                    modifierJour(jour, (j) => ({ ...j, ville: j.ville === v.id ? null : v.id }))
                  }
                >
                  {v.nom}{' '}
                  <span lang="ja" className="explorer-jp">
                    {v.mot.kanji}
                  </span>
                </button>
              ))}
            </div>

            <section className="bloc itineraire-bloc">
              <h3 className="bloc-titre">🛏️ {t('Où je dors', 'Where I sleep')}</h3>
              {programme.hebergement ? (
                <div className="itineraire-lieu">
                  <div className="itineraire-lieu-texte">
                    <span className="lieu-nom">{programme.hebergement.nom}</span>
                    {programme.hebergement.nomJaponais && (
                      <span className="lieu-jp" lang="ja">
                        {programme.hebergement.nomJaponais}
                      </span>
                    )}
                  </div>
                  <a
                    className="bouton bouton-secondaire lieu-y-aller"
                    href={lienLieuGoogle(programme.hebergement)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('Voir', 'View')}
                  </a>
                  <button
                    type="button"
                    className="itineraire-icone"
                    aria-label={t('Retirer l’hébergement', 'Remove the accommodation')}
                    onClick={() => modifierJour(jour, (j) => ({ ...j, hebergement: null }))}
                  >
                    <IconX size={20} stroke={2} />
                  </button>
                </div>
              ) : (
                <>
                  {veille?.hebergement && (
                    <button
                      type="button"
                      className="bouton bouton-secondaire bouton-large"
                      onClick={() =>
                        modifierJour(jour, (j) => ({ ...j, hebergement: veille.hebergement }))
                      }
                    >
                      {t('Même endroit que la veille :', 'Same place as the day before:')}{' '}
                      {veille.hebergement.nom}
                    </button>
                  )}
                  <a
                    className="bouton bouton-secondaire bouton-large"
                    href={versLaCarte('se-loger')}
                  >
                    <IconMap size={20} stroke={2} aria-hidden="true" />
                    {t('Choisir sur la carte', 'Choose on the map')}
                  </a>
                </>
              )}
            </section>

            <section className="bloc itineraire-bloc">
              <h3 className="bloc-titre">⛩️ {t('Ce que je veux voir', 'What I want to see')}</h3>
              {programme.lieux.length === 0 ? (
                <p className="astuce">
                  {t(
                    'Rien pour l’instant. Sur la carte, touche un lieu puis « + Ajouter à mon itinéraire ».',
                    'Nothing yet. On the map, tap a place then “+ Add to my itinerary”.',
                  )}
                </p>
              ) : (
                <ol className="itineraire-liste">
                  {programme.lieux.map((l, i) => {
                    const avant = i === 0 ? programme.hebergement : programme.lieux[i - 1]
                    return (
                      <li key={l.id}>
                        {avant && (
                          <a
                            className="itineraire-trajet"
                            href={lienTrajet(avant, l)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <IconRoute size={16} stroke={2} aria-hidden="true" />
                            {t('Trajet en transports', 'Route by public transport')}
                          </a>
                        )}
                        <div className="itineraire-lieu">
                          <span className="itineraire-numero" aria-hidden="true">
                            {i + 1}
                          </span>
                          <div className="itineraire-lieu-texte">
                            <span className="lieu-nom">
                              <span aria-hidden="true">{l.emoji}</span> {l.nom}
                            </span>
                            {l.nomJaponais && (
                              <span className="lieu-jp" lang="ja">
                                {l.nomJaponais}
                              </span>
                            )}
                            <a
                              className="itineraire-voir"
                              href={lienLieuGoogle(l)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {t('Voir dans Google Maps', 'View in Google Maps')}
                            </a>
                          </div>
                          <div className="itineraire-actions">
                            <button
                              type="button"
                              className="itineraire-icone"
                              aria-label={t('Plus tôt', 'Earlier')}
                              disabled={i === 0}
                              onClick={() => deplacer(i, -1)}
                            >
                              <IconArrowUp size={18} stroke={2} />
                            </button>
                            <button
                              type="button"
                              className="itineraire-icone"
                              aria-label={t('Plus tard', 'Later')}
                              disabled={i === programme.lieux.length - 1}
                              onClick={() => deplacer(i, 1)}
                            >
                              <IconArrowDown size={18} stroke={2} />
                            </button>
                            <button
                              type="button"
                              className="itineraire-icone"
                              aria-label={t('Retirer', 'Remove')}
                              onClick={() =>
                                modifierJour(jour, (j) => ({
                                  ...j,
                                  lieux: j.lieux.filter((x) => x.id !== l.id),
                                }))
                              }
                            >
                              <IconX size={18} stroke={2} />
                            </button>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              )}
              <a className="bouton bouton-large" href={versLaCarte('a-visiter')}>
                <IconPlus size={20} stroke={2} aria-hidden="true" />
                {t('Ajouter des lieux sur la carte', 'Add places on the map')}
              </a>
            </section>

            {pointsCarte.lieux.length > 0 && navigator.onLine && (
              <Suspense
                fallback={
                  <div className="carte-proximite carte-chargement">
                    {t('Chargement de la carte…', 'Loading the map…')}
                  </div>
                }
              >
                <CarteProximite
                  position={pointsCarte.centre}
                  lieux={pointsCarte.lieux}
                  emoji="📍"
                  etiquettes={pointsCarte.etiquettes}
                  sombre={sombre}
                  choisi={null}
                  onChoisir={() => {}}
                  sansPoint
                />
              </Suspense>
            )}

            <section className="bloc itineraire-bloc">
              <label className="champ">
                <span>📝 {t('Note du jour', 'Note for the day')}</span>
                <textarea
                  className="champ-texte"
                  rows={3}
                  value={note}
                  placeholder={t(
                    'Ex. : réserver le train, acheter des timbres…',
                    'E.g. book the train, buy stamps…',
                  )}
                  onChange={(e) => setNote(e.target.value)}
                  onBlur={() => modifierJour(jour, (j) => ({ ...j, note }))}
                />
              </label>
            </section>
          </>
        )}

        {!modifierDates && (
          <button
            type="button"
            className="bouton bouton-secondaire bouton-large"
            onClick={() => setModifierDates(true)}
          >
            <IconCalendarEvent size={20} stroke={2} aria-hidden="true" />
            {t('Changer les dates du voyage', 'Change the travel dates')}
          </button>
        )}

        <p className="verification">
          {t(
            'Ton itinéraire reste sur ce téléphone. Les trajets s’ouvrent dans Google Maps (besoin d’internet). Pas de prix : regarde-les sur les sites de réservation.',
            'Your itinerary stays on this phone. Routes open in Google Maps (needs the internet). No prices: check them on booking sites.',
          )}
        </p>
      </main>
    </>
  )
}
