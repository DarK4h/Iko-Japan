// Les 7 modules de l'accueil : nom, description, couleur et écran.
// Pour ouvrir un module, il suffit de lui donner un « vers » (le nom de son écran).

import {
  IconAlertTriangle,
  IconBriefcase,
  IconFileText,
  IconHome,
  IconLanguage,
  IconPlane,
  IconShoppingCart,
  type Icon,
} from '@tabler/icons-react'
import type { Ecran } from './navigation'

export type Module = {
  id: string // sert aussi à trouver sa couleur dans index.css (--m-<id>)
  titre: string
  description: string
  icone: Icon
  vers?: Ecran // absent = « Bientôt »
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
  },
  {
    id: 'pratique',
    titre: 'Vie pratique',
    description: 'Konbini, transports, tri',
    icone: IconShoppingCart,
  },
  {
    id: 'urgences',
    titre: 'Urgences',
    description: 'Numéros utiles, santé, séisme',
    icone: IconAlertTriangle,
  },
]
