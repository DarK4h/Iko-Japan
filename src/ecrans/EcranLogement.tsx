// Sous-menu Logement : liens utiles, sans estimation de prix (à regarder sur chaque site).

import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import { LOGEMENT, VERIFIE_LE } from '../data/avantDepart'

export default function EcranLogement() {
  return (
    <>
      <EnTete titre="Logement" retour="accueil" />
      <main className="contenu">
        {LOGEMENT.map((groupe) => (
          <section key={groupe.titre} className="section-liens">
            <h2 className="titre-section">{groupe.titre}</h2>
            <p className="astuce">{groupe.explication}</p>
            <ListeLiens liens={groupe.liens} />
          </section>
        ))}

        <p className="verification">
          Liens vérifiés le {VERIFIE_LE}. Les prix changent souvent : regarde directement sur
          chaque site. Les liens ont besoin d'internet.
        </p>
      </main>
    </>
  )
}
