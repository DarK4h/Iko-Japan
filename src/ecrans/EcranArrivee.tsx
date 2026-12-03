// Module « À l'arrivée » : les démarches dans l'ordre, à cocher au fur et à mesure.

import { IconChevronDown } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  ARRIVEE_VERIFIE_LE,
  ETAPES_ARRIVEE,
  enregistrerEtapesFaites,
  lireEtapesFaites,
} from '../data/arrivee'
import { lienVers } from '../navigation'
import { estAuJapon, lireProfil } from '../profil'

export default function EcranArrivee() {
  const [faites, setFaites] = useState<string[]>(lireEtapesFaites)

  function basculer(id: string) {
    const nouvelles = faites.includes(id) ? faites.filter((f) => f !== id) : [...faites, id]
    setFaites(nouvelles)
    enregistrerEtapesFaites(nouvelles)
  }

  const nbFaites = ETAPES_ARRIVEE.filter((e) => faites.includes(e.id)).length
  const total = ETAPES_ARRIVEE.length

  return (
    <>
      <EnTete titre={estAuJapon(lireProfil()) ? 'Administratif' : "À l'arrivée"} retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Les démarches à faire une fois au Japon, dans l'ordre. Coche-les au fur et à mesure.
        </p>

        <div className="progression">
          <div className="progression-texte">
            <span>Démarches faites</span>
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
                    {faite ? 'Fait' : 'Pas encore fait'} : {etape.titre}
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
                    {etape.textes.map((t) => (
                      <p key={t}>{t}</p>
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
          Infos vérifiées le {ARRIVEE_VERIFIE_LE} sur les sites officiels japonais. Les règles
          peuvent changer, et chaque mairie a ses habitudes : en cas de doute, demande sur place.
          Les liens ont besoin d'internet.
        </p>
      </main>
    </>
  )
}
