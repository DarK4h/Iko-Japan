// Module « Carte interactive » : regarder la carte d'un quartier du Japon sans y être.
// On choisit une ville, puis un quartier : la carte s'ouvre dessus, avec les lieux
// d'une catégorie (où se loger, konbini, gares, supermarchés…) ou de toutes (« Tout »).
// On peut déplacer la carte puis « Chercher au centre de la carte ». Pas besoin de la position
// du téléphone : marche aussi depuis la France.
// Lieux : OpenStreetMap. Ceux des quartiers sont enregistrés d'avance dans l'appli (rapide,
// voir lieuxEnregistres.ts) ; ailleurs, on les demande en direct (API Overpass, plus lent).
// Fond de carte : OpenFreeMap. Gratuit, sans clé.
// Pas de prix : ils changent tout le temps, chacun regarde sur les sites.

import { IconExternalLink, IconHome, IconRefresh, IconSearch } from '@tabler/icons-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import AjouterItineraire from '../composants/AjouterItineraire'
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
import { lieuxDuQuartier } from '../lieuxEnregistres'
import { couleursModule } from '../modules'
import { lienVers, parametreEcran } from '../navigation'
import {
  chercherLieux,
  distanceLisible,
  lienLieuGoogle,
  lienRechercheGoogle,
  minutesAPied,
  TOUT_PAR_CATEGORIE,
  type LieuProche,
  type Position,
} from '../proximite'
import { themeAffiche, useTheme } from '../theme'

// La carte (bibliothèque MapLibre) n'est téléchargée qu'à l'ouverture de cet écran
const CarteProximite = lazy(() => import('../composants/CarteProximite'))

const TOUTES = [CATEGORIE_SE_LOGER, ...CATEGORIES_PROCHES]
const TOUT = 'tout' // le bouton « Tout » : toutes les catégories à la fois
// L'emoji de chaque catégorie (hors du composant : le même objet à chaque affichage,
// sinon la carte replacerait tous ses repères à chaque toucher)
const EMOJIS: Record<string, string> = Object.fromEntries(TOUTES.map((c) => [c.id, c.emoji]))

