// Progression des kana, enregistrée sur le téléphone (localStorage).
// Envoyée en ligne seulement si on a un compte (voir compte/synchro.ts).

import { noterActivite } from './activite'
import { signalerModification } from './compte/modifications'
import { KANA_PAR_ID, ORDRE_APPRENTISSAGE } from './kana'
import { estDue, meilleureCarte, nouvelleCarte, reviser, type Carte } from './srs'
import { dateDuJour } from './temps'

// Nombre maximum de kana à réviser en une fois (les plus en retard d'abord)
const REVISIONS_MAX = 30

export type ParJour = 2 | 3 | 5
export const CHOIX_PAR_JOUR: ParJour[] = [2, 3, 5]

export type ProgressionKana = {
  version: 1
  appris: string[] // kana déjà appris (dans l'ordre)
  parJour: ParJour // nombre de nouveaux kana par jour
  jour: string // jour du lot en cours, ex. « 2026-12-02 »
  lot: string[] // les nouveaux kana du lot en cours
  lotTermine: boolean // true quand le lot du jour est fini
  cartes: Record<string, Carte> // répétition espacée : quand revoir chaque kana appris
  // Kana remis en « je ne connais pas » (Réglages → Connaissances). Sert à la synchro :
  // sans cette liste, l'autre appareil (qui les a encore) les ferait revenir.
  oublies: string[]
}

// Nom de stockage gardé tel quel malgré le renommage de l'appli : le changer effacerait la progression
const CLE = 'ejap.kana.progression'

function progressionVide(): ProgressionKana {
  return {
    version: 1,
    appris: [],
    parJour: 3,
    jour: '',
    lot: [],
    lotTermine: false,
    cartes: {},
    oublies: [],
  }
}

function enregistrer(p: ProgressionKana): ProgressionKana {
  try {
    localStorage.setItem(CLE, JSON.stringify(p))
    signalerModification('kana')
  } catch {
    // stockage indisponible (navigation privée…) : on continue sans sauvegarder
  }
  return p
}

// Les prochains kana pas encore appris, dans l'ordre d'apprentissage
function prochainsKana(p: ProgressionKana, nombre: number): string[] {
  const appris = new Set(p.appris)
  return ORDRE_APPRENTISSAGE.filter((k) => !appris.has(k.id))
    .slice(0, nombre)
    .map((k) => k.id)
}

// Lit la progression. Si on a changé de jour depuis la dernière fois,
// prépare automatiquement le nouveau lot (les jours sautés ne s'accumulent pas).
export function lireProgression(): ProgressionKana {
  let p = progressionVide()
  try {
    const brut = localStorage.getItem(CLE)
    if (brut) {
      const lu = JSON.parse(brut)
      if (lu?.version === 1) p = { ...p, ...lu }
    }
  } catch {
    // donnée illisible : on repart de zéro
  }
  // On ignore les kana qui n'existeraient plus dans les données
  p.appris = p.appris.filter((id) => KANA_PAR_ID.has(id))
  p.lot = p.lot.filter((id) => KANA_PAR_ID.has(id))
  if (!Array.isArray(p.oublies)) p.oublies = []

  // Kana appris avant l'arrivée des révisions : on leur crée une carte (révision demain)
  const sansCarte = p.appris.filter((id) => !p.cartes[id])
  if (sansCarte.length > 0) {
    const cartes = { ...p.cartes }
    for (const id of sansCarte) cartes[id] = nouvelleCarte()
    p = enregistrer({ ...p, cartes })
  }

  const aujourdhui = dateDuJour()
  if (p.jour !== aujourdhui) {
    p = enregistrer({ ...p, jour: aujourdhui, lot: prochainsKana(p, p.parJour), lotTermine: false })
  }
  return p
}

// Le lot est fini : ses kana passent dans « appris »
export function terminerLot(p: ProgressionKana): ProgressionKana {
  const dejaAppris = new Set(p.appris)
  const nouveaux = p.lot.filter((id) => !dejaAppris.has(id))
  const cartes = { ...p.cartes }
  for (const id of nouveaux) cartes[id] = nouvelleCarte()
  noterActivite()
  return enregistrer({
    ...p,
    appris: [...p.appris, ...nouveaux],
    lotTermine: true,
    cartes,
    oublies: sansCeux(p.oublies, nouveaux),
  })
}

function sansCeux(liste: string[], aRetirer: string[]): string[] {
  const retires = new Set(aRetirer)
  return liste.filter((id) => !retires.has(id))
}

// « Je connais déjà ces kana » : ils passent directement en révision, sans leçon.
// Première révision demain ; ceux qu'on rate reviendront plus souvent.
export function marquerConnus(ids: string[]): ProgressionKana {
  const p = lireProgression()
  const deja = new Set(p.appris)
  const nouveaux = ids.filter((id) => KANA_PAR_ID.has(id) && !deja.has(id))
  if (nouveaux.length === 0) return p
  const cartes = { ...p.cartes }
  for (const id of nouveaux) cartes[id] = nouvelleCarte()
  const suite: ProgressionKana = {
    ...p,
    appris: [...p.appris, ...nouveaux],
    cartes,
    oublies: sansCeux(p.oublies, nouveaux),
  }
  // Lot du jour pas encore fait : on le remplace par les kana suivants, encore inconnus.
  if (!p.lotTermine) suite.lot = prochainsKana(suite, p.parJour)
  return enregistrer(suite)
}

