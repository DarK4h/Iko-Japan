// Composant principal : choisit quel écran afficher selon l'adresse.

import { useEcran } from './navigation'
import EcranAccueil from './ecrans/EcranAccueil'
import EcranKana from './ecrans/EcranKana'
import EcranKanaDuJour from './ecrans/EcranKanaDuJour'
import EcranTableau from './ecrans/EcranTableau'

export default function App() {
  const ecran = useEcran()

  switch (ecran) {
    case 'kana':
      return <EcranKana />
    case 'tableau':
      return <EcranTableau />
    case 'jour':
      return <EcranKanaDuJour />
    default:
      return <EcranAccueil />
  }
}
