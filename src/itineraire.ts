// Module « Mon itinéraire » : le voyage jour par jour (ville, hébergement, lieux à voir).
// Gardé sur le téléphone (localStorage « pvt.itineraire »). Synchro avec le compte prête,
// mais éteinte pour l'instant (voir SYNCHRO_ITINERAIRE dans compte/modifications.ts).
// Pas de prix : seulement les lieux, les dates et des notes.

import { SYNCHRO_ITINERAIRE, signalerModification } from './compte/modifications'
import { lireProfil } from './profil'
import { dateDuJour } from './temps'

const CLE = 'pvt.itineraire'
export const EVENEMENT_ITINERAIRE = 'pvt:itineraire'
export const MAX_JOURS = 60 // un voyage de deux mois au plus (au-delà, ce n'est plus un voyage)

// Un lieu de l'itinéraire (venu de la carte : OpenStreetMap)
export type LieuItineraire = {
  id: string // « node/123 » (OpenStreetMap), ou un identifiant fait par l'appli
  nom: string
  nomJaponais: string | null
  lat: number
  lon: number
  emoji: string
}

export type JourItineraire = {
  ville: string | null // id de la ville (data/carte.ts)
  hebergement: LieuItineraire | null
  lieux: LieuItineraire[] // dans l'ordre de la visite
  note: string
}

export type Itineraire = {
  version: 1
  debut: string | null // AAAA-MM-JJ : premier jour au Japon
  fin: string | null // AAAA-MM-JJ : dernier jour
  jours: Record<string, JourItineraire> // clé : la date du jour (AAAA-MM-JJ)
}

const VIDE: Itineraire = { version: 1, debut: null, fin: null, jours: {} }

export function jourVide(): JourItineraire {
  return { ville: null, hebergement: null, lieux: [], note: '' }
}

export function lireItineraire(): Itineraire {
  try {
    const lu = JSON.parse(localStorage.getItem(CLE) ?? 'null') as Itineraire | null
    if (lu?.version === 1 && lu.jours && typeof lu.jours === 'object') return lu
  } catch {
    // illisible : on repart de zéro
  }
  // Premier jour proposé : la date d'arrivée du profil
  return { ...VIDE, debut: lireProfil()?.date ?? null }
}

export function enregistrerItineraire(it: Itineraire): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(it))
  } catch {
    // stockage plein ou indisponible
  }
  if (SYNCHRO_ITINERAIRE) signalerModification('itineraire')
  window.dispatchEvent(new Event(EVENEMENT_ITINERAIRE))
}

// « 2027-03-12 » → date à midi (évite les soucis de changement d'heure)
function versDate(jour: string): Date {
  const [a, m, j] = jour.split('-').map(Number)
  return new Date(a, m - 1, j, 12)
}

// Les jours du voyage, dans l'ordre (vide si les dates ne sont pas encore choisies)
export function joursDuVoyage(it: Itineraire): string[] {
  if (!it.debut || !it.fin || it.fin < it.debut) return []
  const res: string[] = []
  const d = versDate(it.debut)
  while (res.length < MAX_JOURS) {
    const jour = dateDuJour(d)
    res.push(jour)
    if (jour >= it.fin) break
    d.setDate(d.getDate() + 1)
  }
  return res
}

export function jourDe(it: Itineraire, jour: string): JourItineraire {
  return { ...jourVide(), ...it.jours[jour] }
}

// Change un jour et enregistre
export function modifierJour(jour: string, changer: (j: JourItineraire) => JourItineraire): void {
  const it = lireItineraire()
  const nouveau = changer(jourDe(it, jour))
  enregistrerItineraire({ ...it, jours: { ...it.jours, [jour]: nouveau } })
}

export function changerDates(debut: string | null, fin: string | null): void {
  enregistrerItineraire({ ...lireItineraire(), debut, fin })
}

// Ajoute un lieu à un jour (l'hébergement remplace celui du jour, les autres lieux s'ajoutent
// à la fin, sans doublon). Le jour prend la ville du lieu s'il n'en avait pas.
export function ajouterAuJour(
  jour: string,
  lieu: LieuItineraire,
  commeHebergement: boolean,
  ville: string | null,
): void {
  modifierJour(jour, (j) => ({
    ...j,
    ville: j.ville ?? ville,
    hebergement: commeHebergement ? lieu : j.hebergement,
    lieux: commeHebergement || j.lieux.some((l) => l.id === lieu.id) ? j.lieux : [...j.lieux, lieu],
  }))
}

// Vrai si l'itinéraire a au moins une chose de prévue (ville, hébergement, lieu ou note)
export function estRempli(it: Itineraire): boolean {
  return joursDuVoyage(it).some((d) => {
    const j = it.jours[d]
    return Boolean(j && (j.ville || j.hebergement || j.lieux?.length || j.note?.trim()))
  })
}

// Le programme d'aujourd'hui, s'il fait partie du voyage
export function jourDAujourdhui(
  it: Itineraire,
  maintenant = new Date(),
): { jour: string; numero: number; programme: JourItineraire } | null {
  const aujourdhui = dateDuJour(maintenant)
  const jours = joursDuVoyage(it)
  const i = jours.indexOf(aujourdhui)
  if (i < 0) return null
  return { jour: aujourdhui, numero: i + 1, programme: jourDe(it, aujourdhui) }
}
