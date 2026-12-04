// « À proximité » : chercher les lieux autour d'une position dans OpenStreetMap (API Overpass),
// calculer les distances, et préparer les liens vers Google Maps.
// Rien n'est enregistré : la position sert seulement à demander les lieux du quartier.

import type { CategorieProche } from './data/proximite'

export type Position = { lat: number; lon: number }

export type LieuProche = {
  id: string // « node/123 », unique dans OpenStreetMap
  lat: number
  lon: number
  nom: string | null // nom en lettres latines si possible, sinon le nom écrit sur place
  nomJaponais: string | null // le nom japonais, s'il est différent du premier
  distance: number // en mètres
  heures24: boolean
  gratuit: boolean
  accessible: boolean
  hebergement: 'hostel' | 'guest_house' | 'hotel' | 'apartment' | null // sorte d'hébergement
}

// Serveurs Overpass publics et gratuits : si le premier est surchargé, on essaie le suivant.
// Chacun a un délai maximum : le premier, souvent saturé, ne doit pas faire attendre trop longtemps.
const SERVEURS = [
  { url: 'https://overpass-api.de/api/interpreter', delai: 6000 },
  { url: 'https://maps.mail.ru/osm/tools/overpass/api/interpreter', delai: 25000 },
  { url: 'https://overpass.private.coffee/api/interpreter', delai: 15000 },
]

const MAX_LIEUX = 60

