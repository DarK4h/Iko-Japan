// Langue de l'appli : français ou anglais.
// Dans le code, chaque texte est écrit dans les deux langues avec t('français', 'English').
// Le choix est rangé dans le profil (synchronisé avec le compte) et aussi sur l'appareil
// (pour l'écran de bienvenue, avant que le profil existe).
// Ce fichier n'importe rien : profil.ts et tous les écrans peuvent l'utiliser.

export type Langue = 'fr' | 'en'

export const LANGUES: { id: Langue; texte: string }[] = [
  { id: 'fr', texte: 'Français' },
  { id: 'en', texte: 'English' },
]

const CLE = 'pvt.langue'
export const EVENEMENT_LANGUE = 'pvt-langue'

function estLangue(x: unknown): x is Langue {
  return x === 'fr' || x === 'en'
}

// Ordre : la langue du profil, sinon celle de l'appareil, sinon celle du navigateur.
// Un profil créé avant ce choix (sans langue) reste en français.
function lireLangueStockee(): Langue {
  try {
    const brut = localStorage.getItem('pvt.profil')
    const profil = brut ? JSON.parse(brut) : null
    if (estLangue(profil?.langue)) return profil.langue
    const locale = localStorage.getItem(CLE)
    if (estLangue(locale)) return locale
    if (profil) return 'fr'
  } catch {
    // stockage indisponible : on suit le navigateur
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

let actuelle: Langue = lireLangueStockee()
document.documentElement.lang = actuelle

export function langue(): Langue {
  return actuelle
}

// Le texte dans la langue choisie
export function t(fr: string, en: string): string {
  return actuelle === 'en' ? en : fr
}

// Pour écrire les dates (« 3 décembre 2026 » / « 3 December 2026 »)
export function localeDates(): string {
  return actuelle === 'en' ? 'en-GB' : 'fr-FR'
}

// Change la langue sur cet appareil (profil.ts s'occupe du profil) et réaffiche l'appli
export function definirLangue(l: Langue): void {
  actuelle = l
  document.documentElement.lang = l
  try {
    localStorage.setItem(CLE, l)
  } catch {
    // stockage indisponible : la langue vaut jusqu'à la fermeture
  }
  window.dispatchEvent(new Event(EVENEMENT_LANGUE))
}

// Après la synchro (profil reçu d'un autre appareil) : reprend la langue du profil
export function relireLangue(): void {
  const l = lireLangueStockee()
  if (l !== actuelle) definirLangue(l)
}

// Version anglaise d'une liste de données (numéros, conseils, liens…).
// Chaque élément de « en » remplace les textes de l'élément français AU MÊME RANG ;
// ce qu'il ne donne pas (liens, numéros, identifiants…) reste celui du français.
// Les deux listes doivent donc avoir la même longueur, dans le même ordre
// (« npm run verifier-traductions » le vérifie).
export function traduire<T extends object>(fr: readonly T[], en: readonly Partial<T>[]): T[] {
  if (actuelle !== 'en') return [...fr]
  return fr.map((x, i) => ({ ...x, ...en[i] }))
}

// Choisit entre deux versions complètes (une liste de phrases, par exemple) selon la langue
export function selonLangue<T>(fr: T, en: T): T {
  return actuelle === 'en' ? en : fr
}
