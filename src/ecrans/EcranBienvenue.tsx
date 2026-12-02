// Première ouverture de l'appli : quelques questions pour régler le compte à rebours.

import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import { lienVers } from '../navigation'
import { enregistrerProfil } from '../profil'

export default function EcranBienvenue({ onTermine }: { onTermine: () => void }) {
  return (
    <>
      <EnTete titre="Bienvenue !" />
      <main className="contenu">
        <p className="intro">
          <span className="jp">ようこそ</span> (yōkoso) ! Quatre petites questions pour adapter
          l'appli à ton PVT.
        </p>
        <FormulaireProfil
          initial={null}
          texteBouton="C'est parti !"
          onValider={(p) => {
            enregistrerProfil(p)
            onTermine()
          }}
        />
        <p className="deja-compte">
          Tu as déjà un compte ? <a href={lienVers('compte')}>Se connecter</a> pour retrouver ta
          progression.
        </p>
      </main>
    </>
  )
}
