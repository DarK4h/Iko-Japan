// Composant principal : choisit quel écran afficher selon l'adresse.

import { useEcran } from './navigation'
import EcranAccueil from './ecrans/EcranAccueil'
import EcranKana from './ecrans/EcranKana'
import EcranTableau from './ecrans/EcranTableau'

export default function App() {
  const ecran = useEcran()

  switch (ecran) {
    case 'kana':
      return <EcranKana />
    case 'tableau':
      return <EcranTableau />
    default:
      return <EcranAccueil />
  }
}
