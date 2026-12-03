// Réglages → Connaissances : pour chaque groupe de kana, « je connais » ou « je ne connais pas ».
//  - Je connais : le groupe passe directement en révision (plus de leçon).
//  - Je ne connais pas : le groupe repart en leçons avec le kana du jour.

import { useState } from 'react'
import EnTete from '../composants/EnTete'
import { PAQUETS } from '../kana'
import { idsDuPaquet } from '../niveau'
import { lireProgression, marquerConnus, marquerInconnus } from '../progression'
import { t } from '../langue'

export default function EcranConnaissances() {
  // Augmente à chaque changement : l'écran relit la progression.
  const [, setVersion] = useState(0)
  const appris = new Set(lireProgression().appris)

  function basculer(ids: string[], titre: string, connu: boolean) {
    if (connu) {
      const message =
        t(
          `Tu ne connais pas les ${titre.toLowerCase()} ?`,
          `You don’t know the ${titre.toLowerCase()}?`,
        ) +
        '\n\n' +
        t(
          'Ils repartiront en leçons avec le kana du jour, et leurs révisions seront effacées.',
          'They’ll come back as lessons with the kana of the day, and their reviews will be erased.',
        )
      if (!window.confirm(message)) return
      marquerInconnus(ids)
    } else {
      marquerConnus(ids)
    }
    setVersion((v) => v + 1)
  }

  return (
    <>
      <EnTete titre={t('Connaissances', 'What I know')} retour="reglages" />
      <main className="contenu">
        <p className="intro">
          {t(
            'Ce que tu connais déjà passe en révision. Le reste arrive avec le kana du jour.',
            'What you already know goes into review. The rest comes with the kana of the day.',
          )}
        </p>

        <ul className="liste-connaissances">
          {PAQUETS.map((p) => {
            const ids = idsDuPaquet(p)
            const faits = ids.filter((id) => appris.has(id)).length
            const connu = faits === ids.length
            const titre = t(p.titre, p.titreEn)
            return (
              <li key={p.titre} className="connaissance">
                <span className="connaissance-texte">
                  <span className="connaissance-titre">{titre}</span>
                  <span className="connaissance-nombre">
                    {faits} / {ids.length}
                  </span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={connu}
                  aria-label={t(
                    `Je connais les ${titre.toLowerCase()}`,
                    `I know the ${titre.toLowerCase()}`,
                  )}
                  className={`interrupteur ${connu ? 'interrupteur-actif' : ''}`}
                  onClick={() => basculer(ids, titre, connu)}
                >
                  <span className="interrupteur-texte">
                    {connu ? t('Je connais', 'I know them') : t('À apprendre', 'To learn')}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </main>
    </>
  )
}
