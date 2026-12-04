// Vérifie la version anglaise des fichiers de src/data :
//  - chaque liste « X_EN » a la même longueur que la liste française « X » (même ordre),
//    et c'est pareil pour les listes à l'intérieur (liens, textes…) ;
//  - chaque dictionnaire « X_EN » a les mêmes clés que le français ;
//  - aucun texte anglais vide, ni d'espace avant « : » (habitude française).
// Utilisation : npm run verifier-traductions  (à lancer après chaque modification du contenu)
// Lancé avec jiti, qui sait lire le TypeScript des fichiers de données.

import * as arrivee from '../src/data/arrivee'
import * as avantDepart from '../src/data/avantDepart'
import * as consulats from '../src/data/consulats'
import * as dossierPvt from '../src/data/dossierPvt'
import * as travail from '../src/data/travail'
import * as urgences from '../src/data/urgences'
import * as viePratique from '../src/data/viePratique'
import * as proximite from '../src/data/proximite'
import * as carte from '../src/data/carte'
import * as visas from '../src/data/visas'
import * as voyage from '../src/data/voyage'

const MODULES: Record<string, Record<string, unknown>> = {
  arrivee,
  avantDepart,
  consulats,
  dossierPvt,
  travail,
  urgences,
  viePratique,
  proximite,
  carte,
  visas,
  voyage,
}

// Quand le nom français n'est pas simplement le nom anglais sans « _EN »
const NOMS_FR: Record<string, string> = {
  LOGEMENT_EN: 'LOGEMENT',
  CONSULATS_EN: 'CONSULATS',
  DEPOT_EN: 'DEPOT',
}

// Dictionnaires dont l'anglais ne donne qu'une partie des clés (le reste garde le français)
const PARTIELS = new Set(['LIEUX_HORS_CARTE_EN'])

let erreurs = 0
let verifies = 0
const err = (m: string) => {
  erreurs++
  console.log('  ✗ ' + m)
}

// Compare la forme du français et de l'anglais (listes de même longueur, à tous les niveaux)
function comparer(fr: unknown, en: unknown, chemin: string) {
  if (Array.isArray(en)) {
    if (!Array.isArray(fr)) return err(`${chemin} : liste en anglais, pas en français`)
    if (fr.length !== en.length)
      err(`${chemin} : ${fr.length} éléments en français, ${en.length} en anglais`)
    en.forEach((x, i) => comparer(fr[i], x, `${chemin}[${i}]`))
  } else if (en && typeof en === 'object') {
    for (const [cle, val] of Object.entries(en)) {
      const frObj = fr && typeof fr === 'object' ? (fr as Record<string, unknown>)[cle] : undefined
      comparer(frObj, val, `${chemin}.${cle}`)
    }
  } else if (typeof en === 'string') {
    verifies++
    if (!en.trim()) err(`${chemin} : texte anglais vide`)
    if (/\s:(\s|$)/.test(en)) err(`${chemin} : espace avant « : » en anglais → « ${en} »`)
  }
}

for (const [nomModule, mod] of Object.entries(MODULES)) {
  for (const [nom, en] of Object.entries(mod)) {
    if (!nom.endsWith('_EN') || typeof en === 'function') continue
    const nomFr = NOMS_FR[nom] ?? nom.slice(0, -3)
    const fr = mod[nomFr]
    const chemin = `${nomModule}.${nom}`
    if (fr === undefined) {
      err(`${chemin} : pas de version française « ${nomFr} »`)
      continue
    }
    if (typeof en === 'string') {
      comparer(fr, en, chemin)
      continue
    }
    // Anglais rangé par identifiant, français en liste (parties d'Au quotidien…)
    let frComparable: unknown = fr
    if (Array.isArray(fr) && !Array.isArray(en))
      frComparable = Object.fromEntries(fr.map((x: { id: string }) => [x.id, x]))
    // Dictionnaire (consulats, parties…) : mêmes clés des deux côtés
    const estDico = (x: unknown) =>
      !!x &&
      typeof x === 'object' &&
      !Array.isArray(x) &&
      Object.values(x).every(
        (v) => (v !== null && typeof v === 'object') || typeof v === 'string',
      ) &&
      !('nom' in x || 'titre' in x || 'texte' in x)
    if (estDico(en) && estDico(frComparable) && !PARTIELS.has(nom)) {
      const cFr = Object.keys(frComparable as object)
        .sort()
        .join(',')
      const cEn = Object.keys(en as object)
        .sort()
        .join(',')
      if (cFr !== cEn) err(`${chemin} : clés différentes (fr : ${cFr} / en : ${cEn})`)
    }
    comparer(PARTIELS.has(nom) ? en : frComparable, en, chemin)
  }
}

// Mots japonais : chaque mot avec une traduction française a sa traduction anglaise
function motsSansAnglais(
  liste: { id: string; fr: string; en?: string; note?: string; noteEn?: string }[],
  ou: string,
) {
  for (const m of liste) {
    verifies++
    if (!m.en?.trim()) err(`${ou} « ${m.id} » : pas de traduction anglaise (en)`)
    if (m.note && !m.noteEn?.trim()) err(`${ou} « ${m.id} » : note sans version anglaise (noteEn)`)
  }
}
motsSansAnglais(urgences.MOTS_URGENCES, 'urgences')
motsSansAnglais(travail.MOTS_ANNONCES, 'travail')
for (const p of viePratique.PARTIES) motsSansAnglais(p.mots, `viePratique.${p.id}`)

console.log(
  erreurs === 0
    ? `✓ Traductions OK (${verifies} textes anglais vérifiés)`
    : `${erreurs} problème(s) trouvé(s)`,
)
process.exit(erreurs === 0 ? 0 : 1)
