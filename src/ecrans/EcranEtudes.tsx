// Module « Mes études » (situation « Pour un échange scolaire ») : étudier moins de 90 jours
// sans visa, les types d'échange, le visa étudiant (留学, ryūgaku) avec le parcours du COE,
// le petit boulot des étudiants, l'arrivée, les mots du visa et les liens officiels.

import { IconPlane } from '@tabler/icons-react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import Encadre from '../composants/Encadre'
import EnTete from '../composants/EnTete'
import FichesVisa from '../composants/FichesVisa'
import LiensDeroulants from '../composants/LiensDeroulants'
import ListeRegles from '../composants/ListeRegles'
import MotsDeroulants from '../composants/MotsDeroulants'
import ParcoursCoe from '../composants/ParcoursCoe'
import {
  ETUDES_SANS_VISA,
  ETUDES_SANS_VISA_EN,
  ETUDES_SUR_PLACE,
  ETUDES_SUR_PLACE_EN,
  LIENS_ETUDES,
  LIENS_ETUDES_EN,
  MOTS_VISA,
  PAPIERS_ETUDES,
  PAPIERS_ETUDES_EN,
  REGLES_ETUDIANT,
  REGLES_ETUDIANT_EN,
  TYPES_ECHANGE,
  TYPES_ECHANGE_EN,
  VISAS_VERIFIE_LE,
  VISAS_VERIFIE_LE_EN,
} from '../data/visas'
import { selonLangue, t, traduire } from '../langue'
import { couleursModule } from '../modules'
import { lienVers } from '../navigation'

export default function EcranEtudes() {
  const etatVoix = useVoixJaponaise()

  return (
    <>
      <EnTete titre={t('Mes études', 'My studies')} retour="accueil" module="etudes" />
      <main className="contenu" style={couleursModule('etudes')}>
        <p className="intro">
          {t(
            'Échange universitaire, lycée, école de langue : ce qu’il faut pour étudier au Japon, et les règles du petit boulot.',
            'University exchange, high school, language school: what you need to study in Japan, and the rules for part-time work.',
          )}
        </p>

        <Encadre
          icone={<IconPlane size={24} stroke={2} />}
          titre={t('Moins de 90 jours ? Pas besoin de visa', 'Under 90 days? No visa needed')}
        >
          <p>{t('Tu peux venir sans visa pour :', 'You can come without a visa for:')}</p>
          <ul>
            {selonLangue(ETUDES_SANS_VISA, ETUDES_SANS_VISA_EN).map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p>
            {t(
              'Au-delà de 90 jours, il te faut le visa étudiant.',
              'For more than 90 days, you need a student visa.',
            )}
          </p>
        </Encadre>

        <h2 className="titre-section">{t('Ton échange', 'Your exchange')}</h2>
        <FichesVisa fiches={selonLangue(TYPES_ECHANGE, TYPES_ECHANGE_EN)} />

        <h2 className="titre-section">
          {t('Le visa étudiant', 'The student visa')} (<span lang="ja">留学</span>, ryūgaku)
        </h2>
        <p className="astuce">
          {t(
            'C’est ton école ou ton université au Japon qui demande ton COE.',
            'Your school or university in Japan applies for your COE.',
          )}
        </p>
        <ParcoursCoe />

        <section className="bloc">
          <h2 className="bloc-titre">{t('Les papiers', 'Documents')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(PAPIERS_ETUDES, PAPIERS_ETUDES_EN).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <h2 className="titre-section">{t('Un petit boulot ?', 'A part-time job?')}</h2>
        <ListeRegles regles={traduire(REGLES_ETUDIANT, REGLES_ETUDIANT_EN)} />
        <a className="bouton bouton-secondaire bouton-large" href={lienVers('travail')}>
          {t('Trouver un petit boulot', 'Find a part-time job')}
        </a>

        <h2 className="titre-section">{t('Une fois au Japon', 'Once in Japan')}</h2>
        <div className="bloc">
          <ul className="explications explications-serrees">
            {selonLangue(ETUDES_SUR_PLACE, ETUDES_SUR_PLACE_EN).map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
        <a className="bouton bouton-secondaire bouton-large" href={lienVers('arrivee')}>
          {t('Les démarches pas à pas', 'Paperwork step by step')}
        </a>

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
          liens={traduire(LIENS_ETUDES, LIENS_ETUDES_EN)}
        />

        <p className="verification">
          {t(
            `Infos vérifiées le ${VISAS_VERIFIE_LE} sur les sites de Study in Japan (gouvernement japonais), de l’ambassade du Japon en France, de l’Agence des services de l’immigration du Japon et de service-public.fr. Les liens ont besoin d’internet.`,
            `Information checked on ${VISAS_VERIFIE_LE_EN} on the websites of Study in Japan (Japanese government), the Embassy of Japan in France, Japan’s Immigration Services Agency and service-public.fr. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
