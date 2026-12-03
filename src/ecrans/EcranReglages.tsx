// Réglages : accès à « Mon compte », et changer ses réponses au questionnaire
// (date de départ, niveau…).

import { IconUserCheck, IconUserCircle } from '@tabler/icons-react'
import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import ZoneDangereuse from '../composants/ZoneDangereuse'
import { revenir } from '../navigation'
import { appliquerNiveau } from '../niveau'
import { estEligible, lireDossier } from '../data/dossierPvt'
import {
  avecDateVisa,
  avecFinSejour,
  enregistrerProfil,
  etapeDuProfil,
  lireProfil,
} from '../profil'
import { choisirTheme, useTheme, type Theme } from '../theme'

const THEMES: { id: Theme; texte: string }[] = [
  { id: 'auto', texte: "Auto (comme l'appareil)" },
  { id: 'clair', texte: 'Clair' },
  { id: 'sombre', texte: 'Sombre' },
]

export default function EcranReglages() {
  const profil = lireProfil()
  // Parcours « avant le visa » : l'éligibilité se retrouve ici une fois validée.
  const avantVisa = profil !== null && etapeDuProfil(profil) === 'dossier'
  const eligible = estEligible(lireDossier())
  const theme = useTheme()

  return (
    <>
      <EnTete titre="Réglages" retour="accueil" />
      <main className="contenu">
        <nav className="liste-cartes reglages-compte" aria-label="Compte">
          <CarteMenu
            icone={<IconUserCircle size={30} stroke={1.8} />}
            titre="Mon compte"
            description="Facultatif mais plus pratique : sans compte, aucune synchro entre tes appareils"
            vers="compte"
          />
          <CarteMenu
            icone="あ"
            titre="Connaissances"
            description="Les kana que tu connais déjà"
            vers="connaissances"
          />
          {avantVisa && (
            <CarteMenu
              icone={<IconUserCheck size={30} stroke={1.8} />}
              titre="Mon éligibilité"
              description={
                eligible
                  ? 'Validée ✓ · les 6 conditions du PVT'
                  : 'À vérifier : les 6 conditions du PVT'
              }
              vers="eligibilite"
            />
          )}
        </nav>
        <fieldset className="question reglages-affichage">
          <legend className="question-titre">Affichage</legend>
          <div className="options">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`option ${theme === t.id ? 'option-active' : ''}`}
                aria-pressed={theme === t.id}
                onClick={() => choisirTheme(t.id)}
              >
                {t.texte}
              </button>
            ))}
          </div>
        </fieldset>

        <FormulaireProfil
          initial={lireProfil()}
          texteBouton="Enregistrer"
          onValider={(p) => {
            const ancienNiveau = lireProfil()?.niveau ?? null
            // Le questionnaire ne connaît ni la date du visa ni la fin du séjour : on les garde
            const ancien = lireProfil()
            enregistrerProfil(
              avecFinSejour(
                avecDateVisa(p, ancien?.dateVisa ?? null),
                ancien?.dateFinSejour ?? null,
              ),
            )
            appliquerNiveau(p.niveau, ancienNiveau)
            revenir('accueil') // retour à l'écran d'avant (l'accueil, en général)
          }}
        />
        <ZoneDangereuse />
      </main>
    </>
  )
}
