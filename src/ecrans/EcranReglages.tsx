// Réglages : changer ses réponses au questionnaire (date de départ, niveau…).

import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import { lienVers } from '../navigation'
import { enregistrerProfil, lireProfil } from '../profil'

export default function EcranReglages() {
  return (
    <>
      <EnTete titre="Réglages" retour="accueil" />
      <main className="contenu">
        <FormulaireProfil
          initial={lireProfil()}
          texteBouton="Enregistrer"
          onValider={(p) => {
            enregistrerProfil(p)
            window.location.hash = lienVers('accueil') // retour à l'accueil
          }}
        />
      </main>
    </>
  )
}
