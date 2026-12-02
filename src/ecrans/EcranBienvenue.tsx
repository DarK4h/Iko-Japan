// Première ouverture de l'appli, en deux temps :
//  1. présentation + compte proposé (conseillé, mais pas obligatoire) ;
//  2. le questionnaire (pseudo, où en es-tu, date, niveau).
// Si la personne se connecte à un compte qui a déjà un profil, le questionnaire est sauté
// (App reçoit le profil par la synchro).

import { IconCloudCheck } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import FormulaireProfil from '../composants/FormulaireProfil'
import { etaitConnecte } from '../compte/compte'
import { lienVers } from '../navigation'
import { appliquerNiveau } from '../niveau'
import { marquerConnus } from '../progression'
import { enregistrerProfil } from '../profil'

export default function EcranBienvenue({ onTermine }: { onTermine: () => void }) {
  // Déjà connecté (compte créé juste avant) : on passe directement aux questions.
  const [questions, setQuestions] = useState(etaitConnecte)

  if (!questions) {
    return (
      <>
        <EnTete titre="Bienvenue !" />
        <main className="contenu">
          <p className="intro">
            <span className="jp">ようこそ</span> (yōkoso) ! PVT Japan Helper t'accompagne pour ton
            PVT au Japon : monter ton dossier, préparer ton départ, t'installer sur place et
            apprendre le japonais de survie.
          </p>
          <p className="bienvenue-pays">
            🇫🇷 Pour l'instant, l'appli est faite pour les <strong>Français</strong> (PVT
            France–Japon). Les profils belges et des autres pays arrivent plus tard.
          </p>

          <section className="bienvenue-compte">
            <h2 className="bienvenue-compte-titre">
              <IconCloudCheck size={24} aria-hidden="true" /> Crée ton compte (conseillé)
            </h2>
            <p>
              Ta progression est sauvegardée en ligne et tu la retrouves sur ton téléphone, ta
              tablette ou ton ordinateur.
            </p>
            <a className="bouton bouton-large" href={lienVers('compte')}>
              Créer un compte ou me connecter
            </a>
          </section>

          <button
            type="button"
            className="bouton bouton-secondaire bouton-large"
            onClick={() => setQuestions(true)}
          >
            Continuer sans compte
          </button>
          <p className="astuce">
            Sans compte, l'appli marche, mais avec des limites : aucune synchro entre tes appareils,
            tout est perdu si tu changes de téléphone, et certaines fonctions à venir pourraient
            demander un compte. Tu pourras en créer un plus tard dans les réglages.
          </p>
        </main>
      </>
    )
  }

  return (
    <>
      <EnTete titre="Bienvenue !" />
      <main className="contenu">
        <p className="intro">Quatre petites questions pour adapter l'appli à ton PVT.</p>
        <FormulaireProfil
          initial={null}
          texteBouton="C'est parti !"
          avecKana
          onValider={(p, kanaConnus) => {
            enregistrerProfil(p)
            appliquerNiveau(p.niveau, null)
            marquerConnus(kanaConnus) // passent directement en révision
            onTermine()
          }}
        />
      </main>
    </>
  )
}
