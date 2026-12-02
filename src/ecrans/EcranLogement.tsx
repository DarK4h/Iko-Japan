// Sous-menu Logement : liens utiles classés du plus cher au moins cher, avec budgets approximatifs.

import { IconAlertTriangle } from '@tabler/icons-react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import { LOGEMENT, VERIFIE_LE } from '../data/avantDepart'

export default function EcranLogement() {
  return (
    <>
      <EnTete titre="Logement" retour="depart" />
      <main className="contenu">
        <div className="avertissement" role="note">
          <IconAlertTriangle size={24} stroke={2} aria-hidden="true" />
          <p>
            <strong>Budgets à prendre avec des pincettes.</strong> Ce sont des estimations très
            approximatives (surtout pour Tokyo), qui changent selon le quartier, la saison et la
            chambre. Vérifie toujours le prix sur le site.
          </p>
        </div>

        {LOGEMENT.map((groupe) => (
          <section key={groupe.titre} className="section-liens">
            <h2 className="titre-section">{groupe.titre}</h2>
            <p className="astuce">{groupe.explication}</p>
            <ListeLiens liens={groupe.liens} />
          </section>
        ))}

        <p className="verification">
          Liens vérifiés le {VERIFIE_LE}. Classés du plus cher au moins cher dans chaque groupe.
          Les liens ont besoin d'internet.
        </p>
      </main>
    </>
  )
}
