// Préparer mon dossier : les 8 pièces à apporter le jour du dépôt, avec leurs pièges,
// à cocher au fur et à mesure. Ce qui est coché est synchronisé avec le compte.

import { IconAlertTriangle, IconChevronDown } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  DOSSIER_VERIFIE_LE,
  LIEN_AMBASSADE,
  LIEN_TUTO_PVTISTES,
  PIECES_DOSSIER,
  enregistrerDossier,
  lireDossier,
  nbPiecesPretes,
  type ProgressionDossier,
} from '../data/dossierPvt'

export default function EcranPreparerDossier() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  const nbPrets = nbPiecesPretes(dossier)

  function basculer(id: string) {
    const liste = dossier.pieces
    const suite = {
      ...dossier,
      pieces: liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id],
    }
    setDossier(suite)
    enregistrerDossier(suite)
  }

  return (
    <>
      <EnTete titre="Préparer mon dossier" retour="accueil" />
      <main className="contenu">
        <div className="progression">
          <div className="progression-texte">
            <span>Papiers prêts</span>
            <strong>
              {nbPrets} / {PIECES_DOSSIER.length}
            </strong>
          </div>
          <div className="progression-barre">
            <div
              className="progression-remplie"
              style={{ width: `${(nbPrets / PIECES_DOSSIER.length) * 100}%` }}
            />
          </div>
        </div>

        <p className="alerte">
          Un dossier incomplet est refusé. Le relevé bancaire et le certificat médical doivent dater
          de moins d'1 mois le jour du dépôt. Ne pas agrafer les feuilles.
        </p>

        <ol className="etapes">
          {PIECES_DOSSIER.map((piece, i) => {
            const prete = dossier.pieces.includes(piece.id)
            return (
              <li key={piece.id} className={`etape-arrivee ${prete ? 'etape-faite' : ''}`}>
                <label className="etape-coche">
                  <input type="checkbox" checked={prete} onChange={() => basculer(piece.id)} />
                  <span className="sr-only">
                    {prete ? 'Prêt' : 'Pas encore prêt'} : {piece.titre}
                  </span>
                </label>
                <details className="etape-details">
                  <summary>
                    <span className="etape-numero">{i + 1}</span>
                    <span className="etape-entete">
                      <span className="etape-titre">{piece.titre}</span>
                      <span className="etape-quand">{piece.resume}</span>
                    </span>
                    <IconChevronDown className="etape-chevron" size={22} aria-hidden="true" />
                  </summary>
                  <div className="etape-contenu">
                    {piece.textes.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {piece.pieges && (
                      <ul className="pieges">
                        {piece.pieges.map((p) => (
                          <li key={p}>
                            <IconAlertTriangle size={18} aria-hidden="true" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {piece.liens && <ListeLiens liens={piece.liens} />}
                  </div>
                </details>
              </li>
            )
          })}
        </ol>

        <p className="verification">
          Liste vérifiée le {DOSSIER_VERIFIE_LE} sur la page officielle de l'ambassade (la même pour
          tous les consulats), avec les conseils de pvtistes.net. Les règles peuvent changer : en
          cas de doute, c'est la page officielle qui compte.
        </p>
        <ListeLiens liens={[LIEN_AMBASSADE, LIEN_TUTO_PVTISTES]} />
      </main>
    </>
  )
}
