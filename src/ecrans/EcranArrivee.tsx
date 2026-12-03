// Module « À l'arrivée » : les démarches dans l'ordre, à cocher au fur et à mesure.

import { IconChevronDown } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import ListeLiens from '../composants/ListeLiens'
import {
  ARRIVEE_VERIFIE_LE,
  ARRIVEE_VERIFIE_LE_EN,
  ETAPES_ARRIVEE as ETAPES_ARRIVEE_FR,
  ETAPES_ARRIVEE_EN,
  enregistrerEtapesFaites,
  lireEtapesFaites,
} from '../data/arrivee'
import { langue, t, traduire } from '../langue'
import { lienVers } from '../navigation'
import { estAuJapon, lireProfil } from '../profil'

export default function EcranArrivee() {
  const [faites, setFaites] = useState<string[]>(lireEtapesFaites)
  // Les étapes dans la langue de l'appli (en anglais : mêmes liens et mêmes raccourcis)
  const ETAPES_ARRIVEE = ETAPES_ARRIVEE_FR.map((e, i) => {
    const tr = ETAPES_ARRIVEE_EN[i]
    if (langue() !== 'en' || !tr) return e
    return {
      ...e,
      titre: tr.titre,
      quand: tr.quand,
      textes: tr.textes,
      liens: e.liens && traduire(e.liens, tr.liens ?? []),
      raccourci: e.raccourci && {
        ...e.raccourci,
        libelle: tr.raccourciLibelle ?? e.raccourci.libelle,
      },
    }
  })

  function basculer(id: string) {
    const nouvelles = faites.includes(id) ? faites.filter((f) => f !== id) : [...faites, id]
    setFaites(nouvelles)
    enregistrerEtapesFaites(nouvelles)
  }

  const nbFaites = ETAPES_ARRIVEE.filter((e) => faites.includes(e.id)).length
  const total = ETAPES_ARRIVEE.length

  return (
    <>
      <EnTete
        titre={
          estAuJapon(lireProfil())
            ? t('Administratif', 'Paperwork')
            : t("À l'arrivée", 'On arrival')
        }
        retour="accueil"
        module="arrivee"
      />
      <main className="contenu" style={couleursModule('arrivee')}>
        <p className="intro">
          {t(
            "Les démarches à faire une fois au Japon, dans l'ordre. Coche-les au fur et à mesure.",
            'The paperwork to do once in Japan, in order. Tick them off as you go.',
          )}
        </p>

        <div className="progression">
          <div className="progression-texte">
            <span>{t('Démarches faites', 'Steps done')}</span>
            <strong>
              {nbFaites} / {total}
            </strong>
          </div>
          <div className="progression-barre">
            <div
              className="progression-remplie"
              style={{ width: `${(nbFaites / total) * 100}%` }}
            />
          </div>
        </div>

        <ol className="etapes">
          {ETAPES_ARRIVEE.map((etape, i) => {
            const faite = faites.includes(etape.id)
            return (
              <li key={etape.id} className={`etape-arrivee ${faite ? 'etape-faite' : ''}`}>
                <label className="etape-coche">
                  <input type="checkbox" checked={faite} onChange={() => basculer(etape.id)} />
                  <span className="sr-only">
                    {faite ? t('Fait :', 'Done:') : t('Pas encore fait :', 'Not done yet:')}{' '}
                    {etape.titre}
                  </span>
                </label>

                <details className="etape-details">
                  <summary>
                    <span className="etape-numero">{i + 1}</span>
                    <span className="etape-entete">
                      <span className="etape-titre">{etape.titre}</span>
                      <span className="etape-quand">{etape.quand}</span>
                    </span>
                    <IconChevronDown className="etape-chevron" size={22} aria-hidden="true" />
                  </summary>

                  <div className="etape-contenu">
                    {etape.textes.map((tx) => (
                      <p key={tx}>{tx}</p>
                    ))}
                    {etape.raccourci && (
                      <a
                        className="bouton bouton-secondaire bouton-large"
                        href={lienVers(etape.raccourci.ecran)}
                      >
                        {etape.raccourci.libelle}
                      </a>
                    )}
                    {etape.liens && <ListeLiens liens={etape.liens} />}
                  </div>
                </details>
              </li>
            )
          })}
        </ol>

        <p className="verification">
          {t(
            `Infos vérifiées le ${ARRIVEE_VERIFIE_LE} sur les sites officiels japonais. Les règles peuvent changer, et chaque mairie a ses habitudes : en cas de doute, demande sur place. Les liens ont besoin d'internet.`,
            `Information checked on ${ARRIVEE_VERIFIE_LE_EN} on official Japanese websites. Rules can change, and each city hall has its own habits: if in doubt, ask there. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
