// Vérifier mon éligibilité : les 6 critères officiels du PVT Japon, à cocher.
// Tout coché = éligible : les étapes suivantes se débloquent sur l'accueil, et cette tuile
// disparaît de l'accueil (l'écran reste accessible depuis les Réglages pour décocher).

import { IconCircleCheck } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  CRITERES_ELIGIBILITE,
  DOSSIER_VERIFIE_LE,
  ELIGIBILITE_REMARQUE,
  LIEN_AMBASSADE,
  enregistrerDossier,
  estEligible,
  lireDossier,
  type ProgressionDossier,
} from '../data/dossierPvt'
import { revenir } from '../navigation'

export default function EcranEligibilite() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  const eligible = estEligible(dossier)
  const nbCoches = CRITERES_ELIGIBILITE.filter((c) => dossier.eligibilite.includes(c.id)).length

  function basculer(id: string) {
    const liste = dossier.eligibilite
    const suite = {
      ...dossier,
      eligibilite: liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id],
    }
    setDossier(suite)
    enregistrerDossier(suite)
  }

  return (
    <>
      <EnTete titre="Mon éligibilité" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Coche chaque condition qui est vraie pour toi. Les 6 sont obligatoires pour le PVT Japon.
        </p>

        <div className="progression">
          <div className="progression-texte">
            <span>Conditions remplies</span>
            <strong>
              {nbCoches} / {CRITERES_ELIGIBILITE.length}
            </strong>
          </div>
          <div className="progression-barre">
            <div
              className="progression-remplie"
              style={{ width: `${(nbCoches / CRITERES_ELIGIBILITE.length) * 100}%` }}
            />
          </div>
        </div>

        <ul className="criteres">
          {CRITERES_ELIGIBILITE.map((c) => {
            const coche = dossier.eligibilite.includes(c.id)
            return (
              <li key={c.id}>
                <label className={`critere ${coche ? 'critere-coche' : ''}`}>
                  <input type="checkbox" checked={coche} onChange={() => basculer(c.id)} />
                  <span className="critere-texte">
                    <span className="critere-titre">{c.texte}</span>
                    {c.detail && <span className="critere-detail">{c.detail}</span>}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>

        {eligible && (
          <section className="eligible" role="status">
            <IconCircleCheck size={40} stroke={1.8} aria-hidden="true" />
            <h2 className="eligible-titre">Tu es éligible au PVT Japon 🎉</h2>
            <p>
              Les étapes suivantes sont débloquées sur l'accueil : prendre rendez-vous, préparer ton
              dossier, le déposer. Tu retrouveras cette liste dans les Réglages.
            </p>
            <button
              type="button"
              className="bouton bouton-large"
              onClick={() => revenir('accueil')}
            >
              Voir les étapes suivantes
            </button>
          </section>
        )}

        <p className="astuce">{ELIGIBILITE_REMARQUE}</p>
        <p className="verification">
          Conditions vérifiées le {DOSSIER_VERIFIE_LE} sur la page officielle de l'ambassade.
        </p>
        <ListeLiens liens={[LIEN_AMBASSADE]} />
      </main>
    </>
  )
}
