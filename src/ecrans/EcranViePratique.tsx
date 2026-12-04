// Module Au quotidien (anciennement « Vie pratique ») : le konbini, les transports et le tri des déchets.
// Chaque partie : les points à savoir, les mots à reconnaître (repliés, avec audio),
// un raccourci vers le vocabulaire ou les phrases, et des liens utiles.
// Tout le texte marche hors ligne (seuls les liens ont besoin d'internet).

import { useVoixJaponaise } from '../audio'
import { IconMap, IconMapPin } from '@tabler/icons-react'
import AlerteVoix from '../composants/AlerteVoix'
import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import LiensDeroulants from '../composants/LiensDeroulants'
import ListeLiens from '../composants/ListeLiens'
import MotsDeroulants from '../composants/MotsDeroulants'
import {
  PARTIES,
  PARTIES_EN,
  REGLES_TRAIN,
  REGLES_TRAIN_EN,
  VIE_PRATIQUE_VERIFIE_LE,
  VIE_PRATIQUE_VERIFIE_LE_EN,
  type Partie,
} from '../data/viePratique'
import { langue, selonLangue, t, traduire } from '../langue'
import { lienVers } from '../navigation'

// La partie dans la langue de l'appli (en anglais : textes de PARTIES_EN, mêmes liens)
function traduite(p: Partie): Partie {
  const en = PARTIES_EN[p.id]
  if (langue() !== 'en' || !en) return p
  return {
    ...p,
    titre: en.titre,
    points: en.points,
    motsTitre: en.motsTitre,
    raccourci: p.raccourci && {
      ...p.raccourci,
      libelle: en.raccourciLibelle ?? p.raccourci.libelle,
    },
    liens: traduire(p.liens, en.liens),
  }
}

export default function EcranViePratique() {
  const etatVoix = useVoixJaponaise()

  return (
    <>
      <EnTete titre={t('Au quotidien', 'Daily life')} retour="accueil" module="pratique" />
      <main className="contenu" style={couleursModule('pratique')}>
        <p className="intro">
          {t(
            "Le quotidien au Japon : le konbini, le train et le tri des déchets. Touche un mot pour l'écouter.",
            'Everyday life in Japan: the konbini, the train and sorting your rubbish. Tap a word to hear it.',
          )}
        </p>
        <nav className="liste-cartes">
          <CarteMenu
            icone={<IconMapPin className="icone" size={30} stroke={1.8} />}
            titre={t('À proximité', 'Nearby')}
            description={t(
              'La carte des konbini, toilettes, casiers autour de toi',
              'Map of konbini, toilets, lockers around you',
            )}
            vers="proximite"
            couleur="proximite"
          />
          <CarteMenu
            icone={<IconMap className="icone" size={30} stroke={1.8} />}
            titre={t('Carte interactive', 'Interactive map')}
            description={t(
              'Les quartiers de 7 grandes villes, sans y être',
              'Neighbourhoods of 7 big cities, from anywhere',
            )}
            vers="explorer"
            couleur="explorer"
          />
        </nav>
        <AlerteVoix etat={etatVoix} />

        {PARTIES.map(traduite).map((p) => (
          <section key={p.id} aria-labelledby={`vp-${p.id}`}>
            <h2 className="titre-section" id={`vp-${p.id}`}>
              <span aria-hidden="true">{p.icone}</span> {p.titre}
            </h2>
            <div className="bloc">
              <ul className="explications explications-serrees">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            {p.id === 'transports' && (
              <div className="bloc">
                <h3 className="bloc-titre">{t('Dans le train', 'On the train')}</h3>
                <ul className="explications explications-serrees">
                  {selonLangue(REGLES_TRAIN, REGLES_TRAIN_EN).map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            <MotsDeroulants titre={p.motsTitre} mots={p.mots} />

            {p.raccourci && (
              <a
                className="bouton bouton-secondaire bouton-large"
                href={lienVers(p.raccourci.ecran, p.raccourci.parametre)}
              >
                {p.raccourci.libelle}
              </a>
            )}

            {/* Un seul lien : affiché directement (le replier ajouterait un toucher pour rien) */}
            {p.liens.length > 1 ? (
              <LiensDeroulants titre={t('Liens utiles', 'Useful links')} liens={p.liens} />
            ) : (
              <>
                <h3 className="titre-section">{t('Liens utiles', 'Useful links')}</h3>
                <ListeLiens liens={p.liens} />
              </>
            )}
          </section>
        ))}

        <p className="verification">
          {t(
            `Infos vérifiées le ${VIE_PRATIQUE_VERIFIE_LE} sur les sites de JR East, du métro de Tokyo, de Seven Bank et de la ville de Yokohama. Les règles du tri changent selon ta mairie : suis toujours le guide de ta ville.`,
            `Information checked on ${VIE_PRATIQUE_VERIFIE_LE_EN} on the websites of JR East, the Tokyo subway, Seven Bank and the city of Yokohama. Sorting rules depend on your city: always follow your town’s guide.`,
          )}
        </p>
      </main>
    </>
  )
}
