// Réglages : accès à « Mon compte », et changer ses réponses au questionnaire
// (date de départ, niveau…).

import { IconUserCircle } from '@tabler/icons-react'
import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import ZoneDangereuse from '../composants/ZoneDangereuse'
import { revenir } from '../navigation'
import { appliquerNiveau } from '../niveau'
import { enregistrerProfil, lireProfil } from '../profil'

export default function EcranReglages() {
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
        </nav>
        <FormulaireProfil
          initial={lireProfil()}
          texteBouton="Enregistrer"
          onValider={(p) => {
            const ancienNiveau = lireProfil()?.niveau ?? null
            enregistrerProfil(p)
            appliquerNiveau(p.niveau, ancienNiveau)
            revenir('accueil') // retour à l'écran d'avant (l'accueil, en général)
          }}
        />
        <ZoneDangereuse />
      </main>
    </>
  )
}
