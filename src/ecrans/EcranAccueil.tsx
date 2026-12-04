// Écran d'accueil : bandeau du compte à rebours, puis les modules en tuiles colorées.
// Profil « Je prépare mon dossier PVT » (pas encore de visa) : les tuiles du parcours visa
// (éligibilité, rendez-vous, dossier, dépôt, visa obtenu) et Apprendre. Voir modulesAvantVisa.
// Le reste de l'appli arrive avec le visa.

import CompteVisa from '../composants/CompteVisa'
import EnTete from '../composants/EnTete'
import Salut from '../composants/Salut'
import Tuile from '../composants/Tuile'
import { lireDossier } from '../data/dossierPvt'
import { modulesAvantVisa, modulesDuMoment } from '../modules'
import {
  avecCarteResident,
  compteARebours,
  estAuJapon,
  etapeDuProfil,
  lireProfil,
  situationDuProfil,
  typeVisaDuProfil,
} from '../profil'
import { useMaintenant } from '../temps'
import { t } from '../langue'

// Tuiles sur toute la largeur dans le parcours « avant le visa »
const TUILES_LARGES = new Set(['eligibilite', 'visa-obtenu', 'explorer'])
// Voyage : « Préparer mon voyage » en grand, en haut ; au Japon, « À proximité » aussi
// et « Carte interactive » en grand, en bas
const EN_HAUT_LARGE = new Set(['aujourdhui', 'voyage', 'proximite', 'explorer'])

export default function EcranAccueil() {
  const maintenant = useMaintenant(60_000) // le compteur change tout seul à minuit
  const profil = lireProfil()
  const compte = compteARebours(profil, maintenant)
  const avantVisa = profil !== null && etapeDuProfil(profil) === 'dossier'

  // Les modules selon la situation (voyage, PVT…) ; « Urgences » en grand, sous les autres
  const modules = modulesDuMoment(
    estAuJapon(profil, maintenant),
    situationDuProfil(profil),
    typeVisaDuProfil(profil),
  )
  const urgences = modules.find((m) => m.id === 'urgences')
  const autres = modules.filter((m) => m.id !== 'urgences')
  // « Carte interactive » en grand, sauf si elle peut boucher le trou de la grille à 2 colonnes
  // (nombre impair de petites tuiles) : elle prend alors la place libre à côté de la dernière.
  const petites = autres.filter((m) => !EN_HAUT_LARGE.has(m.id)).length
  const estLarge = (id: string) =>
    EN_HAUT_LARGE.has(id) && !(id === 'explorer' && petites % 2 === 1)

  return (
    <>
      <EnTete titre="Ikō Japan" raccourcis carte={avecCarteResident(profil)} />
      <main className="contenu">
        <Salut pseudo={profil?.pseudo} maintenant={maintenant} />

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

        {profil?.dateVisa && etapeDuProfil(profil) === 'visa' && (
          <CompteVisa dateVisa={profil.dateVisa} />
        )}

        <h2 className="accueil-question">
          {t("Que vas-tu faire aujourd'hui ?", 'What will you do today?')}
        </h2>

        {avantVisa ? (
          <nav className="tuiles tuiles-avant-visa" aria-label="Modules">
            {modulesAvantVisa(lireDossier()).map((m) => (
              <Tuile key={m.id} module={m} large={TUILES_LARGES.has(m.id)} />
            ))}
          </nav>
        ) : (
          <nav className="tuiles" aria-label="Modules">
            {autres.map((m) => (
              <Tuile key={m.id} module={m} large={estLarge(m.id)} />
            ))}
            {urgences && <Tuile module={urgences} large />}
          </nav>
        )}
      </main>
    </>
  )
}
