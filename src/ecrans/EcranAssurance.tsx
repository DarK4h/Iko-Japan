// Sous-menu Assurance : les points clés, puis des liens (des propositions, pas des obligations).

import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import ListeLiens from '../composants/ListeLiens'
import {
  ASSURANCES,
  ASSURANCES_EN,
  ASSURANCE_POINTS_CLES,
  ASSURANCE_POINTS_CLES_EN,
  VERIFIE_LE,
  VERIFIE_LE_EN,
} from '../data/avantDepart'
import { selonLangue, t, traduire } from '../langue'

export default function EcranAssurance() {
  return (
    <>
      <EnTete titre={t('Assurance', 'Insurance')} retour="depart" module="depart" />
      <main className="contenu" style={couleursModule('depart')}>
        <section className="bloc">
          <h2 className="bloc-titre">{t('À savoir', 'Good to know')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(ASSURANCE_POINTS_CLES, ASSURANCE_POINTS_CLES_EN).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <h2 className="titre-section">{t('Liens utiles', 'Useful links')}</h2>
        <p className="astuce">
          {t(
            'Des propositions pour comparer, pas des obligations. Lis toujours les garanties avant de choisir.',
            'Suggestions to compare, not obligations. Always read the cover before choosing.',
          )}
        </p>
        <ListeLiens liens={traduire(ASSURANCES, ASSURANCES_EN)} />

        <p className="verification">
          {t(
            `Infos vérifiées le ${VERIFIE_LE}. Les prix et conditions peuvent changer : la page de l'assureur fait foi. Les liens ont besoin d'internet.`,
            `Information checked on ${VERIFIE_LE_EN}. Prices and conditions can change: the insurer's page is what counts. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
