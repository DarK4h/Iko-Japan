// Composant principal : choisit quel écran afficher selon l'adresse.
// À la toute première ouverture, on affiche d'abord le questionnaire de bienvenue.

import { useState, type ReactNode } from 'react'
import { sensNavigation, useEcran, type Ecran } from './navigation'
import { lireProfil } from './profil'
import EcranAccueil from './ecrans/EcranAccueil'
import EcranApprendre from './ecrans/EcranApprendre'
import EcranArrivee from './ecrans/EcranArrivee'
import EcranAssurance from './ecrans/EcranAssurance'
import EcranAvantDepart from './ecrans/EcranAvantDepart'
import EcranBienvenue from './ecrans/EcranBienvenue'
import EcranCompte from './ecrans/EcranCompte'
import EcranDocuments from './ecrans/EcranDocuments'
import EcranKana from './ecrans/EcranKana'
import EcranKanaDuJour from './ecrans/EcranKanaDuJour'
import EcranLogement from './ecrans/EcranLogement'
import EcranReglages from './ecrans/EcranReglages'
import EcranTableau from './ecrans/EcranTableau'

function choisirEcran(ecran: Ecran): ReactNode {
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
    case 'depart':
      return <EcranAvantDepart />
    case 'documents':
      return <EcranDocuments titre="Visa et documents" retour="depart" ids={['visa']} />
    case 'carte':
      return <EcranDocuments titre="Carte de résident" retour="accueil" ids={['zairyu']} />
    case 'assurance':
      return <EcranAssurance />
    case 'arrivee':
      return <EcranArrivee />
    case 'compte':
      return <EcranCompte />
    case 'logement':
      return <EcranLogement />
    default:
      return <EcranAccueil />
  }
}

export default function App() {
  const ecran = useEcran()
  const [questionnaireFait, setQuestionnaireFait] = useState(() => lireProfil() !== null)

  if (!questionnaireFait) return <EcranBienvenue onTermine={() => setQuestionnaireFait(true)} />

  // Petite animation de glissement à chaque changement d'écran (voir .page dans index.css).
  // « key » change avec l'écran : React recrée le bloc, donc l'animation se rejoue.
  return (
    <div key={ecran} className={`page page-${sensNavigation()}`}>
      {choisirEcran(ecran)}
    </div>
  )
}
