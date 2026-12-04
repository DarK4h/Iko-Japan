// « Mon visa » → Mariage et famille : le statut « Conjoint de Japonais » (ce qu'il permet),
// le mariage dans les deux pays, le parcours du COE, les papiers, le bon à savoir,
// les autres statuts de famille et les liens officiels.

import { IconHeartHandshake } from '@tabler/icons-react'
import Encadre from '../composants/Encadre'
import EnTete from '../composants/EnTete'
import FichesVisa from '../composants/FichesVisa'
import LiensDeroulants from '../composants/LiensDeroulants'
import ParcoursCoe from '../composants/ParcoursCoe'
import VisaAuJapon from '../composants/VisaAuJapon'
import {
  BON_A_SAVOIR_CONJOINT,
  BON_A_SAVOIR_CONJOINT_EN,
  CONJOINT_PERMET,
  CONJOINT_PERMET_EN,
  LIENS_VISA_CONJOINT,
  LIENS_VISA_CONJOINT_EN,
  MARIAGE_CAS,
  MARIAGE_CAS_EN,
  PAPIERS_CONJOINT,
  PAPIERS_CONJOINT_EN,
  STATUTS_FAMILLE,
  STATUTS_FAMILLE_EN,
  VISAS_VERIFIE_LE,
  VISAS_VERIFIE_LE_EN,
} from '../data/visas'
import { selonLangue, t, traduire } from '../langue'
import { couleursModule } from '../modules'
import { lienVers } from '../navigation'

export default function EcranVisaConjoint() {
  return (
    <>
      <EnTete
        titre={t('Mariage et famille', 'Marriage and family')}
        retour="mon-visa"
        module="mon-visa"
      />
      <main className="contenu" style={couleursModule('mon-visa')}>
        <p className="intro">
          {t(
            'Tu es marié(e) à une Japonaise ou à un Japonais ? Le statut « Conjoint de Japonais » te permet de vivre au Japon avec elle ou lui.',
            'Married to a Japanese national? The “Spouse of a Japanese national” status lets you live in Japan together.',
          )}
        </p>

        <Encadre
          icone={<IconHeartHandshake size={24} stroke={2} />}
          titre={t('Conjoint de Japonais', 'Spouse of a Japanese national')}
        >
          <p className="encadre-jp">
            <span lang="ja">日本人の配偶者等</span> · Nihonjin no haigūsha tō
          </p>
          <ul>
            {selonLangue(CONJOINT_PERMET, CONJOINT_PERMET_EN).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Encadre>

        <h2 className="titre-section">{t('Le mariage d’abord', 'The marriage first')}</h2>
        <p className="astuce">
          {t(
            'Pour l’immigration japonaise, ton mariage doit être enregistré au Japon et en France.',
            'For Japanese immigration, your marriage must be registered in both Japan and France.',
          )}
        </p>
        <FichesVisa fiches={selonLangue(MARIAGE_CAS, MARIAGE_CAS_EN)} />

        <h2 className="titre-section">{t('Les étapes', 'The steps')}</h2>
        <p className="astuce">
          {t(
            'Ici, c’est ton conjoint (ta conjointe) au Japon qui demande ton COE.',
            'Here, your spouse in Japan applies for your COE.',
          )}
        </p>
        <ParcoursCoe />

        <section className="bloc">
          <h2 className="bloc-titre">{t('Les papiers du COE', 'Documents for the COE')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(PAPIERS_CONJOINT, PAPIERS_CONJOINT_EN).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="bloc">
          <h2 className="bloc-titre">{t('Bon à savoir', 'Good to know')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(BON_A_SAVOIR_CONJOINT, BON_A_SAVOIR_CONJOINT_EN).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <h2 className="titre-section">{t('Les autres visas de famille', 'Other family visas')}</h2>
        <FichesVisa fiches={selonLangue(STATUTS_FAMILLE, STATUTS_FAMILLE_EN)} />

        <VisaAuJapon />

        <a className="bouton bouton-secondaire bouton-large" href={lienVers('mon-visa')}>
          {t('Voir les autres visas', 'See the other visas')}
        </a>

        <LiensDeroulants
          titre={t('Liens officiels', 'Official links')}
          liens={traduire(LIENS_VISA_CONJOINT, LIENS_VISA_CONJOINT_EN)}
        />

        <p className="verification">
          {t(
            `Infos vérifiées le ${VISAS_VERIFIE_LE} sur les sites de l’Agence des services de l’immigration du Japon, de l’ambassade du Japon en France et de service-public.fr. Les liens ont besoin d’internet.`,
            `Information checked on ${VISAS_VERIFIE_LE_EN} on the websites of Japan’s Immigration Services Agency, the Embassy of Japan in France and service-public.fr. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
