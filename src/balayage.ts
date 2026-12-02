// Geste « retour » sur téléphone : poser le doigt près du bord gauche et balayer vers la droite.
// La page suit le doigt ; si on va assez loin (ou assez vite), on revient à l'écran d'avant,
// sinon elle se remet en place. Comme le geste retour d'iPhone, mais aussi dans l'appli
// installée sur l'écran d'accueil (où iOS n'en propose pas).

import { useEffect, useRef } from 'react'

const ZONE_DEPART = 44 // le geste doit commencer à moins de 44 px du bord gauche
const DISTANCE_MIN = 0.3 // … et aller au moins à 30 % de la largeur de l'écran
const VITESSE_MIN = 0.5 // … ou être un geste rapide (px par ms)

// Pas de geste quand une fenêtre est ouverte par-dessus la page.
const FENETRES = '.modale, .compte-cree, .plein-ecran, .fiche'

export function useBalayageRetour(actif: boolean, revenir: () => void): void {
  // On garde toujours la dernière version de « revenir » sans relancer l'effet.
  const revenirRef = useRef(revenir)
  revenirRef.current = revenir

  useEffect(() => {
    if (!actif) return
    let depart: { x: number; y: number; temps: number } | null = null
    let horizontal = false // le geste est bien un balayage horizontal
    let page: HTMLElement | null = null

    function remettreEnPlace(p: HTMLElement) {
      p.style.transition = 'transform 0.18s ease-out'
      p.style.transform = ''
      p.addEventListener(
        'transitionend',
        () => {
          p.style.transition = ''
          p.classList.remove('page-balayee')
        },
        { once: true },
      )
    }

    function debut(e: TouchEvent) {
      depart = null
      if (e.touches.length !== 1) return
      const t = e.touches[0]
      if (t.clientX > ZONE_DEPART || document.querySelector(FENETRES)) return
      depart = { x: t.clientX, y: t.clientY, temps: Date.now() }
      horizontal = false
      page = document.querySelector<HTMLElement>('.page')
    }

    function mouvement(e: TouchEvent) {
      if (!depart) return
      const t = e.touches[0]
      const dx = t.clientX - depart.x
      const dy = t.clientY - depart.y
      if (!horizontal) {
        // Le doigt part plutôt vers le haut ou le bas : c'est un défilement, on laisse faire.
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          depart = null
          return
        }
        if (dx < 10) return
        horizontal = true
        page?.classList.add('page-balayee')
      }
      e.preventDefault() // pas de défilement pendant le geste
      if (page) {
        page.style.transition = 'none'
        page.style.transform = `translateX(${Math.max(0, dx)}px)`
      }
    }

    function fin(e: TouchEvent) {
      if (!depart) return
      const dx = (e.changedTouches[0]?.clientX ?? depart.x) - depart.x
      const vitesse = dx / Math.max(1, Date.now() - depart.temps)
      const valide =
        horizontal && (dx > window.innerWidth * DISTANCE_MIN || (dx > 50 && vitesse > VITESSE_MIN))
      depart = null
      const p = page
      if (!p) {
        if (valide) revenirRef.current()
        return
      }
      if (!valide) {
        remettreEnPlace(p)
        return
      }
      // On change d'écran tout de suite : l'écran d'avant arrive en glissant depuis la gauche.
      // (Avant, la page finissait de partir vers la droite d'abord : on voyait alors le fond
      // sombre derrière, comme un petit flash noir.)
      // Si le nouvel écran réutilise le même bloc (même type d'écran), on le remet en place.
      window.addEventListener(
        'hashchange',
        () => {
          p.style.transition = ''
          p.style.transform = ''
          p.classList.remove('page-balayee')
        },
        { once: true },
      )
      revenirRef.current()
    }

    function annuler() {
      if (depart && page) remettreEnPlace(page)
      depart = null
    }

    document.addEventListener('touchstart', debut, { passive: true })
    document.addEventListener('touchmove', mouvement, { passive: false })
    document.addEventListener('touchend', fin)
    document.addEventListener('touchcancel', annuler)
    return () => {
      document.removeEventListener('touchstart', debut)
      document.removeEventListener('touchmove', mouvement)
      document.removeEventListener('touchend', fin)
      document.removeEventListener('touchcancel', annuler)
    }
  }, [actif])
}
