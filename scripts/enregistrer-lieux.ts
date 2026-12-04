// Enregistre d'avance les lieux des quartiers de la « Carte interactive » (public/lieux/<quartier>.json),
// pour qu'ils s'ouvrent tout de suite dans l'appli, sans attendre les serveurs gratuits.
// Une seule grosse requête par quartier (toutes les catégories), puis chaque lieu est rangé
// dans sa catégorie (même code que l'appli : src/proximite.ts).
//
// Utilisation :
//   npm run enregistrer-lieux             -> seulement les quartiers qui n'ont pas encore de fichier
//   npm run enregistrer-lieux -- --tout   -> tous les quartiers (mise à jour)
//   npm run enregistrer-lieux -- gion     -> seulement ce quartier
// Les serveurs gratuits sont parfois débordés : relancer simplement plus tard, il reprend où il en était.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { CATEGORIE_SE_LOGER, VILLES } from '../src/data/carte'
import { CATEGORIES_PROCHES } from '../src/data/proximite'
import { compacter, type FichierQuartier } from '../src/lieuxEnregistres'
import { interrogerOverpass, rangerLieux, requeteOverpass } from '../src/proximite'

const DOSSIER = 'public/lieux'
const RAYON_MAX = 1000 // en mètres, pour garder des fichiers légers
const PAR_CATEGORIE = 60

const args = process.argv.slice(2)
const tout = args.includes('--tout')
const choisis = args.filter((a) => !a.startsWith('--'))
const categories = [CATEGORIE_SE_LOGER, ...CATEGORIES_PROCHES]
const aujourdhui = new Date().toISOString().slice(0, 10)

mkdirSync(DOSSIER, { recursive: true })
let ratés = 0

for (const ville of VILLES) {
  for (const q of ville.quartiers) {
    const fichier = `${DOSSIER}/${q.id}.json`
    if (choisis.length ? !choisis.includes(q.id) : !tout && existsSync(fichier)) continue
    const point = { lat: q.lat, lon: q.lon }
    const debut = Date.now()
    try {
      const elements = await interrogerOverpass(
        requeteOverpass(categories, point, RAYON_MAX, 20000),
        180000,
        90000,
      )
      const ranges = rangerLieux(elements, categories, point, PAR_CATEGORIE)
      const contenu: FichierQuartier = {
        le: aujourdhui,
        c: Object.fromEntries(Object.entries(ranges).map(([id, l]) => [id, l.map(compacter)])),
      }
      const texte = JSON.stringify(contenu)
      writeFileSync(fichier, texte)
      const resume = Object.entries(ranges)
        .map(([id, l]) => `${id} ${l.length}`)
        .join(', ')
      console.log(
        `✓ ${ville.nom} / ${q.nom} : ${Math.round(texte.length / 1024)} Ko en ${Math.round((Date.now() - debut) / 1000)} s (${resume})`,
      )
    } catch (e) {
      ratés++
      console.log(`✗ ${ville.nom} / ${q.nom} : ${String(e)} (relance plus tard)`)
    }
    await new Promise((r) => setTimeout(r, 3000)) // on laisse souffler les serveurs gratuits
  }
}

console.log(ratés ? `${ratés} quartier(s) à refaire.` : 'Tous les quartiers sont enregistrés ✔')
