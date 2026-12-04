// La mini-carte d'« À proximité » : ton point bleu et les lieux trouvés (un repère par lieu).
// Sert aussi à la « Carte interactive » : à la place du point bleu, une épingle sur le quartier
// choisi, et l'écran peut lire le centre de la carte (bouton « Chercher ici »).
// Chargée seulement à l'ouverture de l'écran (la bibliothèque MapLibre est lourde).
// Fond de carte OpenFreeMap (gratuit, sans clé), données © contributeurs OpenStreetMap.
// Les noms des lieux viennent d'OpenStreetMap : écrits avec textContent, jamais en HTML.

import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
// Le « worker » de MapLibre (il prépare la carte en arrière-plan) : son adresse est donnée
// à la main, sinon il est introuvable une fois l'appli assemblée par Vite.
import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

maplibregl.setWorkerUrl(urlWorker)
import { useEffect, useRef, type MutableRefObject } from 'react'
import { t } from '../langue'
import { distanceEnMetres, type LieuProche, type Position } from '../proximite'

type Props = {
  position: Position
  lieux: LieuProche[]
  emoji: string
  emojis?: Record<string, string> // l'emoji de chaque catégorie (bouton « Tout »)
  sombre: boolean
  choisi: string | null // lieu touché dans la liste : la carte se centre dessus
  onChoisir: (id: string) => void
  epingle?: boolean // vrai : un point choisi (quartier), pas ta position
  sansPoint?: boolean // ni point bleu ni épingle, et la carte montre tous les lieux (itinéraire)
  etiquettes?: Record<string, string> // texte d'un repère à la place de l'emoji (« 1 », « 2 »…)
  lireCentre?: MutableRefObject<(() => Position) | null> // le centre actuel, à la demande
}

const STYLE_CLAIR = 'https://tiles.openfreemap.org/styles/liberty'
const STYLE_SOMBRE = 'https://tiles.openfreemap.org/styles/dark'

export default function CarteProximite({
  position,
  lieux,
  emoji,
  emojis,
  sombre,
  choisi,
  onChoisir,
  epingle = false,
  sansPoint = false,
  etiquettes,
  lireCentre,
}: Props) {
  const boite = useRef<HTMLDivElement>(null)
  const carte = useRef<maplibregl.Map | null>(null)
  const moi = useRef<maplibregl.Marker | null>(null)
  const reperes = useRef<Map<string, maplibregl.Marker>>(new Map())
  const choisirRef = useRef(onChoisir)
  choisirRef.current = onChoisir

  // Création de la carte (une fois), et changement de fond clair / sombre
  useEffect(() => {
    if (!boite.current) return
    const c = new maplibregl.Map({
      container: boite.current,
      style: sombre ? STYLE_SOMBRE : STYLE_CLAIR,
      center: [position.lon, position.lat],
      zoom: 15.5,
      attributionControl: { compact: true },
    })
    c.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    // Mention des sources repliée (un « i » à toucher) pour laisser voir la carte
    c.on('load', () =>
      boite.current
        ?.querySelector('.maplibregl-ctrl-attrib')
        ?.classList.remove('maplibregl-compact-show'),
    )
    carte.current = c
    if (lireCentre)
      lireCentre.current = () => {
        const centre = c.getCenter()
        return { lat: centre.lat, lon: centre.lng }
      }
    return () => {
      c.remove()
      carte.current = null
      moi.current = null
      reperes.current.clear()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sombre])

  // Ton point bleu (ou l'épingle du quartier choisi)
  useEffect(() => {
    const c = carte.current
    if (!c) return
    if (!moi.current && !sansPoint) {
      const point = document.createElement('div')
      point.className = epingle ? 'carte-epingle' : 'carte-moi'
      point.setAttribute(
        'aria-label',
        epingle ? t('Point choisi', 'Chosen point') : t('Ta position', 'Your position'),
      )
      moi.current = new maplibregl.Marker({ element: point, anchor: epingle ? 'bottom' : 'center' })
        .setLngLat([position.lon, position.lat])
        .addTo(c)
    } else moi.current?.setLngLat([position.lon, position.lat])
    // Loin (autre ville) : on saute directement ; tout près : on glisse
    const centre = c.getCenter()
    const loin = distanceEnMetres({ lat: centre.lat, lon: centre.lng }, position) > 5000
    if (loin) c.jumpTo({ center: [position.lon, position.lat], zoom: 15.5 })
    else c.easeTo({ center: [position.lon, position.lat] })
  }, [position, sombre, epingle, sansPoint])

  // Les repères des lieux
  useEffect(() => {
    const c = carte.current
    if (!c) return
    reperes.current.forEach((m) => m.remove())
    reperes.current.clear()
    for (const lieu of lieux) {
      const el = document.createElement('button')
      el.type = 'button'
      const etiquette = etiquettes?.[lieu.id]
      el.className =
        etiquette && /^\d+$/.test(etiquette) ? 'carte-repere carte-numero' : 'carte-repere'
      el.textContent = etiquette ?? emojis?.[lieu.categorie] ?? emoji
      el.setAttribute('aria-label', lieu.nom ?? '')
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        choisirRef.current(lieu.id)
      })
      const m = new maplibregl.Marker({ element: el }).setLngLat([lieu.lon, lieu.lat]).addTo(c)
      reperes.current.set(lieu.id, m)
    }
    // On montre ta position et les lieux les plus proches
    if (lieux.length > 0) {
      const depart = sansPoint ? lieux[0] : position
      const bornes = new maplibregl.LngLatBounds([depart.lon, depart.lat], [depart.lon, depart.lat])
      // Les 8 plus proches ; avec « Tout » (beaucoup de lieux), un cinquième d'entre eux ;
      // pour un itinéraire (sans point), tous
      const nombre = sansPoint ? lieux.length : Math.max(8, Math.round(lieux.length / 5))
      for (const l of lieux.slice(0, nombre)) bornes.extend([l.lon, l.lat])
      c.fitBounds(bornes, { padding: 48, maxZoom: 17, duration: 600 })
    }
  }, [lieux, emoji, emojis, etiquettes, position, sombre, sansPoint])

  // Le lieu choisi : repère mis en avant et carte centrée dessus
  useEffect(() => {
    reperes.current.forEach((m, id) =>
      m.getElement().classList.toggle('carte-repere-choisi', id === choisi),
    )
    const m = choisi ? reperes.current.get(choisi) : undefined
    if (m && carte.current)
      carte.current.easeTo({ center: m.getLngLat(), zoom: Math.max(carte.current.getZoom(), 16) })
  }, [choisi, lieux])

  return (
    <div ref={boite} className="carte-proximite" role="region" aria-label={t('Carte', 'Map')} />
  )
}
