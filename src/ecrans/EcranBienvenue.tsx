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
import ChoixLangue from '../composants/ChoixLangue'
import { langue, t } from '../langue'

export default function EcranBienvenue({ onTermine }: { onTermine: () => void }) {
  // Déjà connecté (compte créé juste avant) : on passe directement aux questions.
  const [questions, setQuestions] = useState(etaitConnecte)

  if (!questions) {
    return (
      <>
        <EnTete titre={t('Bienvenue !', 'Welcome!')} />
        <main className="contenu">
          <ChoixLangue className="choix-langue" />
          <p className="intro">
            <span className="jp">ようこそ</span> (yōkoso) !{' '}
            {t(
              "PVT Japan Helper t'accompagne pour ton PVT au Japon : monter ton dossier, préparer ton départ, t'installer sur place et apprendre le japonais de survie.",
              'PVT Japan Helper helps you with your working holiday in Japan: putting your application together, getting ready to leave, settling in and learning survival Japanese.',
            )}
          </p>
          <p className="bienvenue-pays">
            {langue() === 'fr' ? (
              <>
                🇫🇷 Pour l'instant, l'appli est faite pour les <strong>Français</strong> (PVT
                France–Japon). Les profils belges et des autres pays arrivent plus tard.
              </>
            ) : (
              <>
                🇫🇷 For now, the app is made for <strong>French citizens</strong> (France–Japan
                working holiday), and the modules are still in French. Other countries and the
                English modules are coming later.
              </>
            )}
          </p>

          <section className="bienvenue-compte">
            <h2 className="bienvenue-compte-titre">
              <IconCloudCheck size={24} aria-hidden="true" />{' '}
              {t('Crée ton compte (conseillé)', 'Create your account (recommended)')}
            </h2>
            <p>
              {t(
                'Ta progression est sauvegardée en ligne et tu la retrouves sur ton téléphone, ta tablette ou ton ordinateur.',
                'Your progress is saved online, and you get it back on your phone, tablet or computer.',
              )}
            </p>
            <a className="bouton bouton-large" href={lienVers('compte')}>
              {t('Créer un compte ou me connecter', 'Create an account or sign in')}
            </a>
          </section>

          <button
            type="button"
            className="bouton bouton-secondaire bouton-large"
            onClick={() => setQuestions(true)}
          >
            {t('Continuer sans compte', 'Continue without an account')}
          </button>
          <p className="astuce">
            {t(
              "Sans compte, l'appli marche, mais avec des limites : aucune synchro entre tes appareils, tout est perdu si tu changes de téléphone, et certaines fonctions à venir pourraient demander un compte. Tu pourras en créer un plus tard dans les réglages.",
              'Without an account, the app works, but with limits: no sync between your devices, everything is lost if you change phones, and some future features may need an account. You can create one later in the settings.',
            )}
          </p>
        </main>
      </>
    )
  }

  return (
    <>
      <EnTete titre={t('Bienvenue !', 'Welcome!')} />
      <main className="contenu">
        <p className="intro">
          {t(
            "Quatre petites questions pour adapter l'appli à ton PVT.",
            'Four quick questions to fit the app to your working holiday.',
          )}
        </p>
        <FormulaireProfil
          initial={null}
          texteBouton={t("C'est parti !", "Let's go!")}
          avecKana
          onValider={(p, kanaConnus) => {
            enregistrerProfil({ ...p, langue: langue() })
            appliquerNiveau(p.niveau, null)
            marquerConnus(kanaConnus) // passent directement en révision
            onTermine()
          }}
        />
      </main>
    </>
  )
}
