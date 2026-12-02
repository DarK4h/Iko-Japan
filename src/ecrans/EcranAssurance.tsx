// Sous-menu Assurance : les points clés, puis des liens (des propositions, pas des obligations).

import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import { ASSURANCES, ASSURANCE_POINTS_CLES, VERIFIE_LE } from '../data/avantDepart'

export default function EcranAssurance() {
  return (
    <>
      <EnTete titre="Assurance" retour="depart" />
      <main className="contenu">
        <section className="bloc">
          <h2 className="bloc-titre">À savoir</h2>
          <ul className="explications explications-serrees">
            {ASSURANCE_POINTS_CLES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <h2 className="titre-section">Liens utiles</h2>
        <p className="astuce">
          Des propositions pour comparer, pas des obligations. Lis toujours les garanties avant de
          choisir.
        </p>
        <ListeLiens liens={ASSURANCES} />

        <p className="verification">
          Infos vérifiées le {VERIFIE_LE}. Les prix et conditions peuvent changer : la page de
          l'assureur fait foi. Les liens ont besoin d'internet.
        </p>
      </main>
    </>
  )
}
