// Écran d'accueil : bandeau du compte à rebours, puis les 7 modules en tuiles colorées.

import EnTete from '../composants/EnTete'
import Tuile from '../composants/Tuile'
import { MODULES } from '../modules'
import { compteARebours, lireProfil } from '../profil'
import { useMaintenant } from '../temps'

export default function EcranAccueil() {
  const maintenant = useMaintenant(60_000) // le compteur change tout seul à minuit
  const compte = compteARebours(lireProfil(), maintenant)

  const urgences = MODULES.find((m) => m.id === 'urgences')!
  const autres = MODULES.filter((m) => m.id !== 'urgences')

  return (
    <>
      <EnTete titre="PVT Japan Helper" raccourcis />
      <main className="contenu">
        <section className={`bandeau bandeau-${compte.moment}`}>
          <p className="bandeau-etiquette">{compte.etiquette}</p>
          <p className={compte.moment === 'inconnu' || compte.moment === 'dossier' ? 'bandeau-titre' : 'bandeau-compteur'}>
            {compte.titre}
          </p>
          <p className="bandeau-texte">
            {compte.texte} {compte.jp && <span className="sans-coupure">{compte.jp}</span>}
          </p>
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
