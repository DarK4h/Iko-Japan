// Message affiché quand le navigateur ne trouve pas de voix japonaise.
// Le détail (tutos, test) est dans le diagnostic juste en dessous.

import type { EtatVoix } from '../audio'
import { t } from '../langue'

export default function AlerteVoix({ etat }: { etat: EtatVoix }) {
  if (etat === 'ok' || etat === 'chargement') return null

  return (
    <div className="alerte">
      {etat === 'non-supportee'
        ? t(
            'Ce navigateur ne sait pas lire à voix haute. Essaie Chrome, Edge ou Safari.',
            'This browser can’t read aloud. Try Chrome, Edge or Safari.',
          )
        : t(
            'Pas de voix japonaise trouvée : le son risque de ne pas marcher. Ouvre « Pas de son ? Diagnostic » juste en dessous.',
            'No Japanese voice found: sound may not work. Open “No sound? Diagnostics” just below.',
          )}
    </div>
  )
}
