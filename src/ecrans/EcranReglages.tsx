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
import { avecDateVisa, enregistrerProfil, etapeDuProfil, lireProfil } from '../profil'

export default function EcranReglages() {
  const profil = lireProfil()
  // Parcours « avant le visa » : l'éligibilité se retrouve ici une fois validée.
  const avantVisa = profil !== null && etapeDuProfil(profil) === 'dossier'
  const eligible = estEligible(lireDossier())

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
        <FormulaireProfil
          initial={lireProfil()}
          texteBouton="Enregistrer"
          onValider={(p) => {
            const ancienNiveau = lireProfil()?.niveau ?? null
            // Le questionnaire ne connaît pas la date du visa : on la garde
            enregistrerProfil(avecDateVisa(p, lireProfil()?.dateVisa ?? null))
            appliquerNiveau(p.niveau, ancienNiveau)
            revenir('accueil') // retour à l'écran d'avant (l'accueil, en général)
          }}
        />
        <ZoneDangereuse />
      </main>
    </>
  )
}
