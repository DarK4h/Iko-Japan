// « Mon visa » → Travail et business : le voyage d'affaires sans visa (moins de 90 jours),
// ce qui demande un visa de travail même pour quelques jours, les statuts de travail,
// le parcours du COE, le bon à savoir et les liens officiels.

import { IconAlertTriangle, IconBriefcase } from '@tabler/icons-react'
import Encadre from '../composants/Encadre'
import EnTete from '../composants/EnTete'
import FichesVisa from '../composants/FichesVisa'
import LiensDeroulants from '../composants/LiensDeroulants'
import ParcoursCoe from '../composants/ParcoursCoe'
import VisaAuJapon from '../composants/VisaAuJapon'
import {
  AFFAIRES_SANS_VISA,
  AFFAIRES_SANS_VISA_EN,
  ATTENTION_TRAVAIL,
  ATTENTION_TRAVAIL_EN,
  BON_A_SAVOIR_VISA_TRAVAIL,
  BON_A_SAVOIR_VISA_TRAVAIL_EN,
  LIENS_VISA_TRAVAIL,
  LIENS_VISA_TRAVAIL_EN,
  STATUTS_TRAVAIL,
  STATUTS_TRAVAIL_EN,
  VISAS_VERIFIE_LE,
  VISAS_VERIFIE_LE_EN,
} from '../data/visas'
import { selonLangue, t, traduire } from '../langue'
import { couleursModule } from '../modules'
import { lienVers } from '../navigation'

export default function EcranVisaTravail() {
  return (
    <>
      <EnTete
        titre={t('Travail et business', 'Work and business')}
        retour="mon-visa"
        module="mon-visa"
      />
      <main className="contenu" style={couleursModule('mon-visa')}>
        <p className="intro">
          {t(
            'Un emploi, une mutation ou une entreprise au Japon : quel visa, et comment l’obtenir.',
            'A job, a transfer or a company in Japan: which visa, and how to get it.',
          )}
        </p>

        <Encadre
          icone={<IconBriefcase size={24} stroke={2} />}
          titre={t(
            'Un voyage d’affaires de moins de 90 jours ? Pas de visa',
            'A business trip of under 90 days? No visa',
          )}
        >
          <p>{t('Tu peux venir sans visa pour :', 'You can come without a visa for:')}</p>
          <ul>
            {selonLangue(AFFAIRES_SANS_VISA, AFFAIRES_SANS_VISA_EN).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Encadre>

        <Encadre
          attention
          icone={<IconAlertTriangle size={24} stroke={2} />}
          titre={t(
            'Même pour quelques jours, un visa de travail est obligatoire pour :',
            'Even for a few days, you need a work visa for:',
          )}
        >
          <ul>
            {selonLangue(ATTENTION_TRAVAIL, ATTENTION_TRAVAIL_EN).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Encadre>

        <h2 className="titre-section">{t('Les visas de travail', 'Work visas')}</h2>
        <p className="astuce">
          {t(
            'Au Japon, ton « visa » s’appelle un statut de résidence (在留資格, zairyū shikaku). Voici les plus courants pour travailler :',
            'In Japan, your “visa” is called a status of residence (在留資格, zairyū shikaku). The most common ones for working:',
          )}
        </p>
        <FichesVisa fiches={selonLangue(STATUTS_TRAVAIL, STATUTS_TRAVAIL_EN)} />

        <h2 className="titre-section">{t('Les étapes', 'The steps')}</h2>
        <p className="astuce">
          {t(
            'C’est ton futur employeur au Japon qui demande ton COE : trouve ton travail d’abord.',
            'Your future employer in Japan applies for your COE: find your job first.',
          )}
        </p>
        <ParcoursCoe />

        <section className="bloc">
          <h2 className="bloc-titre">{t('Bon à savoir', 'Good to know')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(BON_A_SAVOIR_VISA_TRAVAIL, BON_A_SAVOIR_VISA_TRAVAIL_EN).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <a className="bouton bouton-secondaire bouton-large" href={lienVers('travail')}>
          {t('Les sites pour chercher un emploi', 'Websites to look for a job')}
        </a>

        <VisaAuJapon />

        <a className="bouton bouton-secondaire bouton-large" href={lienVers('mon-visa')}>
          {t('Voir les autres visas', 'See the other visas')}
        </a>

        <LiensDeroulants
          titre={t('Liens officiels', 'Official links')}
          liens={traduire(LIENS_VISA_TRAVAIL, LIENS_VISA_TRAVAIL_EN)}
        />

        <p className="verification">
          {t(
            `Infos vérifiées le ${VISAS_VERIFIE_LE} sur les sites de l’ambassade du Japon en France, de l’Agence des services de l’immigration du Japon et de Study in Japan (gouvernement japonais). Les liens ont besoin d’internet.`,
            `Information checked on ${VISAS_VERIFIE_LE_EN} on the websites of the Embassy of Japan in France, Japan’s Immigration Services Agency and Study in Japan (Japanese government). Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
