// Module « À proximité » : après accord, la position du téléphone, une mini-carte et les lieux
// autour de soi (konbini, toilettes, casiers, restaurants…), du plus proche au plus loin,
// avec un bouton « Y aller » (itinéraire à pied dans Google Maps).
// Lieux : OpenStreetMap (API Overpass). Fond de carte : OpenFreeMap. Gratuit, sans clé.
// La position n'est jamais enregistrée (ni sur le téléphone, ni dans le compte).
// Besoin d'internet ; le téléphone ne donne la position qu'aux sites en https.

import { IconCurrentLocation, IconExternalLink, IconMapPin, IconRefresh } from '@tabler/icons-react'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import EnTete from '../composants/EnTete'
import {
  CATEGORIES_PROCHES,
  CATEGORIES_PROCHES_EN,
  PROXIMITE_VERIFIE_LE,
  PROXIMITE_VERIFIE_LE_EN,
} from '../data/proximite'
import { localeDates, t, traduire } from '../langue'
import { couleursModule } from '../modules'
import {
  chercherLieux,
  distanceLisible,
  lienItineraire,
  lienRechercheGoogle,
  minutesAPied,
  type LieuProche,
  type Position,
} from '../proximite'
import { themeAffiche, useTheme } from '../theme'

// La carte (bibliothèque MapLibre) n'est téléchargée qu'à l'ouverture de cet écran
const CarteProximite = lazy(() => import('../composants/CarteProximite'))

const TOUT = 'tout' // le bouton « Tout » : toutes les catégories à la fois (moins loin)
// L'emoji de chaque catégorie (même objet à chaque affichage : la carte ne refait pas ses repères)
const EMOJIS: Record<string, string> = Object.fromEntries(
  CATEGORIES_PROCHES.map((c) => [c.id, c.emoji]),
)

type EtatPosition = 'attente' | 'recherche' | 'ok' | 'refusee' | 'impossible'

