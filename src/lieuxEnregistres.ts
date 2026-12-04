// Les lieux des quartiers de la « Carte interactive », enregistrés d'avance dans l'appli
// (dossier public/lieux, un fichier par quartier, créés par « npm run enregistrer-lieux »).
// Avantage : le quartier s'ouvre tout de suite, sans attendre les serveurs gratuits d'OpenStreetMap.
// Les fichiers ne sont téléchargés qu'à l'ouverture du quartier (pas gardés pour le hors ligne).

import type { LieuProche, Position } from './proximite'
import { distanceEnMetres } from './proximite'

// Format compact d'un lieu : [id, lat, lon, nom, nom japonais, options, hébergement]
// options : 1 = ouvert 24 h/24, 2 = gratuit, 4 = accessible en fauteuil
export type LieuCompact = [
  string,
  number,
  number,
  string | null,
  string | null,
  number,
  LieuProche['hebergement'],
]

export type FichierQuartier = {
  le: string // date de l'enregistrement (AAAA-MM-JJ)
  c: Record<string, LieuCompact[]> // les lieux de chaque catégorie, du plus proche au plus loin
}

export function compacter(l: LieuProche): LieuCompact {
  const options = (l.heures24 ? 1 : 0) + (l.gratuit ? 2 : 0) + (l.accessible ? 4 : 0)
  const arrondi = (x: number) => Math.round(x * 1e6) / 1e6
  return [l.id, arrondi(l.lat), arrondi(l.lon), l.nom, l.nomJaponais, options, l.hebergement]
}

function deplier(c: LieuCompact, categorie: string, depuis: Position): LieuProche {
  const [id, lat, lon, nom, nomJaponais, options, hebergement] = c
  return {
    id,
    lat,
    lon,
    nom,
    nomJaponais,
    distance: distanceEnMetres(depuis, { lat, lon }),
    heures24: (options & 1) !== 0,
    gratuit: (options & 2) !== 0,
    accessible: (options & 4) !== 0,
    hebergement,
    categorie,
  }
}

const fichiers = new Map<string, Promise<FichierQuartier | null>>()

// Le fichier d'un quartier (null s'il n'existe pas ou ne se charge pas : on cherchera en direct)
function lireFichier(idQuartier: string): Promise<FichierQuartier | null> {
  let f = fichiers.get(idQuartier)
  if (!f) {
    f = fetch(`${import.meta.env.BASE_URL}lieux/${idQuartier}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<FichierQuartier>) : null))
      .catch(() => null)
      .then((x) => {
        if (!x) fichiers.delete(idQuartier) // on réessaiera la prochaine fois
        return x
      })
    fichiers.set(idQuartier, f)
  }
  return f
}

// Les lieux enregistrés d'un quartier : une catégorie, ou plusieurs (« Tout » : les plus proches
// de chacune). Renvoie aussi la date de l'enregistrement. null : pas de fichier.
export async function lieuxDuQuartier(
  idQuartier: string,
  idsCategories: string[],
  depuis: Position,
  parCategorie: number,
): Promise<{ lieux: LieuProche[]; le: string } | null> {
  const f = await lireFichier(idQuartier)
  if (!f) return null
  // Catégorie ajoutée après l'enregistrement du fichier : on cherchera en direct
  if (idsCategories.some((id) => !(id in f.c))) return null
  const lieux = idsCategories
    .flatMap((id) => (f.c[id] ?? []).slice(0, parCategorie).map((c) => deplier(c, id, depuis)))
    .sort((a, b) => a.distance - b.distance)
  return { lieux, le: f.le }
}
