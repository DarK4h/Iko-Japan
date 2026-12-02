// Réglages → Connaissances : pour chaque groupe de kana, « je connais » ou « je ne connais pas ».
//  - Je connais : le groupe passe directement en révision (plus de leçon).
//  - Je ne connais pas : le groupe repart en leçons avec le kana du jour.

import { useState } from 'react'
import EnTete from '../composants/EnTete'
import { PAQUETS } from '../kana'
import { idsDuPaquet } from '../niveau'
import { lireProgression, marquerConnus, marquerInconnus } from '../progression'

export default function EcranConnaissances() {
  // Augmente à chaque changement : l'écran relit la progression.
  const [, setVersion] = useState(0)
  const appris = new Set(lireProgression().appris)

  function basculer(ids: string[], titre: string, connu: boolean) {
    if (connu) {
      const message =
        `Tu ne connais pas les ${titre.toLowerCase()} ?\n\n` +
        'Ils repartiront en leçons avec le kana du jour, et leurs révisions seront effacées.'
      if (!window.confirm(message)) return
      marquerInconnus(ids)
    } else {
      marquerConnus(ids)
    }
    setVersion((v) => v + 1)
  }

  return (
    <>
      <EnTete titre="Connaissances" retour="reglages" />
      <main className="contenu">
        <p className="intro">
          Ce que tu connais déjà passe en révision. Le reste arrive avec le kana du jour.
        </p>

        <ul className="liste-connaissances">
          {PAQUETS.map((p) => {
            const ids = idsDuPaquet(p)
            const faits = ids.filter((id) => appris.has(id)).length
            const connu = faits === ids.length
            return (
              <li key={p.titre} className="connaissance">
                <span className="connaissance-texte">
                  <span className="connaissance-titre">{p.titre}</span>
                  <span className="connaissance-nombre">
                    {faits} / {ids.length}
                  </span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={connu}
                  aria-label={`Je connais les ${p.titre.toLowerCase()}`}
                  className={`interrupteur ${connu ? 'interrupteur-actif' : ''}`}
                  onClick={() => basculer(ids, p.titre, connu)}
                >
                  <span className="interrupteur-texte">{connu ? 'Je connais' : 'À apprendre'}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </main>
    </>
  )
}