// « Je ne connais pas » : ces kana repartent en leçons (kana du jour), leurs révisions
// sont effacées.
export function marquerInconnus(ids: string[]): ProgressionKana {
  const p = lireProgression()
  const aRetirer = ids.filter((id) => p.appris.includes(id))
  if (aRetirer.length === 0) return p
  const cartes = { ...p.cartes }
  for (const id of aRetirer) delete cartes[id]
  const suite: ProgressionKana = {
    ...p,
    appris: sansCeux(p.appris, aRetirer),
    cartes,
    oublies: [...sansCeux(p.oublies, aRetirer), ...aRetirer],
  }
  if (!p.lotTermine) suite.lot = prochainsKana(suite, p.parJour)
  return enregistrer(suite)
}

// Les kana à réviser aujourd'hui, les plus en retard d'abord
export function kanaAReviser(p: ProgressionKana): string[] {
  return p.appris
    .filter((id) => p.cartes[id] && estDue(p.cartes[id]))
    .sort((a, b) => p.cartes[a].prochaine.localeCompare(p.cartes[b].prochaine))
    .slice(0, REVISIONS_MAX)
}

// Enregistre le résultat des révisions : true = réussi du premier coup
export function enregistrerRevisions(
  p: ProgressionKana,
  resultats: Record<string, boolean>,
): ProgressionKana {
  const cartes = { ...p.cartes }
  for (const [id, reussi] of Object.entries(resultats)) {
    if (cartes[id]) cartes[id] = reviser(cartes[id], reussi)
  }
  if (Object.keys(resultats).length > 0) noterActivite()
  return enregistrer({ ...p, cartes })
}

// « J'en veux plus ! » : un lot supplémentaire tout de suite
export function lotBonus(p: ProgressionKana): ProgressionKana {
  return enregistrer({ ...p, lot: prochainsKana(p, p.parJour), lotTermine: false })
}

// Change le nombre de kana par jour (le lot en cours s'adapte s'il n'est pas fini)
export function changerParJour(p: ProgressionKana, parJour: ParJour): ProgressionKana {
  const lot = p.lotTermine ? p.lot : prochainsKana(p, parJour)
  return enregistrer({ ...p, parJour, lot })
}

export const NOMBRE_TOTAL_KANA = ORDRE_APPRENTISSAGE.length

// ---------- Fusion entre deux appareils (synchro du compte) ----------

// Vérifie qu'une donnée venue d'ailleurs ressemble bien à une progression.
export function commeProgression(x: unknown): ProgressionKana | null {
  const p = x as Partial<ProgressionKana> | null
  if (!p || p.version !== 1 || !Array.isArray(p.appris)) return null
  return {
    ...progressionVide(),
    ...p,
    cartes: p.cartes && typeof p.cartes === 'object' ? p.cartes : {},
    oublies: Array.isArray(p.oublies) ? p.oublies : [],
  }
}

// Fusionne la progression de deux appareils sans rien perdre :
//  - kana appris : on additionne les deux listes ;
//  - révisions : pour chaque kana, la carte la plus à jour ;
//  - réglage « kana par jour » : celui de la copie modifiée le plus récemment ;
//  - lot du jour : celui du jour le plus récent, sans les kana déjà appris ailleurs ;
//  - kana remis en « je ne connais pas » : la liste de la copie la plus récente gagne,
//    et ces kana sont retirés (sinon l'autre copie les ferait revenir).
export function fusionnerProgressions(
  a: ProgressionKana | null,
  b: ProgressionKana | null,
  bPlusRecente: boolean,
): ProgressionKana | null {
  if (!a) return b
  if (!b) return a
  const recente = bPlusRecente ? b : a
  const oublies = recente.oublies ?? []
  const oublie = new Set(oublies)

  const appris = [...new Set([...a.appris, ...b.appris])].filter((id) => !oublie.has(id))

  const cartes: Record<string, Carte> = { ...a.cartes }
  for (const [id, carte] of Object.entries(b.cartes)) {
    cartes[id] = cartes[id] ? meilleureCarte(cartes[id], carte) : carte
  }
  for (const id of oublies) delete cartes[id]

  const base = a.jour === b.jour ? recente : a.jour > b.jour ? a : b
  const lotTermine = a.jour === b.jour ? a.lotTermine || b.lotTermine : base.lotTermine
  const fusion: ProgressionKana = {
    version: 1,
    appris,
    parJour: recente.parJour,
    jour: base.jour,
    lot: base.lot,
    lotTermine,
    cartes,
    oublies,
  }
  // Lot pas fini mais certains de ses kana ont été appris sur l'autre appareil :
  // on prépare un lot neuf de la même taille avec les suivants.
  const dejaAppris = new Set(appris)
  if (!lotTermine && fusion.lot.some((id) => dejaAppris.has(id))) {
    fusion.lot = prochainsKana(fusion, fusion.lot.length || fusion.parJour)
  }
  return fusion
}
