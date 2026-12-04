// Module « Préparer mon voyage » (« Mon voyage » une fois au Japon), pour la situation
// « Pour un voyage » : entrer au Japon sans visa, Visit Japan Web, avant de partir, l'argent,
// se déplacer, le savoir-vivre et le pratique. Tout le texte marche hors ligne.

import { IconLicense } from '@tabler/icons-react'
import EnTete from '../composants/EnTete'
import Encadre from '../composants/Encadre'
import LiensDeroulants from '../composants/LiensDeroulants'
import {
  LIENS_VOYAGE,
  LIENS_VOYAGE_EN,
  PARTIES_VOYAGE,
  PARTIES_VOYAGE_EN,
  VOYAGE_VERIFIE_LE,
  VOYAGE_VERIFIE_LE_EN,
  type PartieVoyage,
} from '../data/voyage'
import { langue, t, traduire } from '../langue'
import { couleursModule } from '../modules'
import { lienVers } from '../navigation'
import { estAuJapon, lireProfil } from '../profil'

// Les parties dans la langue de l'appli (en anglais : textes de PARTIES_VOYAGE_EN, même ordre)
function partiesTraduites(): PartieVoyage[] {
  if (langue() !== 'en') return PARTIES_VOYAGE
  return PARTIES_VOYAGE.map((p, i) => {
    const en = PARTIES_VOYAGE_EN[i]
    if (!en) return p
    return {
      ...p,
      titre: en.titre,
      points: en.points,
      raccourci: p.raccourci && {
        ...p.raccourci,
        libelle: en.raccourciLibelle ?? p.raccourci.libelle,
      },
    }
  })
}

export default function EcranVoyage() {
  const auJapon = estAuJapon(lireProfil())

  return (
    <>
      <EnTete
        titre={auJapon ? t('Mon voyage', 'My trip') : t('Préparer mon voyage', 'Plan my trip')}
        retour="accueil"
        module="voyage"
      />
      <main className="contenu" style={couleursModule('voyage')}>
        <p className="intro">
          {t(
            'Tout pour un séjour de moins de 90 jours : entrer au Japon, l’argent, les transports et le savoir-vivre.',
            'Everything for a stay of under 90 days: entering Japan, money, getting around and etiquette.',
          )}
        </p>

        <Encadre
          icone={<IconLicense size={24} stroke={2} />}
          titre={t(
            'Plus de 90 jours, des études ou un travail ? Il te faut un visa',
            'Over 90 days, studying or working? You need a visa',
          )}
        >
          <p>
            {t(
              'PVT (de 18 à 30 ans), visa étudiant, visa de travail, mariage : choisis ta situation dans les Réglages, l’appli s’adapte.',
              'Working holiday (aged 18 to 30), student visa, work visa, marriage: choose your situation in Settings and the app adapts.',
            )}
          </p>
          <a className="bouton bouton-secondaire" href={lienVers('reglages')}>
            {t('Changer ma situation', 'Change my situation')}
          </a>
        </Encadre>

        {partiesTraduites().map((p) => (
          <section key={p.id} aria-labelledby={`voyage-${p.id}`}>
            <h2 className="titre-section" id={`voyage-${p.id}`}>
              <span aria-hidden="true">{p.icone}</span> {p.titre}
            </h2>
            <div className="bloc">
              <ul className="explications explications-serrees">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
            {p.raccourci && (
              <a
                className="bouton bouton-secondaire bouton-large"
                href={lienVers(p.raccourci.ecran, p.raccourci.parametre)}
              >
                {p.raccourci.libelle}
              </a>
            )}
          </section>
        ))}

        <LiensDeroulants
          titre={t('Liens officiels', 'Official links')}
          liens={traduire(LIENS_VOYAGE, LIENS_VOYAGE_EN)}
        >
          <p className="astuce">
            {t(
              'Les règles peuvent changer : vérifie toujours sur ces sites avant de partir.',
              'Rules can change: always check these websites before you leave.',
            )}
          </p>
        </LiensDeroulants>

        <p className="verification">
          {t(
            `Infos vérifiées le ${VOYAGE_VERIFIE_LE} sur les sites de l’ambassade du Japon en France, de France Diplomatie, de l’office du tourisme japonais (JNTO) et des ministères japonais. Les liens ont besoin d’internet.`,
            `Information checked on ${VOYAGE_VERIFIE_LE_EN} on the websites of the Embassy of Japan in France, France Diplomatie, the Japan National Tourism Organization (JNTO) and Japanese ministries. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
