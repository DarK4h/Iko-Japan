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
import ChoixLangue from '../composants/ChoixLangue'
import { t } from '../langue'
import { avecReglagesGardes, enregistrerProfil, etapeDuProfil, lireProfil } from '../profil'
import { choisirTheme, useTheme, type Theme } from '../theme'

const THEMES: { id: Theme; texte: string; texteEn: string }[] = [
  { id: 'auto', texte: "Auto (comme l'appareil)", texteEn: 'Auto (same as device)' },
  { id: 'clair', texte: 'Clair', texteEn: 'Light' },
  { id: 'sombre', texte: 'Sombre', texteEn: 'Dark' },
]

export default function EcranReglages() {
  const profil = lireProfil()
  // Parcours « avant le visa » : l'éligibilité se retrouve ici une fois validée.
  const avantVisa = profil !== null && etapeDuProfil(profil) === 'dossier'
  const eligible = estEligible(lireDossier())
  const theme = useTheme()

  return (
    <>
      <EnTete titre={t('Réglages', 'Settings')} retour="accueil" />
      <main className="contenu">
        <nav className="liste-cartes reglages-compte" aria-label={t('Compte', 'Account')}>
          <CarteMenu
            icone={<IconUserCircle size={30} stroke={1.8} />}
            titre={t('Mon compte', 'My account')}
            description={t(
              'Facultatif mais plus pratique : sans compte, aucune synchro entre tes appareils',
              'Optional but handier: without an account, no sync between your devices',
            )}
            vers="compte"
          />
          <CarteMenu
            icone="あ"
            titre={t('Connaissances', 'What I know')}
            description={t('Les kana que tu connais déjà', 'The kana you already know')}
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
        <ChoixLangue className="choix-langue" />

        <fieldset className="question reglages-affichage">
          <legend className="question-titre">{t('Affichage', 'Display')}</legend>
          <div className="options">
            {THEMES.map((th) => (
              <button
                key={th.id}
                type="button"
                className={`option ${theme === th.id ? 'option-active' : ''}`}
                aria-pressed={theme === th.id}
                onClick={() => choisirTheme(th.id)}
              >
                {t(th.texte, th.texteEn)}
              </button>
            ))}
          </div>
        </fieldset>

        <FormulaireProfil
          initial={lireProfil()}
          texteBouton={t('Enregistrer', 'Save')}
          onValider={(p) => {
            const ancienNiveau = lireProfil()?.niveau ?? null
            // Garde la date du visa, la fin du séjour et la langue (le questionnaire ne les a pas)
            enregistrerProfil(avecReglagesGardes(p, lireProfil()))
            appliquerNiveau(p.niveau, ancienNiveau)
            revenir('accueil') // retour à l'écran d'avant (l'accueil, en général)
          }}
        />
        <ZoneDangereuse />
      </main>
    </>
  )
}
