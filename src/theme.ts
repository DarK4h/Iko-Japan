// Mode clair / sombre. Trois choix :
//  - « auto » : suit le réglage du téléphone ou de l'ordinateur (comme avant) ;
//  - « clair » ou « sombre » : forcé, quel que soit le réglage de l'appareil.
// Le choix est gardé sur cet appareil seulement (chaque appareil peut avoir le sien).
// Il est posé sur <html data-theme="…"> : index.css choisit les couleurs avec.
// Un petit script dans index.html l'applique avant l'affichage (pas de flash de couleur).

import { useEffect, useState } from 'react'

export type Theme = 'auto' | 'clair' | 'sombre'

const CLE = 'pvt.theme'
const EVENEMENT = 'pvt-theme'

// Couleur de la barre du navigateur / de l'iPhone (mêmes valeurs que index.html)
const BARRE = { clair: '#ffffff', sombre: '#1d2027' }

export function lireTheme(): Theme {
  try {
    const t = localStorage.getItem(CLE)
    return t === 'clair' || t === 'sombre' ? t : 'auto'
  } catch {
    return 'auto'
  }
}

// Le mode vraiment affiché en ce moment (« auto » remplacé par celui de l'appareil)
export function themeAffiche(theme: Theme = lireTheme()): 'clair' | 'sombre' {
  if (theme !== 'auto') return theme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair'
}

export function appliquerTheme(theme: Theme): void {
  const racine = document.documentElement
  if (theme === 'auto') racine.removeAttribute('data-theme')
  else racine.setAttribute('data-theme', theme)
  // Barre du navigateur : en « auto », chaque balise garde sa couleur selon l'appareil
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    const sombre = m.media.includes('dark')
    m.content = theme === 'auto' ? BARRE[sombre ? 'sombre' : 'clair'] : BARRE[theme]
  })
}

export function choisirTheme(theme: Theme): void {
  try {
    if (theme === 'auto') localStorage.removeItem(CLE)
    else localStorage.setItem(CLE, theme)
  } catch {
    // stockage indisponible : le choix vaut seulement jusqu'à la fermeture
  }
  appliquerTheme(theme)
  window.dispatchEvent(new Event(EVENEMENT))
}

// Le choix actuel, mis à jour quand il change (bouton de l'en-tête ou réglages)
export function useTheme(): Theme {
  const [theme, setTheme] = useState(lireTheme)
  useEffect(() => {
    const quandChange = () => setTheme(lireTheme())
    window.addEventListener(EVENEMENT, quandChange)
    return () => window.removeEventListener(EVENEMENT, quandChange)
  }, [])
  return theme
}
