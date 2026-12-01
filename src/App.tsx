// Composant principal : choisit quel écran afficher selon l'adresse.

import { useEcran } from './navigation'
import EcranAccueil from './ecrans/EcranAccueil'
import EcranKana from './ecrans/EcranKana'

export default function App() {
  const ecran = useEcran()

  switch (ecran) {
    case 'kana':
      return <EcranKana />
    default:
      return <EcranAccueil />
  }
}
