// Vérifier mon éligibilité : les 6 critères officiels du PVT Japon, à cocher.
// Tout coché = éligible : les étapes suivantes se débloquent sur l'accueil, et cette tuile
// disparaît de l'accueil (l'écran reste accessible depuis les Réglages pour décocher).

import { IconCircleCheck } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  CRITERES_ELIGIBILITE as CRITERES_FR,
  CRITERES_ELIGIBILITE_EN,
  DOSSIER_VERIFIE_LE,
  DOSSIER_VERIFIE_LE_EN,
  ELIGIBILITE_REMARQUE,
  ELIGIBILITE_REMARQUE_EN,
  LIEN_AMBASSADE,
  LIEN_AMBASSADE_EN,
  enregistrerDossier,
  estEligible,
  lireDossier,
  type ProgressionDossier,
} from '../data/dossierPvt'
import { selonLangue, t, traduire } from '../langue'
import { revenir } from '../navigation'

export default function EcranEligibilite() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  const CRITERES_ELIGIBILITE = traduire(CRITERES_FR, CRITERES_ELIGIBILITE_EN)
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
      <EnTete titre={t('Mon éligibilité', 'Am I eligible?')} retour="accueil" />
      <main className="contenu">
        <p className="intro">
          {t(
            'Coche chaque condition qui est vraie pour toi. Les 6 sont obligatoires pour le PVT Japon.',
            'Tick each condition that is true for you. All 6 are required for the Japan Working Holiday visa.',
          )}
        </p>

        <div className="progression">
          <div className="progression-texte">
            <span>{t('Conditions remplies', 'Conditions met')}</span>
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
            <h2 className="eligible-titre">
              {t(
                'Tu es éligible au PVT Japon 🎉',
                'You are eligible for the Japan Working Holiday 🎉',
              )}
            </h2>
            <p>
              {t(
                "Les étapes suivantes sont débloquées sur l'accueil : prendre rendez-vous, préparer ton dossier, le déposer. Tu retrouveras cette liste dans les Réglages.",
                'The next steps are unlocked on the home screen: book an appointment, prepare your application, submit it. You will find this list again in Settings.',
              )}
            </p>
            <button
              type="button"
              className="bouton bouton-large"
              onClick={() => revenir('accueil')}
            >
              {t('Voir les étapes suivantes', 'See the next steps')}
            </button>
          </section>
        )}

        <p className="astuce">{selonLangue(ELIGIBILITE_REMARQUE, ELIGIBILITE_REMARQUE_EN)}</p>
        <p className="verification">
          {t(
            `Conditions vérifiées le ${DOSSIER_VERIFIE_LE} sur la page officielle de l'ambassade.`,
            `Conditions checked on ${DOSSIER_VERIFIE_LE_EN} on the embassy's official page. This journey is for French citizens applying in France.`,
          )}
        </p>
        <ListeLiens liens={traduire([LIEN_AMBASSADE], [LIEN_AMBASSADE_EN])} />
      </main>
    </>
  )
}
