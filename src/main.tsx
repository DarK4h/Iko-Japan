import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { chargerAuth, etaitConnecte } from './compte/compte'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Si quelqu'un était connecté, on charge Firebase en arrière-plan pour relancer la synchro.
// Sans compte, Firebase n'est jamais téléchargé.
if (etaitConnecte()) {
  chargerAuth().catch(() => {
    // hors ligne au démarrage : la synchro reprendra à la prochaine ouverture
  })
}
