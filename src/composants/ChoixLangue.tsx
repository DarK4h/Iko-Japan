// Choix de la langue : Français / English.
// Sur l'écran de bienvenue (avant le questionnaire) et dans les Réglages.
// Le titre est écrit dans les deux langues : on le comprend quelle que soit la langue affichée.

import { LANGUES, langue } from '../langue'
import { choisirLangue } from '../profil'

export default function ChoixLangue({ className = '' }: { className?: string }) {
  const actuelle = langue()
  return (
    <fieldset className={`question ${className}`}>
      <legend className="question-titre">Langue / Language</legend>
      <div className="options options-cote">
        {LANGUES.map((l) => (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            className={`option ${actuelle === l.id ? 'option-active' : ''}`}
            aria-pressed={actuelle === l.id}
            onClick={() => choisirLangue(l.id)}
          >
            {l.texte}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
