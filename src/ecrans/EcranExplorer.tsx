// Module « Carte interactive » : regarder la carte d'un quartier du Japon sans y être.
// On choisit une ville, puis un quartier : la carte s'ouvre dessus, avec les lieux
// d'une catégorie (où se loger, konbini, gares, supermarchés…). On peut déplacer la carte
// puis « Chercher ici ». Pas besoin de la position du téléphone : marche aussi depuis la France.
// Lieux : OpenStreetMap (API Overpass). Fond de carte : OpenFreeMap. Gratuit, sans clé.
// Pas de prix : ils changent tout le temps, chacun regarde sur les sites.

import { IconExternalLink, IconHome, IconRefresh, IconSearch } from '@tabler/icons-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import EnTete from '../composants/EnTete'
import {
  CARTE_VERIFIE_LE,
  CARTE_VERIFIE_LE_EN,
  CATEGORIE_SE_LOGER,
  CATEGORIE_SE_LOGER_EN,
  MOT_SHARE_HOUSE,
  QUARTIERS_NOMS_ANGLAIS,
  VILLES,
} from '../data/carte'
import { CATEGORIES_PROCHES, CATEGORIES_PROCHES_EN } from '../data/proximite'
import { localeDates, selonLangue, t, traduire } from '../langue'
import { couleursModule } from '../modules'
import { lienVers } from '../navigation'
import {
  chercherLieux,
  distanceEnMetres,
  distanceLisible,
  lienLieuGoogle,
  lienRechercheGoogle,
  minutesAPied,
  type LieuProche,
  type Position,
} from '../proximite'
import { themeAffiche, useTheme } from '../theme'

// La carte (bibliothèque MapLibre) n'est téléchargée qu'à l'ouverture de cet écran
const CarteProximite = lazy(() => import('../composants/CarteProximite'))

const TOUTES = [CATEGORIE_SE_LOGER, ...CATEGORIES_PROCHES]

// Au-delà de cette distance (en mètres) du point cherché, on propose « Chercher ici »
const DEPLACEMENT_MIN = 300

