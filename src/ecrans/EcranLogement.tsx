// Sous-menu Logement : liens utiles, repliés par groupe, sans estimation de prix
// (à regarder sur chaque site).

import { IconBed, IconHome, IconMap, IconUsers } from '@tabler/icons-react'
import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import LiensDeroulants from '../composants/LiensDeroulants'
import {
  LOGEMENT as LOGEMENT_FR,
  LOGEMENT_EN,
  VERIFIE_LE,
  VERIFIE_LE_EN,
} from '../data/avantDepart'
import { langue, t, traduire } from '../langue'

// Icône de chaque groupe de liens, dans l'ordre de LOGEMENT (premiers jours, s'installer,
// share houses)
const ICONES = [IconBed, IconHome, IconUsers]

export default function EcranLogement() {
  // Les groupes dans la langue de l'appli (les adresses des liens ne changent pas)
  const LOGEMENT = LOGEMENT_FR.map((g, i) => {
    const tr = LOGEMENT_EN[i]
    if (langue() !== 'en' || !tr) return g
    return { titre: tr.titre, explication: tr.explication, liens: traduire(g.liens, tr.liens) }
  })
  return (
    <>
      <EnTete titre={t('Logement', 'Housing')} retour="accueil" module="logement" />
      <main className="contenu" style={couleursModule('logement')}>
        {/* Pour regarder les quartiers sur la carte avant de choisir */}
        <nav className="liste-cartes">
          <CarteMenu
            icone={<IconMap className="icone" size={30} stroke={1.8} />}
            titre={t('Voir les quartiers sur la carte', 'See neighbourhoods on the map')}
            description={t(
              'Auberges, hôtels, gares et konbini dans 7 grandes villes',
              'Hostels, hotels, stations and konbini in 7 big cities',
            )}
            vers="explorer"
            couleur="explorer"
          />
        </nav>
        {LOGEMENT.map((groupe, i) => {
          const Icone = ICONES[i]
          return (
            <LiensDeroulants
              key={groupe.titre}
              titre={groupe.titre}
              liens={groupe.liens}
              icone={Icone && <Icone size={20} stroke={2} />}
            >
              <p className="astuce">{groupe.explication}</p>
            </LiensDeroulants>
          )
        })}

        <p className="verification">
          {t(
            `Liens vérifiés le ${VERIFIE_LE}. Les prix changent souvent : regarde directement sur chaque site. Les liens ont besoin d'internet.`,
            `Links checked on ${VERIFIE_LE_EN}. Prices change often: look directly on each site. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
