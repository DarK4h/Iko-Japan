// Écran d'accueil : bandeau du compte à rebours, puis les 7 modules en tuiles colorées.

import EnTete from '../composants/EnTete'
import Tuile from '../composants/Tuile'
import { MODULES } from '../modules'

export default function EcranAccueil() {
  const urgences = MODULES.find((m) => m.id === 'urgences')!
  const autres = MODULES.filter((m) => m.id !== 'urgences')

  return (
    <>
      <EnTete titre="PVT Japan Helper" />
      <main className="contenu">
        {/* Le vrai compte à rebours (J-45…) arrive à l'étape suivante, avec le questionnaire. */}
        <section className="bandeau">
          <p className="bandeau-etiquette">Ton PVT au Japon</p>
          <p className="bandeau-titre">Un petit pas chaque jour</p>
          <p className="bandeau-texte">Bientôt ici : ton compte à rebours avant le départ.</p>
        </section>

        <nav className="tuiles" aria-label="Modules">
          {autres.map((m) => (
            <Tuile key={m.id} module={m} />
          ))}
          <Tuile module={urgences} large />
        </nav>
      </main>
    </>
  )
}
