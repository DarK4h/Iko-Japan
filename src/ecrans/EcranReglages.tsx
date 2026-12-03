// Réglages : accès à « Mon compte », et changer ses réponses au questionnaire
// (date de départ, niveau…).

import { IconLanguage, IconSunMoon, IconUserCheck, IconUserCircle } from '@tabler/icons-react'
import { couleursModule } from '../modules'
import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import ZoneDangereuse from '../composants/ZoneDangereuse'
import { revenir } from '../navigation'
import { appliquerNiveau } from '../niveau'
import { estEligible, lireDossier } from '../data/dossierPvt'
import ChoixListe from '../composants/ChoixListe'
import { LANGUES, langue, t } from '../langue'
import {
  avecReglagesGardes,
  choisirLangue,
  enregistrerProfil,
  etapeDuProfil,
  lireProfil,
} from '../profil'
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
      <EnTete titre={t('Réglages', 'Settings')} retour="accueil" module="reglages" />
      <main className="contenu" style={couleursModule('reglages')}>
        <nav className="liste-cartes reglages-compte" aria-label={t('Compte', 'Account')}>
          <CarteMenu
            icone={<IconUserCircle size={30} stroke={1.8} />}
            titre={t('Mon compte', 'My account')}
            description={t(
              'Facultatif mais plus pratique : sans compte, aucune synchro entre tes appareils',
              'Optional but handier: without an account, no sync between your devices',
            )}
            vers="compte"
            couleur="apprendre"
          />
          <CarteMenu
            icone="あ"
            titre={t('Connaissances', 'What I know')}
            description={t('Les kana que tu connais déjà', 'The kana you already know')}
            vers="connaissances"
            couleur="travail"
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
              couleur="arrivee"
            />
          )}
        </nav>
        <div className="reglages-groupe">
          {/* Titre dans les deux langues : on le comprend quelle que soit la langue affichée */}
          <ChoixListe
            titre="Langue / Language"
            icone={<IconLanguage size={20} stroke={2} />}
            couleur="pratique"
            valeur={langue()}
            onChoisir={choisirLangue}
            options={LANGUES.map((l) => ({ id: l.id, texte: l.texte, lang: l.id }))}
          />
          <ChoixListe
            titre={t('Affichage', 'Display')}
            icone={<IconSunMoon size={20} stroke={2} />}
            couleur="depart"
            valeur={theme}
            onChoisir={choisirTheme}
            options={THEMES.map((th) => ({
              id: th.id,
              texte: t(th.texte, th.texteEn),
              court: th.id === 'auto' ? 'Auto' : undefined,
            }))}
          />
        </div>

        <FormulaireProfil
          initial={lireProfil()}
          texteBouton={t('Enregistrer', 'Save')}
          compact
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