export default function EcranProximite() {
  const theme = useTheme()
  const sombre = themeAffiche(theme) === 'sombre'
  const categories = traduire(CATEGORIES_PROCHES, CATEGORIES_PROCHES_EN)
  const [etat, setEtat] = useState<EtatPosition>('attente')
  const [position, setPosition] = useState<Position | null>(null)
  const [idCategorie, setIdCategorie] = useState('konbini')
  const [lieux, setLieux] = useState<LieuProche[]>([])
  const [chargement, setChargement] = useState(false)
  const [erreurLieux, setErreurLieux] = useState(false)
  const [choisi, setChoisi] = useState<string | null>(null)
  const [enLigne, setEnLigne] = useState(navigator.onLine)
  const estTout = idCategorie === TOUT
  const categorie = estTout ? null : (categories.find((c) => c.id === idCategorie) ?? categories[0])
  const categorieDe = (l: LieuProche) => categories.find((c) => c.id === l.categorie)
  const locale = localeDates()

  useEffect(() => {
    const suivre = () => setEnLigne(navigator.onLine)
    window.addEventListener('online', suivre)
    window.addEventListener('offline', suivre)
    return () => {
      window.removeEventListener('online', suivre)
      window.removeEventListener('offline', suivre)
    }
  }, [])

  const localiser = useCallback(() => {
    if (!('geolocation' in navigator) || !window.isSecureContext) {
      setEtat('impossible')
      return
    }
    setEtat('recherche')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPosition({ lat: p.coords.latitude, lon: p.coords.longitude })
        setEtat('ok')
      },
      (e) => setEtat(e.code === e.PERMISSION_DENIED ? 'refusee' : 'impossible'),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 },
    )
  }, [])

  // Position déjà autorisée une autre fois : on la demande tout de suite (sans nouvelle question)
  useEffect(() => {
    navigator.permissions
      ?.query({ name: 'geolocation' })
      .then((p) => {
        if (p.state === 'granted') localiser()
      })
      .catch(() => {})
  }, [localiser])

  // Les lieux de la catégorie choisie, autour de la position
  useEffect(() => {
    if (!position || !enLigne) return
    let annule = false
    setChargement(true)
    setErreurLieux(false)
    setChoisi(null)
    setLieux([]) // les anciens lieux (autre quartier, autre catégorie) disparaissent
    const cat =
      idCategorie === TOUT
        ? CATEGORIES_PROCHES
        : CATEGORIES_PROCHES.find((c) => c.id === idCategorie)!
    chercherLieux(cat, position)
      .then((l) => !annule && setLieux(l))
      .catch(() => {
        if (annule) return
        setLieux([])
        setErreurLieux(true)
      })
      .finally(() => !annule && setChargement(false))
    return () => {
      annule = true
    }
  }, [position, idCategorie, enLigne])

  const lieuChoisi = lieux.find((l) => l.id === choisi) ?? null
  const nomDe = (l: LieuProche) => l.nom ?? categorieDe(l)?.unLieu ?? ''

  function details(l: LieuProche): string {
    const d = [
      ...(estTout ? [categorieDe(l)?.unLieu ?? ''] : []),
      `${distanceLisible(l.distance, locale)} · ${minutesAPied(l.distance)} min ${t('à pied', 'on foot')}`,
    ]
    if (l.heures24) d.push(t('24 h/24', 'Open 24/7'))
    if (l.gratuit) d.push(t('Gratuit', 'Free'))
    if (l.accessible) d.push(t('Accessible en fauteuil', 'Wheelchair accessible'))
    return d.join(' · ')
  }

  return (
    <>
      <EnTete titre={t('À proximité', 'Nearby')} retour="accueil" module="proximite" />
      <main className="contenu" style={couleursModule('proximite')}>
        <p className="intro">
          {t(
            'Les konbini, toilettes, casiers, restaurants… autour de toi, du plus proche au plus loin.',
            'Konbini, toilets, lockers, restaurants… around you, nearest first.',
          )}
        </p>

        {!enLigne && (
          <p className="alerte" role="status">
            {t(
              'Pas d’internet : la carte et les lieux ont besoin d’une connexion.',
              'No internet: the map and places need a connection.',
            )}
          </p>
        )}

        {etat !== 'ok' && (
          <section className="bloc proximite-accueil">
            <IconCurrentLocation className="proximite-grande-icone" size={44} stroke={1.6} />
            {etat === 'refusee' ? (
              <>
                <p>
                  {t(
                    'Ta position est bloquée. Sur iPhone : Réglages → Confidentialité et sécurité → Service de localisation → Sites web Safari → « Lorsque l’app est active ». Puis réessaie.',
                    'Your location is blocked. On iPhone: Settings → Privacy & Security → Location Services → Safari Websites → “While Using the App”. Then try again.',
                  )}
                </p>
                <button type="button" className="bouton bouton-large" onClick={localiser}>
                  {t('Réessayer', 'Try again')}
                </button>
              </>
            ) : etat === 'impossible' ? (
              <>
                <p>
                  {t(
                    'Impossible de trouver ta position ici. Vérifie que la localisation est activée, ou ouvre l’appli depuis son adresse en ligne (https).',
                    'Your location can’t be found here. Check that location is turned on, or open the app from its online address (https).',
                  )}
                </p>
                <button type="button" className="bouton bouton-large" onClick={localiser}>
                  {t('Réessayer', 'Try again')}
                </button>
              </>
            ) : (
              <>
                <p>
                  {t(
                    'Pour voir ce qu’il y a autour de toi, l’appli a besoin de ta position. Elle reste sur ton téléphone : elle sert seulement à charger la carte de ton quartier, et n’est jamais enregistrée.',
                    'To see what’s around you, the app needs your location. It stays on your phone: it’s only used to load the map of your area, and is never saved.',
                  )}
                </p>
                <button
                  type="button"
                  className="bouton bouton-large"
                  onClick={localiser}
                  disabled={etat === 'recherche'}
                >
                  <IconMapPin size={22} stroke={2} aria-hidden="true" />
                  {etat === 'recherche'
                    ? t('Je cherche ta position…', 'Finding your location…')
                    : t('Activer ma position', 'Use my location')}
                </button>
              </>
            )}
          </section>
        )}

        <div className="choix-categories" role="group" aria-label={t('Catégories', 'Categories')}>
          {[{ id: TOUT, emoji: '✨', nom: t('Tout', 'Everything') }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              className={`puce-categorie${c.id === idCategorie ? ' puce-active' : ''}`}
              aria-pressed={c.id === idCategorie}
              onClick={() => setIdCategorie(c.id)}
            >
              <span aria-hidden="true">{c.emoji}</span> {c.nom}
            </button>
          ))}
        </div>

        {etat === 'ok' && position && enLigne && (
          <>
            <Suspense
              fallback={
                <div className="carte-proximite carte-chargement">
                  {t('Chargement de la carte…', 'Loading the map…')}
                </div>
              }
            >
              <CarteProximite
                position={position}
                lieux={lieux}
                emoji={categorie?.emoji ?? '📍'}
                emojis={EMOJIS}
                sombre={sombre}
                choisi={choisi}
                onChoisir={setChoisi}
              />
            </Suspense>

            {lieuChoisi && (
              <div className="lieu-choisi">
                <div>
                  <p className="lieu-nom">
                    <span aria-hidden="true">{EMOJIS[lieuChoisi.categorie]}</span>{' '}
                    {nomDe(lieuChoisi)}
                  </p>
                  {lieuChoisi.nomJaponais && (
                    <p className="lieu-jp" lang="ja">
                      {lieuChoisi.nomJaponais}
                    </p>
                  )}
                  <p className="lieu-details">{details(lieuChoisi)}</p>
                </div>
                <a
                  className="bouton lieu-y-aller"
                  href={lienItineraire(lieuChoisi)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('Y aller', 'Go')}
                </a>
              </div>
            )}

            <div className="proximite-barre">
              <p className="proximite-compte" role="status">
                {chargement
                  ? t(
                      'Je cherche autour de toi… (parfois jusqu’à 20 secondes)',
                      'Searching around you… (sometimes up to 20 seconds)',
                    )
                  : erreurLieux
                    ? t(
                        'Les serveurs des lieux sont occupés. Réessaie dans un instant.',
                        'The places servers are busy. Try again in a moment.',
                      )
                    : lieux.length === 0
                      ? t(
                          `Aucun lieu trouvé à moins de ${distanceLisible(categorie?.rayon ?? 600, locale)}.`,
                          `Nothing found within ${distanceLisible(categorie?.rayon ?? 600, locale)}.`,
                        )
                      : `${lieux.length} ${t('lieux', 'places')} · ${t('moins de', 'within')} ${distanceLisible(categorie?.rayon ?? 600, locale)}`}
              </p>
              <button
                type="button"
                className="bouton bouton-secondaire proximite-actualiser"
                onClick={localiser}
                aria-label={t('Actualiser ma position', 'Refresh my location')}
              >
                <IconRefresh size={20} stroke={2} aria-hidden="true" />
              </button>
            </div>

            {lieux.length > 0 && (
              <ul className="lieux-proches">
                {lieux.map((l) => (
                  <li
                    key={l.id}
                    className={`lieu-proche${l.id === choisi ? ' lieu-proche-choisi' : ''}`}
                  >
                    <button
                      type="button"
                      className="lieu-proche-infos"
                      onClick={() => setChoisi(l.id)}
                    >
                      <span className="lieu-nom">
                        {estTout && <span aria-hidden="true">{EMOJIS[l.categorie]} </span>}
                        {nomDe(l)}
                      </span>
                      {l.nomJaponais && (
                        <span className="lieu-jp" lang="ja">
                          {l.nomJaponais}
                        </span>
                      )}
                      <span className="lieu-details">{details(l)}</span>
                    </button>
                    <a
                      className="bouton bouton-secondaire lieu-y-aller"
                      href={lienItineraire(l)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('Y aller', 'Go')}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {categorie && (
          <section className="bloc">
            <h2 className="bloc-titre">{t('Pas trouvé ?', 'Not found?')}</h2>
            <p className="astuce">
              {t(
                'Tous les lieux ne sont pas encore sur la carte libre (surtout les casiers). Google Maps en connaît souvent plus : cherche ce mot japonais.',
                'Not every place is on the open map yet (especially lockers). Google Maps often knows more: search for this Japanese word.',
              )}
            </p>
            <a
              className="bouton bouton-secondaire bouton-large"
              href={lienRechercheGoogle(categorie.mot.kanji ?? categorie.mot.kana)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* Un seul bloc de texte : le bouton passe à la ligne entre les mots, pas au milieu */}
              <span>
                <span lang="ja" className="proximite-mot">
                  {categorie.mot.kanji ?? categorie.mot.kana}
                </span>{' '}
                <span className="proximite-romaji">({categorie.mot.romaji})</span>{' '}
                {t('dans Google Maps', 'in Google Maps')}
              </span>
              <IconExternalLink size={18} stroke={2} aria-hidden="true" />
            </a>
            {(idCategorie === 'restaurants' || idCategorie === 'cafes') && (
              <>
                <p className="astuce proximite-tabelog">
                  {t(
                    'Pour les avis et les notes des restaurants, la référence au Japon est Tabelog (en anglais).',
                    'For restaurant reviews and ratings, the go-to site in Japan is Tabelog (in English).',
                  )}
                </p>
                <a
                  className="bouton bouton-secondaire bouton-large"
                  href="https://tabelog.com/en/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('Ouvrir Tabelog', 'Open Tabelog')}
                  <IconExternalLink size={18} stroke={2} aria-hidden="true" />
                </a>
              </>
            )}
          </section>
        )}

        <p className="verification">
          {t(
            `Lieux : © contributeurs OpenStreetMap (données libres, mises à jour par ses utilisateurs : il peut en manquer). Carte : OpenFreeMap. Vérifié le ${PROXIMITE_VERIFIE_LE}. Besoin d’internet.`,
            `Places: © OpenStreetMap contributors (open data, updated by its users: some may be missing). Map: OpenFreeMap. Checked on ${PROXIMITE_VERIFIE_LE_EN}. Needs the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
