// Écran d'accueil : bandeau du compte à rebours, puis les modules en tuiles colorées.
// Profil « Je prépare mon dossier PVT » (pas encore de visa) : seulement deux tuiles,
// Apprendre et Mon visa PVT. Le reste de l'appli arrive avec le visa.

import EnTete from '../composants/EnTete'
import Tuile from '../composants/Tuile'
import { MODULES, MODULE_VISA_PVT } from '../modules'
import { compteARebours, etapeDuProfil, lireProfil } from '../profil'
import { useMaintenant } from '../temps'

export default function EcranAccueil() {
  const maintenant = useMaintenant(60_000) // le compteur change tout seul à minuit
  const profil = lireProfil()
  const compte = compteARebours(profil, maintenant)
  const avantVisa = profil !== null && etapeDuProfil(profil) === 'dossier'

  const urgences = MODULES.find((m) => m.id === 'urgences')!
  const apprendre = MODULES.find((m) => m.id === 'apprendre')!
  const autres = MODULES.filter((m) => m.id !== 'urgences')

  return (
    <>
      <EnTete titre="PVT Japan Helper" raccourcis carte={!avantVisa} />
      <main className="contenu">
        <section className={`bandeau bandeau-${compte.moment}`}>
          <p className="bandeau-etiquette">{compte.etiquette}</p>
          <p
            className={
              compte.moment === 'inconnu' || compte.moment === 'dossier'
                ? 'bandeau-titre'
                : 'bandeau-compteur'
            }
          >
            {compte.titre}
          </p>
          <p className="bandeau-texte">
            {compte.texte} {compte.jp && <span className="sans-coupure">{compte.jp}</span>}
          </p>
        </section>

        {avantVisa ? (
          <nav className="tuiles" aria-label="Modules">
            <Tuile module={MODULE_VISA_PVT} large />
            <Tuile module={apprendre} large />
          </nav>
        ) : (
          <nav className="tuiles" aria-label="Modules">
            {autres.map((m) => (
              <Tuile key={m.id} module={m} />
            ))}
            <Tuile module={urgences} large />
          </nav>
        )}
      </main>
    </>
  )
}
