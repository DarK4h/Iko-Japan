// Préparer mon dossier : les 8 pièces à apporter le jour du dépôt, avec leurs pièges,
// à cocher au fur et à mesure. Ce qui est coché est synchronisé avec le compte.

import { IconAlertTriangle, IconChevronDown } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  DOSSIER_VERIFIE_LE,
  DOSSIER_VERIFIE_LE_EN,
  LIEN_AMBASSADE,
  LIEN_AMBASSADE_EN,
  LIEN_TUTO_PVTISTES,
  LIEN_TUTO_PVTISTES_EN,
  PIECES_DOSSIER as PIECES_FR,
  PIECES_DOSSIER_EN,
  enregistrerDossier,
  lireDossier,
  nbPiecesPretes,
  type ProgressionDossier,
} from '../data/dossierPvt'
import { langue, t, traduire } from '../langue'

export default function EcranPreparerDossier() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  // Les pièces dans la langue de l'appli (mêmes identifiants, mêmes adresses de liens)
  const PIECES_DOSSIER = PIECES_FR.map((p, i) => {
    const tr = PIECES_DOSSIER_EN[i]
    if (langue() !== 'en' || !tr) return p
    return { ...p, ...tr, liens: p.liens && traduire(p.liens, tr.liens ?? []) }
  })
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
      <EnTete titre={t('Préparer mon dossier', 'Prepare my application')} retour="accueil" />
      <main className="contenu">
        <div className="progression">
          <div className="progression-texte">
            <span>{t('Papiers prêts', 'Documents ready')}</span>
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
          {t(
            "Un dossier incomplet est refusé. Le relevé bancaire et le certificat médical doivent dater de moins d'1 mois le jour du dépôt. Ne pas agrafer les feuilles.",
            'An incomplete application is refused. The bank statement and the medical certificate must be less than 1 month old on the day you apply. Do not staple the sheets.',
          )}
        </p>

        <ol className="etapes">
          {PIECES_DOSSIER.map((piece, i) => {
            const prete = dossier.pieces.includes(piece.id)
            return (
              <li key={piece.id} className={`etape-arrivee ${prete ? 'etape-faite' : ''}`}>
                <label className="etape-coche">
                  <input type="checkbox" checked={prete} onChange={() => basculer(piece.id)} />
                  <span className="sr-only">
                    {prete ? t('Prêt :', 'Ready:') : t('Pas encore prêt :', 'Not ready yet:')}{' '}
                    {piece.titre}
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
                    {piece.textes.map((tx) => (
                      <p key={tx}>{tx}</p>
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
          {t(
            `Liste vérifiée le ${DOSSIER_VERIFIE_LE} sur la page officielle de l'ambassade (la même pour tous les consulats), avec les conseils de pvtistes.net. Les règles peuvent changer : en cas de doute, c'est la page officielle qui compte.`,
            `List checked on ${DOSSIER_VERIFIE_LE_EN} on the embassy's official page (the same for every consulate), with tips from pvtistes.net. Rules can change: if in doubt, the official page is what counts.`,
          )}
        </p>
        <ListeLiens
          liens={traduire(
            [LIEN_AMBASSADE, LIEN_TUTO_PVTISTES],
            [LIEN_AMBASSADE_EN, LIEN_TUTO_PVTISTES_EN],
          )}
        />
      </main>
    </>
  )
}