export default function EcranExplorer() {
  const theme = useTheme()
  const sombre = themeAffiche(theme) === 'sombre'
  const categories = traduire(TOUTES, [CATEGORIE_SE_LOGER_EN, ...CATEGORIES_PROCHES_EN])
  const locale = localeDates()

  const [idVille, setIdVille] = useState(VILLES[0].id)
  const ville = VILLES.find((v) => v.id === idVille) ?? VILLES[0]
  const [idQuartier, setIdQuartier] = useState(ville.quartiers[0].id)
  const quartier = ville.quartiers.find((q) => q.id === idQuartier) ?? ville.quartiers[0]
  const nomQuartier = (q: typeof quartier) =>
    selonLangue(q.nom, QUARTIERS_NOMS_ANGLAIS[q.id] ?? q.nom)

  // Le point où l'on cherche : le quartier choisi, ou l'endroit où l'on a déplacé la carte
  const [point, setPoint] = useState<Position>({ lat: quartier.lat, lon: quartier.lon })
  const [centreCarte, setCentreCarte] = useState<Position | null>(null)
  const [idCategorie, setIdCategorie] = useState(CATEGORIE_SE_LOGER.id)
  const categorie = categories.find((c) => c.id === idCategorie) ?? categories[0]
  const [lieux, setLieux] = useState<LieuProche[]>([])
  const [chargement, setChargement] = useState(false)
  const [erreurLieux, setErreurLieux] = useState(false)
  const [choisi, setChoisi] = useState<string | null>(null)
  const [enLigne, setEnLigne] = useState(navigator.onLine)
  const lireCentre = useRef<(() => Position) | null>(null) // le centre de la carte, à la demande
  const [essai, setEssai] = useState(0) // « Réessayer » relance la recherche

  useEffect(() => {
    const suivre = () => setEnLigne(navigator.onLine)
    window.addEventListener('online', suivre)
    window.addEventListener('offline', suivre)
    return () => {
      window.removeEventListener('online', suivre)
      window.removeEventListener('offline', suivre)
    }
  }, [])

  function choisirVille(id: string) {
    const v = VILLES.find((x) => x.id === id)!
    setIdVille(id)
    choisirQuartier(v.quartiers[0].id, v)
  }

  function choisirQuartier(id: string, v = ville) {
    const q = v.quartiers.find((x) => x.id === id)!
    setIdQuartier(id)
    setPoint({ lat: q.lat, lon: q.lon })
    setCentreCarte(null)
  }

  function chercherIci() {
    // Le centre au moment du toucher (la carte a pu encore glisser après le doigt)
    const centre = lireCentre.current?.() ?? centreCarte
    if (!centre) return
    setPoint(centre)
    setCentreCarte(null)
  }

  // Les lieux de la catégorie choisie, autour du point
  useEffect(() => {
    if (!enLigne) return
    let annule = false
    setChargement(true)
    setErreurLieux(false)
    setChoisi(null)
    setLieux([]) // les anciens lieux (autre quartier, autre catégorie) disparaissent
    const cat = TOUTES.find((c) => c.id === idCategorie)!
    chercherLieux(cat, point)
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
  }, [point, idCategorie, enLigne, essai])

  const deplace = centreCarte !== null && distanceEnMetres(point, centreCarte) > DEPLACEMENT_MIN
  const lieuChoisi = lieux.find((l) => l.id === choisi) ?? null
  const nomDe = (l: LieuProche) => l.nom ?? categorie.unLieu
  // Le nom japonais du quartier, pour les recherches dans Google Maps (« シェアハウス 新宿 »)
  const quartierJp = quartier.mot.kanji ?? quartier.mot.kana
  const pointEstQuartier = point.lat === quartier.lat && point.lon === quartier.lon

  function sorteHebergement(l: LieuProche): string | null {
    switch (l.hebergement) {
      case 'hostel':
        return t('Auberge de jeunesse', 'Hostel')
      case 'guest_house':
        return t('Guesthouse', 'Guesthouse')
      case 'hotel':
        return t('Hôtel', 'Hotel')
      case 'apartment':
        return t('Appartement meublé', 'Serviced apartment')
      default:
        return null
    }
  }

  function details(l: LieuProche): string {
    const d: string[] = []
    const sorte = sorteHebergement(l)
    if (sorte) d.push(sorte)
    d.push(
      `${distanceLisible(l.distance, locale)} ${t('du point', 'from the pin')} · ${minutesAPied(l.distance)} min ${t('à pied', 'on foot')}`,
    )
    if (l.heures24) d.push(t('24 h/24', 'Open 24/7'))
    if (l.gratuit) d.push(t('Gratuit', 'Free'))
    if (l.accessible) d.push(t('Accessible en fauteuil', 'Wheelchair accessible'))
    return d.join(' · ')
  }

  return (
    <>
      <EnTete
        titre={t('Carte interactive', 'Interactive map')}
        retour="accueil"
        module="explorer"
      />
      <main className="contenu" style={couleursModule('explorer')}>
        <p className="intro">
          {t(
            'Choisis une ville et un quartier pour voir où se loger, les gares, les konbini… Pas besoin d’être sur place.',
            'Pick a city and a neighbourhood to see places to stay, stations, konbini… No need to be there.',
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

        <h2 className="explorer-etiquette">{t('Ville', 'City')}</h2>
        <div className="choix-categories" role="group" aria-label={t('Ville', 'City')}>
          {VILLES.map((v) => (
            <button
              key={v.id}
              type="button"
              className={`puce-categorie${v.id === idVille ? ' puce-active' : ''}`}
              aria-pressed={v.id === idVille}
              onClick={() => choisirVille(v.id)}
            >
              {v.nom}{' '}
              <span lang="ja" className="explorer-jp">
                {v.mot.kanji}
              </span>
            </button>
          ))}
        </div>

        <h2 className="explorer-etiquette">{t('Quartier', 'Neighbourhood')}</h2>
        <div className="choix-categories" role="group" aria-label={t('Quartier', 'Neighbourhood')}>
          {ville.quartiers.map((q) => (
            <button
              key={q.id}
              type="button"
              className={`puce-categorie${q.id === idQuartier ? ' puce-active' : ''}`}
              aria-pressed={q.id === idQuartier}
              onClick={() => choisirQuartier(q.id)}
            >
              {nomQuartier(q)}
            </button>
          ))}
        </div>

        <p className="explorer-quartier">
          <span lang="ja" className="explorer-quartier-jp">
            {quartierJp}
          </span>
          {quartier.mot.kanji && (
            <span lang="ja" className="explorer-quartier-kana">
              {quartier.mot.kana}
            </span>
          )}
          <span>· {nomQuartier(quartier)}</span>
        </p>

        <h2 className="explorer-etiquette">{t('Je cherche', 'I’m looking for')}</h2>
        <div className="choix-categories" role="group" aria-label={t('Catégories', 'Categories')}>
          {categories.map((c) => (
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

        {enLigne && (
          <>
            <Suspense
              fallback={
                <div className="carte-proximite carte-chargement">
                  {t('Chargement de la carte…', 'Loading the map…')}
                </div>
              }
            >
              <CarteProximite
                position={point}
                lieux={lieux}
                emoji={categorie.emoji}
                sombre={sombre}
                choisi={choisi}
                onChoisir={setChoisi}
                epingle
                onDeplacer={setCentreCarte}
                lireCentre={lireCentre}
              />
            </Suspense>

            {deplace && (
              <button
                type="button"
                className="bouton bouton-large explorer-chercher-ici"
                onClick={chercherIci}
              >
                <IconSearch size={20} stroke={2} aria-hidden="true" />
                {t('Chercher ici', 'Search here')}
              </button>
            )}

            {lieuChoisi && (
              <div className="lieu-choisi">
                <div>
                  <p className="lieu-nom">
                    <span aria-hidden="true">{categorie.emoji}</span> {nomDe(lieuChoisi)}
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
                  href={lienLieuGoogle(lieuChoisi)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('Voir', 'View')}
                </a>
              </div>
            )}

            <p className="proximite-compte explorer-compte" role="status">
              {chargement
                ? t(
                    'Je cherche dans le quartier… (parfois jusqu’à 20 secondes)',
                    'Searching the area… (sometimes up to 20 seconds)',
                  )
                : erreurLieux
                  ? t(
                      'Les serveurs des lieux sont occupés. Réessaie dans un instant.',
                      'The places servers are busy. Try again in a moment.',
                    )
                  : lieux.length === 0
                    ? t(
                        `Aucun lieu trouvé à moins de ${distanceLisible(categorie.rayon, locale)} du point.`,
                        `Nothing found within ${distanceLisible(categorie.rayon, locale)} of the pin.`,
                      )
                    : `${lieux.length} ${t('lieux', 'places')} · ${t('moins de', 'within')} ${distanceLisible(categorie.rayon, locale)} ${t('du point', 'of the pin')}`}
            </p>

            {erreurLieux && !chargement && (
              <button
                type="button"
                className="bouton bouton-secondaire bouton-large"
                onClick={() => setEssai((n) => n + 1)}
              >
                <IconRefresh size={20} stroke={2} aria-hidden="true" />
                {t('Réessayer', 'Try again')}
              </button>
            )}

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
                      <span className="lieu-nom">{nomDe(l)}</span>
                      {l.nomJaponais && (
                        <span className="lieu-jp" lang="ja">
                          {l.nomJaponais}
                        </span>
                      )}
                      <span className="lieu-details">{details(l)}</span>
                    </button>
                    <a
                      className="bouton bouton-secondaire lieu-y-aller"
                      href={lienLieuGoogle(l)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('Voir', 'View')}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {idCategorie === CATEGORIE_SE_LOGER.id && (
          <section className="bloc">
            <h2 className="bloc-titre">{t('Et les share houses ?', 'What about share houses?')}</h2>
            <p className="astuce">
              {t(
                'Les share houses (colocations meublées, très courantes en PVT) ne sont presque jamais sur la carte. Cherche-les dans Google Maps ou sur les sites spécialisés. Pas de prix ici : ils changent tout le temps.',
                'Share houses (furnished flatshares, very common on a working holiday) are almost never on the map. Look for them in Google Maps or on dedicated sites. No prices here: they change all the time.',
              )}
            </p>
            <a
              className="bouton bouton-secondaire bouton-large"
              href={lienRechercheGoogle(`${MOT_SHARE_HOUSE.kana} ${quartierJp}`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <span lang="ja" className="proximite-mot">
                  {MOT_SHARE_HOUSE.kana} {quartierJp}
                </span>{' '}
                {t('dans Google Maps', 'in Google Maps')}
              </span>
              <IconExternalLink size={18} stroke={2} aria-hidden="true" />
            </a>
            <a className="bouton bouton-secondaire bouton-large" href={lienVers('logement')}>
              <IconHome size={20} stroke={2} aria-hidden="true" />
              {t('Les sites de share houses', 'Share house websites')}
            </a>
          </section>
        )}

        {idCategorie !== CATEGORIE_SE_LOGER.id && (
          <section className="bloc">
            <h2 className="bloc-titre">{t('Pas trouvé ?', 'Not found?')}</h2>
            <p className="astuce">
              {t(
                'Tous les lieux ne sont pas encore sur la carte libre. Google Maps en connaît souvent plus : cherche ce mot japonais dans le quartier.',
                'Not every place is on the open map yet. Google Maps often knows more: search for this Japanese word in the area.',
              )}
            </p>
            <a
              className="bouton bouton-secondaire bouton-large"
              href={lienRechercheGoogle(
                `${categorie.mot.kanji ?? categorie.mot.kana}${pointEstQuartier ? ' ' + quartierJp : ''}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <span lang="ja" className="proximite-mot">
                  {categorie.mot.kanji ?? categorie.mot.kana}
                </span>{' '}
                <span className="proximite-romaji">({categorie.mot.romaji})</span>{' '}
                {t('dans Google Maps', 'in Google Maps')}
              </span>
              <IconExternalLink size={18} stroke={2} aria-hidden="true" />
            </a>
          </section>
        )}

        <p className="verification">
          {t(
            `Lieux : © contributeurs OpenStreetMap (données libres, mises à jour par ses utilisateurs : il peut en manquer). Carte : OpenFreeMap. Vérifié le ${CARTE_VERIFIE_LE}. Besoin d’internet.`,
            `Places: © OpenStreetMap contributors (open data, updated by its users: some may be missing). Map: OpenFreeMap. Checked on ${CARTE_VERIFIE_LE_EN}. Needs the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