// Distance à vol d'oiseau entre deux points (formule de haversine), en mètres
export function distanceEnMetres(a: Position, b: Position): number {
  const R = 6371000
  const rad = (x: number) => (x * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLon = rad(b.lon - a.lon)
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

type ElementOsm = {
  type: string
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
}

function versLieu(e: ElementOsm, depuis: Position): LieuProche | null {
  const lat = e.lat ?? e.center?.lat
  const lon = e.lon ?? e.center?.lon
  if (lat === undefined || lon === undefined) return null
  const tags = e.tags ?? {}
  const local = tags.name ?? tags.brand ?? null
  const latin =
    tags['name:en'] ??
    tags['name:ja-Latn'] ??
    tags['name:ja_rm'] ??
    tags['brand:en'] ??
    (local && /^[\p{Script=Latin}\d\s\p{P}]+$/u.test(local) ? local : null)
  const nom = latin ?? local
  return {
    id: `${e.type}/${e.id}`,
    lat,
    lon,
    nom,
    nomJaponais: local && local !== nom ? local : null,
    distance: distanceEnMetres(depuis, { lat, lon }),
    heures24: tags.opening_hours === '24/7',
    gratuit: tags.fee === 'no',
    accessible: tags.wheelchair === 'yes' || tags['toilets:wheelchair'] === 'yes',
    hebergement: /^(hostel|guest_house|hotel|apartment)$/.test(tags.tourism ?? '')
      ? (tags.tourism as LieuProche['hebergement'])
      : null,
  }
}

// Mémoire des recherches de la séance : même catégorie, même quartier → pas de nouvelle requête
const dejaCherche = new Map<string, LieuProche[]>()

// Mémoire sur le téléphone (7 jours), seulement pour la « Carte interactive » : un quartier déjà
// regardé s'ouvre tout de suite, même si les serveurs gratuits sont débordés.
// Jamais pour « À proximité » : ce serait garder une trace de la position de la personne.
// Clé hors de la synchro du compte (voir CLES_SYNCHRO) : reste sur cet appareil.
const CLE_MEMOIRE = 'pvt.carte.lieux'
const DUREE_MEMOIRE = 7 * 24 * 3600 * 1000
const MAX_MEMOIRE = 40 // recherches gardées au plus (les plus anciennes partent)

type Memoire = Record<string, { quand: number; lieux: LieuProche[] }>

function lireMemoire(): Memoire {
  try {
    return JSON.parse(localStorage.getItem(CLE_MEMOIRE) ?? '{}') as Memoire
  } catch {
    return {}
  }
}

function garderEnMemoire(cle: string, lieux: LieuProche[]): void {
  try {
    const m = lireMemoire()
    m[cle] = { quand: Date.now(), lieux }
    const cles = Object.keys(m)
      .filter((c) => Date.now() - m[c].quand < DUREE_MEMOIRE)
      .sort((a, b) => m[b].quand - m[a].quand)
      .slice(0, MAX_MEMOIRE)
    localStorage.setItem(
      CLE_MEMOIRE,
      JSON.stringify(Object.fromEntries(cles.map((c) => [c, m[c]]))),
    )
  } catch {
    // stockage plein ou indisponible : tant pis, on cherchera de nouveau
  }
}

// Recherches en cours : deux demandes identiques en même temps partagent la même requête
// (les serveurs gratuits refusent une requête répétée trop vite)
const enCours = new Map<string, Promise<LieuProche[]>>()

// « garder » : vrai pour la Carte interactive (mémoire sur le téléphone, voir plus haut)
export function chercherLieux(
  categorie: CategorieProche,
  position: Position,
  garder = false,
): Promise<LieuProche[]> {
  // La position arrondie (environ 100 m) sert de clé de mémoire
  const cle = `${categorie.id}:${position.lat.toFixed(3)}:${position.lon.toFixed(3)}`
  const memoire = dejaCherche.get(cle)
  if (memoire) return Promise.resolve(memoire)
  if (garder) {
    const surLeTelephone = lireMemoire()[cle]
    if (surLeTelephone && Date.now() - surLeTelephone.quand < DUREE_MEMOIRE) {
      dejaCherche.set(cle, surLeTelephone.lieux)
      return Promise.resolve(surLeTelephone.lieux)
    }
  }
  const deja = enCours.get(cle)
  if (deja) return deja
  const promesse = demanderLieux(categorie, position, cle)
    .then((lieux) => {
      if (garder) garderEnMemoire(cle, lieux)
      return lieux
    })
    .finally(() => enCours.delete(cle))
  enCours.set(cle, promesse)
  return promesse
}

async function demanderLieux(
  categorie: CategorieProche,
  position: Position,
  cle: string,
): Promise<LieuProche[]> {
  const autour = `(around:${categorie.rayon},${position.lat.toFixed(6)},${position.lon.toFixed(6)})`
  const requete = `[out:json][timeout:20];(${categorie.filtres
    .map((f) => `${f}${autour};`)
    .join('')});out center tags 300;`

  let derniereErreur: unknown = null
  // Les serveurs gratuits refusent souvent tout de suite (trop de monde) : on refait des tours,
  // avec une petite pause, tant qu'on n'a pas dépassé 30 secondes en tout.
  const debut = Date.now()
  for (let tour = 1; Date.now() - debut < 30000; tour++) {
    if (tour > 1) await new Promise((r) => setTimeout(r, 2000))
    for (const serveur of SERVEURS) {
      if (tour > 1 && Date.now() - debut > 30000) break
      try {
        // Pas de réponse à temps : on passe au serveur suivant
        const reponse = await fetch(serveur.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'data=' + encodeURIComponent(requete),
          signal: AbortSignal.timeout(serveur.delai),
        })
        if (!reponse.ok) throw new Error(`Overpass ${reponse.status}`)
        const donnees = (await reponse.json()) as { elements?: ElementOsm[]; remark?: string }
        // Serveur débordé : il répond « OK » mais avec une erreur et sans lieux
        if (donnees.remark && /error/i.test(donnees.remark) && !donnees.elements?.length)
          throw new Error(donnees.remark)
        const vus = new Set<string>()
        const lieux = (donnees.elements ?? [])
          .map((e) => versLieu(e, position))
          .filter((l): l is LieuProche => {
            if (!l || vus.has(l.id)) return false
            vus.add(l.id)
            return true
          })
          .sort((a, b) => a.distance - b.distance)
          .slice(0, MAX_LIEUX)
        dejaCherche.set(cle, lieux)
        return lieux
      } catch (e) {
        derniereErreur = e // serveur surchargé ou réponse illisible : on essaie le suivant
      }
    }
  }
  throw derniereErreur ?? new Error('Overpass')
}

// « 120 m », « 1,2 km » (ou « 1.2 km » en anglais)
export function distanceLisible(metres: number, locale: string): string {
  if (metres < 1000) return `${Math.round(metres / 10) * 10 || 10} m`
  return `${(metres / 1000).toLocaleString(locale, { maximumFractionDigits: 1 })} km`
}

// Environ 80 m par minute à pied (on arrondit au-dessus)
export function minutesAPied(metres: number): number {
  return Math.max(1, Math.ceil(metres / 80))
}

// Itinéraire à pied dans Google Maps (l'appli s'ouvre si elle est installée). Pas de clé.
export function lienItineraire(lieu: { lat: number; lon: number }): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lieu.lat},${lieu.lon}&travelmode=walking`
}

// Un lieu précis dans Google Maps (sans itinéraire : utile quand on n'est pas sur place)
export function lienLieuGoogle(lieu: { lat: number; lon: number }): string {
  return `https://www.google.com/maps/search/?api=1&query=${lieu.lat},${lieu.lon}`
}

// Recherche d'un mot (en japonais) dans Google Maps : l'appli cherche autour de toi
export function lienRechercheGoogle(mot: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mot)}`
}
