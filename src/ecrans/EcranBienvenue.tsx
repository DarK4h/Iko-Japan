// Première ouverture de l'appli : quelques questions pour régler le compte à rebours.

import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import { enregistrerProfil } from '../profil'

export default function EcranBienvenue({ onTermine }: { onTermine: () => void }) {
  return (
    <>
      <EnTete titre="Bienvenue !" />
      <main className="contenu">
        <p className="intro">
          <span className="jp">ようこそ</span> (yōkoso) ! Trois petites questions pour adapter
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
      </main>
    </>
  )
}
