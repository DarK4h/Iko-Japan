// Les 7 modules de l'accueil : nom, description, couleur et écran.
// Pour ouvrir un module, il suffit de lui donner un « vers » (le nom de son écran).

import {
  IconAlertTriangle,
  IconBriefcase,
  IconFileText,
  IconHome,
  IconLanguage,
  IconBuildingBank,
  IconCalendarEvent,
  IconChecklist,
  IconConfetti,
  IconPlane,
  IconShoppingCart,
  IconUserCheck,
  type Icon,
} from '@tabler/icons-react'
import { CONSULATS, consulatDe } from './data/consulats'
import { estEligible, type ProgressionDossier } from './data/dossierPvt'
import type { Ecran } from './navigation'

// « 2027-01-15 » → « 15 janv. »
function dateCourte(date: string): string {
  const [a, mo, j] = date.split('-').map(Number)
  return new Date(a, mo - 1, j).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

export type Module = {
  id: string // sert aussi à trouver sa couleur dans index.css (--m-<id>)
  titre: string
  description: string
  icone: Icon
  vers?: Ecran // absent = « Bientôt »
  couleur?: string // couleur d'un autre module (--m-<couleur>) ; par défaut, celle de « id »
  verrou?: string // tuile verrouillée : la raison, affichée avec un cadenas
}

export const MODULES: Module[] = [
  {
    id: 'apprendre',
    titre: 'Apprendre',
    description: 'Kana, vocabulaire, phrases',
    icone: IconLanguage,
    vers: 'apprendre',
  },
  {
    id: 'depart',
    titre: 'Avant le départ',
    description: 'Visa, assurance',
    icone: IconPlane,
    vers: 'depart',
  },
  {
    id: 'arrivee',
    titre: "À l'arrivée",
    description: 'Mairie, carte, banque',
    icone: IconFileText,
    vers: 'arrivee',
  },
  {
    id: 'logement',
    titre: 'Logement',
    description: 'Share houses, appartements',
    icone: IconHome,
    vers: 'logement',
  },
  {
    id: 'travail',
    titre: 'Travail',
    description: 'Trouver un petit boulot',
    icone: IconBriefcase,
    vers: 'travail',
  },
  {
    id: 'pratique',
    titre: 'Au quotidien',
    description: 'Konbini, transports, tri',
    icone: IconShoppingCart,
    vers: 'pratique',
  },
  {
    id: 'urgences',
    titre: 'Urgences',
    description: 'Numéros utiles, santé, séisme',
    icone: IconAlertTriangle,
    vers: 'urgences',
  },
]

// Avec le visa : tous les modules, sauf « Urgences » (utile seulement sur place).
// Au Japon : « Avant le départ » disparaît, « À l'arrivée » devient « Administratif »,
// et « Urgences » apparaît.
export function modulesDuMoment(auJapon: boolean): Module[] {
  if (!auJapon) return MODULES.filter((m) => m.id !== 'urgences')
  return MODULES.filter((m) => m.id !== 'depart').map((m) =>
    m.id === 'arrivee' ? { ...m, titre: 'Administratif' } : m,
  )
}

// Profil « Je prépare mon dossier PVT » (pas encore de visa) : les tuiles de l'accueil.
// Au début, seules « Vérifier mon éligibilité » et « Apprendre » s'ouvrent ; les autres sont
// visibles mais verrouillées. Une fois éligible, la tuile Éligibilité disparaît (elle reste
// dans les Réglages) et les étapes se débloquent, dans l'ordre du parcours.
export function modulesAvantVisa(dossier: ProgressionDossier): Module[] {
  const eligible = estEligible(dossier)
  const idConsulat = dossier.departement ? consulatDe(dossier.departement) : null
  const verrou = eligible ? undefined : "Après l'éligibilité"
  const apprendre = MODULES.find((m) => m.id === 'apprendre')!
  const etapes: Module[] = [
    {
      id: 'rendez-vous',
      couleur: 'logement',
      titre: 'Prendre rendez-vous',
      description: idConsulat
        ? `Consulat : ${CONSULATS[idConsulat].ville}${dossier.dateRdv ? ' · ' + dateCourte(dossier.dateRdv) : ''}`
        : 'Ton consulat et ses dates',
      icone: IconCalendarEvent,
      vers: 'rendez-vous',
      verrou,
    },
    {
      id: 'preparer',
      couleur: 'depart',
      titre: 'Préparer mon dossier',
      description: 'Les 8 pièces et leurs pièges',
      icone: IconChecklist,
      vers: 'preparer-dossier',
      verrou,
    },
    {
      id: 'deposer',
      couleur: 'travail',
      titre: 'Déposer mon dossier',
      description: 'Dépôt, attente, retrait',
      icone: IconBuildingBank,
      vers: 'deposer-dossier',
      verrou,
    },
    {
      id: 'visa-obtenu',
      couleur: 'pratique',
      titre: "J'ai obtenu mon visa !",
      description: 'Lance le compte à rebours des 12 mois',
      icone: IconConfetti,
      vers: 'visa-obtenu',
      verrou,
    },
  ]
  const eligibilite: Module = {
    id: 'eligibilite',
    couleur: 'arrivee',
    titre: 'Vérifier mon éligibilité',
    description: 'Les 6 conditions du PVT Japon',
    icone: IconUserCheck,
    vers: 'eligibilite',
  }
  // Ordre pensé pour la grille à 2 colonnes (la tuile « visa obtenu » prend toute la largeur).
  const [rendezVous, preparer, deposer, visaObtenu] = etapes
  return eligible
    ? [rendezVous, preparer, deposer, apprendre, visaObtenu]
    : [eligibilite, apprendre, rendezVous, preparer, deposer, visaObtenu]
}
