// Message affiché quand le navigateur ne trouve pas de voix japonaise.
// Le détail (tutos, test) est dans le diagnostic juste en dessous.

import type { EtatVoix } from '../audio'

export default function AlerteVoix({ etat }: { etat: EtatVoix }) {
  if (etat === 'ok' || etat === 'chargement') return null

  return (
    <div className="alerte">
      {etat === 'non-supportee'
        ? 'Ce navigateur ne sait pas lire à voix haute. Essaie Chrome, Edge ou Safari.'
        : 'Pas de voix japonaise trouvée : le son risque de ne pas marcher. Ouvre « Pas de son ? Diagnostic » juste en dessous.'}
    </div>
  )
}
