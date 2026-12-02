// Composant principal : choisit quel écran afficher selon l'adresse.
// À la toute première ouverture, on affiche d'abord le questionnaire de bienvenue.

import { useState } from 'react'
import { useEcran } from './navigation'
import { lireProfil } from './profil'
import EcranAccueil from './ecrans/EcranAccueil'
import EcranApprendre from './ecrans/EcranApprendre'
import EcranBienvenue from './ecrans/EcranBienvenue'
import EcranKana from './ecrans/EcranKana'
import EcranKanaDuJour from './ecrans/EcranKanaDuJour'
import EcranReglages from './ecrans/EcranReglages'
import EcranTableau from './ecrans/EcranTableau'

export default function App() {
  const ecran = useEcran()
  const [questionnaireFait, setQuestionnaireFait] = useState(() => lireProfil() !== null)

  if (!questionnaireFait) return <EcranBienvenue onTermine={() => setQuestionnaireFait(true)} />

  switch (ecran) {
    case 'apprendre':
      return <EcranApprendre />
    case 'kana':
      return <EcranKana />
    case 'tableau':
      return <EcranTableau />
    case 'jour':
      return <EcranKanaDuJour />
    case 'reglages':
      return <EcranReglages />
    default:
      return <EcranAccueil />
  }
}
