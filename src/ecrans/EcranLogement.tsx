// Sous-menu Logement : liens utiles, repliés par groupe, sans estimation de prix
// (à regarder sur chaque site).

import EnTete from '../composants/EnTete'
import LiensDeroulants from '../composants/LiensDeroulants'
import {
  LOGEMENT as LOGEMENT_FR,
  LOGEMENT_EN,
  VERIFIE_LE,
  VERIFIE_LE_EN,
} from '../data/avantDepart'
import { langue, t, traduire } from '../langue'

export default function EcranLogement() {
  // Les groupes dans la langue de l'appli (les adresses des liens ne changent pas)
  const LOGEMENT = LOGEMENT_FR.map((g, i) => {
    const tr = LOGEMENT_EN[i]
    if (langue() !== 'en' || !tr) return g
    return { titre: tr.titre, explication: tr.explication, liens: traduire(g.liens, tr.liens) }
  })
  return (
    <>
      <EnTete titre={t('Logement', 'Housing')} retour="accueil" />
      <main className="contenu">
        {LOGEMENT.map((groupe) => (
          <LiensDeroulants key={groupe.titre} titre={groupe.titre} liens={groupe.liens}>
            <p className="astuce">{groupe.explication}</p>
          </LiensDeroulants>
        ))}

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
