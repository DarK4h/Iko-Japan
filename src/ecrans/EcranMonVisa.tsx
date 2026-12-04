// Module « Mon visa » (situations « Avec un autre visa » et « J'y vis déjà ») : choisir son visa
// (travail, mariage, études, PVT, simple voyage), le parcours commun du COE, les papiers du visa,
// les démarches une fois au Japon, les mots du visa (avec l'audio) et les liens officiels.

import {
  IconBriefcase,
  IconId,
  IconLuggage,
  IconPlane,
  IconRings,
  IconSchool,
} from '@tabler/icons-react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import CarteMenu from '../composants/CarteMenu'
import Encadre from '../composants/Encadre'
import EnTete from '../composants/EnTete'
import LiensDeroulants from '../composants/LiensDeroulants'
import MotsDeroulants from '../composants/MotsDeroulants'
import ParcoursCoe from '../composants/ParcoursCoe'
import {
  AU_JAPON_VISA,
  AU_JAPON_VISA_EN,
  LIENS_MON_VISA,
  LIENS_MON_VISA_EN,
  MOTS_VISA,
  PAPIERS_VISA,
  PAPIERS_VISA_EN,
  VISAS_VERIFIE_LE,
  VISAS_VERIFIE_LE_EN,
} from '../data/visas'
import { selonLangue, t, traduire } from '../langue'
import { couleursModule } from '../modules'

export default function EcranMonVisa() {
  const etatVoix = useVoixJaponaise()

  return (
    <>
      <EnTete titre={t('Mon visa', 'My visa')} retour="accueil" module="mon-visa" />
      <main className="contenu" style={couleursModule('mon-visa')}>
        <p className="intro">
          {t(
            'Pour vivre au Japon plus de 90 jours, il te faut le visa qui correspond à ce que tu viens y faire. Choisis le tien :',
            'To live in Japan for more than 90 days, you need the visa that matches what you will do there. Choose yours:',
          )}
        </p>

        <nav className="liste-cartes">
          <CarteMenu
            icone={<IconBriefcase className="icone" size={30} stroke={1.8} />}
            titre={t('Travail et business', 'Work and business')}
            description={t('Emploi, mutation, voyage d’affaires', 'Job, transfer, business trip')}
            vers="visa-travail"
            couleur="travail"
          />
          <CarteMenu
            icone={<IconRings className="icone" size={30} stroke={1.8} />}
            titre={t('Mariage et famille', 'Marriage and family')}
            description={t(
              'Conjoint de Japonais, famille',
              'Spouse of a Japanese national, family',
            )}
            vers="visa-conjoint"
            couleur="logement"
          />
          <CarteMenu
            icone={<IconSchool className="icone" size={30} stroke={1.8} />}
            titre={t('Études et échange scolaire', 'Studies and exchanges')}
            description={t(
              'Université, lycée, école de langue',
              'University, high school, language school',
            )}
            vers="etudes"
            couleur="etudes"
          />
          <CarteMenu
            icone={<IconPlane className="icone" size={30} stroke={1.8} />}
            titre={t('PVT (vacances-travail)', 'Working holiday')}
            description={t('De 18 à 30 ans, pour 1 an', 'Aged 18 to 30, for 1 year')}
            vers="depart"
            couleur="apprendre"
          />
          <CarteMenu
            icone={<IconLuggage className="icone" size={30} stroke={1.8} />}
            titre={t('Voyage de moins de 90 jours', 'Trip of under 90 days')}
            description={t(
              'Sans visa : tourisme, famille, réunions',
              'No visa: tourism, family, meetings',
            )}
            vers="voyage"
            couleur="voyage"
          />
        </nav>

        <h2 className="titre-section">
          {t('Le parcours, étape par étape', 'The path, step by step')}
        </h2>
        <p className="astuce">
          {t(
            'Travail, mariage ou études : pour un long séjour, c’est presque toujours le même parcours. Le COE d’abord, le visa ensuite.',
            'Work, marriage or study: for a long stay, the path is almost always the same. The COE first, then the visa.',
          )}
        </p>
        <ParcoursCoe />

        <section className="bloc">
          <h2 className="bloc-titre">{t('Les papiers pour le visa', 'Documents for the visa')}</h2>
          <p className="astuce">
            {t(
              'À l’ambassade du Japon, à Paris. Les consulats peuvent demander autre chose : regarde leur site.',
              'At the Embassy of Japan in Paris. Consulates may ask for something else: check their website.',
            )}
          </p>
          <ul className="explications explications-serrees">
            {selonLangue(PAPIERS_VISA, PAPIERS_VISA_EN).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <Encadre
          icone={<IconId size={24} stroke={2} />}
          titre={t('Déjà au Japon ?', 'Already in Japan?')}
        >
          <ul>
            {selonLangue(AU_JAPON_VISA, AU_JAPON_VISA_EN).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Encadre>

        <MotsDeroulants titre={t('Les mots du visa', 'Visa words')} mots={MOTS_VISA}>
          <p className="astuce">
            {t(
              'Tu les verras sur ta carte de résident et à l’immigration. Touche un mot pour l’écouter.',
              'You will see them on your residence card and at immigration. Tap a word to hear it.',
            )}
          </p>
          <AlerteVoix etat={etatVoix} />
        </MotsDeroulants>

        <LiensDeroulants
          titre={t('Liens officiels', 'Official links')}
          liens={traduire(LIENS_MON_VISA, LIENS_MON_VISA_EN)}
        />

        <p className="verification">
          {t(
            `Infos vérifiées le ${VISAS_VERIFIE_LE} sur les sites de l’ambassade du Japon en France et de l’Agence des services de l’immigration du Japon. Chaque dossier est différent : en cas de doute, demande à l’ambassade. Les liens ont besoin d’internet.`,
            `Information checked on ${VISAS_VERIFIE_LE_EN} on the websites of the Embassy of Japan in France and Japan’s Immigration Services Agency. Every case is different: if in doubt, ask the embassy. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