export default function EcranExplorer() {
  const theme = useTheme()
  const sombre = themeAffiche(theme) === 'sombre'
  const categories = traduire(TOUTES, [CATEGORIE_SE_LOGER_EN, ...CATEGORIES_PROCHES_EN])
  const locale = localeDates()

  // Adresse « #/explorer/kyoto:a-visiter » (depuis Mon itinéraire) : la ville et la catégorie
  const [demandeVille, demandeCategorie] = parametreEcran().split(':')
  const [idVille, setIdVille] = useState(
    VILLES.some((v) => v.id === demandeVille) ? demandeVille : VILLES[0].id,
  )
  const ville = VILLES.find((v) => v.id === idVille) ?? VILLES[0]
  const [idQuartier, setIdQuartier] = useState(ville.quartiers[0].id)
  const quartier = ville.quartiers.find((q) => q.id === idQuartier) ?? ville.quartiers[0]
  const nomQuartier = (q: typeof quartier) =>
    selonLangue(q.nom, QUARTIERS_NOMS_ANGLAIS[q.id] ?? q.nom)

  // Le point où l'on cherche : le quartier choisi, ou l'endroit où l'on a déplacé la carte
  const [point, setPoint] = useState<Position>({ lat: quartier.lat, lon: quartier.lon })
  const [idCategorie, setIdCategorie] = useState(
    TOUTES.some((c) => c.id === demandeCategorie) ? demandeCategorie : TOUT,
  )
  const estTout = idCategorie === TOUT
  const categorie = estTout ? null : (categories.find((c) => c.id === idCategorie) ?? categories[0])
  const categorieDe = (l: LieuProche) => categories.find((c) => c.id === l.categorie)
  const [dateEnregistree, setDateEnregistree] = useState<string | null>(null)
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
  }

  // Le bouton est toujours là : il lit le centre de la carte au moment du toucher.
  // (Avant, il n'apparaissait qu'après un déplacement : sur iPhone, la carte qui continue
  // de glisser après le doigt faisait rater ce moment, et le bouton ne s'affichait pas.)
  function chercherIci() {
    const centre = lireCentre.current?.()
    if (centre) setPoint(centre)
  }

  // Les lieux de la catégorie choisie (ou de toutes), autour du point
  const idQuartierChoisi = quartier.id
  const pointEstQuartier = point.lat === quartier.lat && point.lon === quartier.lon
  useEffect(() => {
    if (!enLigne) return
    let annule = false
    setChargement(true)
    setErreurLieux(false)
    setChoisi(null)
    setLieux([]) // les anciens lieux (autre quartier, autre catégorie) disparaissent
    const tout = idCategorie === TOUT
    const cats = tout ? TOUTES : TOUTES.filter((c) => c.id === idCategorie)
    async function charger(): Promise<LieuProche[]> {
      // Sur le quartier lui-même : les lieux enregistrés d'avance (tout de suite)
      if (pointEstQuartier) {
        const r = await lieuxDuQuartier(
          idQuartierChoisi,
          cats.map((c) => c.id),
          point,
          tout ? TOUT_PAR_CATEGORIE : 60,
        )
        if (r) {
          setDateEnregistree(r.le)
          return r.lieux
        }
      }
      // Ailleurs (carte déplacée), ou fichier absent : en direct
      setDateEnregistree(null)
      return chercherLieux(tout ? cats : cats[0], point, true)
    }
    charger()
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
  }, [point, idCategorie, enLigne, essai, pointEstQuartier, idQuartierChoisi])

  const lieuChoisi = lieux.find((l) => l.id === choisi) ?? null
  const nomDe = (l: LieuProche) => l.nom ?? categorieDe(l)?.unLieu ?? ''
  // Le nom japonais du quartier, pour les recherches dans Google Maps (« シェアハウス 新宿 »)
  const quartierJp = quartier.mot.kanji ?? quartier.mot.kana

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
    if (estTout) d.push(categorieDe(l)?.unLieu ?? '')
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
                emoji={categorie?.emoji ?? '📍'}
                emojis={EMOJIS}
                sombre={sombre}
                choisi={choisi}
                onChoisir={setChoisi}
                epingle
                lireCentre={lireCentre}
              />
            </Suspense>

            <button
              type="button"
              className="bouton bouton-secondaire bouton-large explorer-chercher-ici"
              onClick={chercherIci}
              disabled={chargement}
            >
              <IconSearch size={20} stroke={2} aria-hidden="true" />
              {t('Chercher au centre de la carte', 'Search the centre of the map')}
            </button>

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
                  href={lienLieuGoogle(lieuChoisi)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('Voir', 'View')}
                </a>
              </div>
            )}
            {lieuChoisi && (
              <AjouterItineraire
                key={lieuChoisi.id}
                lieu={{
                  id: lieuChoisi.id,
                  nom: nomDe(lieuChoisi),
                  nomJaponais: lieuChoisi.nomJaponais,
                  lat: lieuChoisi.lat,
                  lon: lieuChoisi.lon,
                  emoji: EMOJIS[lieuChoisi.categorie] ?? '📍',
                }}
                estHebergement={lieuChoisi.categorie === CATEGORIE_SE_LOGER.id}
                ville={idVille}
              />
            )}

            <p className="proximite-compte explorer-compte" role="status">
              {chargement
                ? t(
                    'Je cherche dans le quartier… (parfois jusqu’à 30 secondes)',
                    'Searching the area… (sometimes up to 30 seconds)',
                  )
                : erreurLieux
                  ? t(
                      'Les serveurs des lieux sont occupés. Réessaie dans un instant.',
                      'The places servers are busy. Try again in a moment.',
                    )
                  : lieux.length === 0
                    ? t('Aucun lieu trouvé autour du point.', 'Nothing found around the pin.')
                    : `${lieux.length} ${t('lieux autour du point', 'places around the pin')}${estTout ? ` · ${t('les plus proches de chaque catégorie', 'the nearest of each category')}` : ''}`}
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

        {categorie && idCategorie !== CATEGORIE_SE_LOGER.id && (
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
          {dateEnregistree &&
            ' ' +
              t('Lieux de ce quartier enregistrés le', 'Places in this area saved on') +
              ' ' +
              new Date(dateEnregistree + 'T12:00:00').toLocaleDateString(locale, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              }) +
              '.'}
        </p>
      </main>
    </>
  )
}
