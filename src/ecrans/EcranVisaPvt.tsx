// Module « Mon visa PVT » (profil « Je prépare mon dossier PVT ») :
//  - onglet Étapes : le chemin complet, de l'éligibilité au départ, à cocher ;
//  - onglet Mes papiers : les 8 pièces du dossier, avec leurs pièges, à cocher.
// Ce qui est coché est synchronisé avec le compte (bloc « dossier »).
// (Rendez-vous et liens utiles : étapes suivantes.)

import { IconAlertTriangle, IconChevronDown } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  DOSSIER_VERIFIE_LE,
  ETAPES_VISA,
  LIEN_AMBASSADE,
  LIEN_TUTO_PVTISTES,
  PIECES_DOSSIER,
  enregistrerDossier,
  lireDossier,
  type ProgressionDossier,
} from '../data/dossierPvt'
import { parametreEcran } from '../navigation'

type Onglet = 'etapes' | 'papiers'

export default function EcranVisaPvt() {
  const [onglet, setOnglet] = useState<Onglet>(
    parametreEcran() === 'papiers' ? 'papiers' : 'etapes',
  )
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)

  function basculer(liste: 'etapes' | 'pieces', id: string) {
    const actuelle = dossier[liste]
    const suite = {
      ...dossier,
      [liste]: actuelle.includes(id) ? actuelle.filter((x) => x !== id) : [...actuelle, id],
    }
    setDossier(suite)
    enregistrerDossier(suite)
  }

  function choisirOnglet(o: Onglet) {
    setOnglet(o)
    window.scrollTo(0, 0)
  }

  const piecesPretes = PIECES_DOSSIER.filter((p) => dossier.pieces.includes(p.id)).length

  return (
    <>
      <EnTete titre="Mon visa PVT" retour="accueil" />
      <main className="contenu">
        <div className="onglets" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={onglet === 'etapes'}
            className={`onglet${onglet === 'etapes' ? ' onglet-actif' : ''}`}
            onClick={() => choisirOnglet('etapes')}
          >
            Étapes
            <span className="onglet-sous-titre">
              {ETAPES_VISA.filter((e) => dossier.etapes.includes(e.id)).length} /{' '}
              {ETAPES_VISA.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={onglet === 'papiers'}
            className={`onglet${onglet === 'papiers' ? ' onglet-actif' : ''}`}
            onClick={() => choisirOnglet('papiers')}
          >
            Mes papiers
            <span className="onglet-sous-titre">
              {piecesPretes} / {PIECES_DOSSIER.length}
            </span>
          </button>
        </div>

        {onglet === 'etapes' ? (
          <Etapes
            faites={dossier.etapes}
            piecesPretes={piecesPretes}
            onBasculer={(id) => basculer('etapes', id)}
            onVoirPapiers={() => choisirOnglet('papiers')}
          />
        ) : (
          <Papiers prets={dossier.pieces} onBasculer={(id) => basculer('pieces', id)} />
        )}

        <p className="verification">
          Infos vérifiées le {DOSSIER_VERIFIE_LE} sur la page officielle de l'ambassade (mise à jour
          le 1er juillet 2026), avec les conseils de pvtistes.net. Les règles peuvent changer : en
          cas de doute, c'est la page officielle qui compte.
        </p>
        <ListeLiens liens={[LIEN_AMBASSADE, LIEN_TUTO_PVTISTES]} />
      </main>
    </>
  )
}

function Barre({ libelle, faits, total }: { libelle: string; faits: number; total: number }) {
  return (
    <div className="progression">
      <div className="progression-texte">
        <span>{libelle}</span>
        <strong>
          {faits} / {total}
        </strong>
      </div>
      <div className="progression-barre">
        <div className="progression-remplie" style={{ width: `${(faits / total) * 100}%` }} />
      </div>
    </div>
  )
}

function Etapes({
  faites,
  piecesPretes,
  onBasculer,
  onVoirPapiers,
}: {
  faites: string[]
  piecesPretes: number
  onBasculer: (id: string) => void
  onVoirPapiers: () => void
}) {
  const nbFaites = ETAPES_VISA.filter((e) => faites.includes(e.id)).length
  return (
    <>
      <Barre libelle="Étapes faites" faits={nbFaites} total={ETAPES_VISA.length} />
      <ol className="etapes">
        {ETAPES_VISA.map((etape, i) => {
          const faite = faites.includes(etape.id)
          return (
            <li key={etape.id} className={`etape-arrivee ${faite ? 'etape-faite' : ''}`}>
              <label className="etape-coche">
                <input type="checkbox" checked={faite} onChange={() => onBasculer(etape.id)} />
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
                  {etape.versPapiers && (
                    <button
                      type="button"
                      className="bouton bouton-secondaire bouton-large"
                      onClick={onVoirPapiers}
                    >
                      Voir mes papiers ({piecesPretes} / {PIECES_DOSSIER.length} prêts)
                    </button>
                  )}
                  {etape.liens && <ListeLiens liens={etape.liens} />}
                </div>
              </details>
            </li>
          )
        })}
      </ol>
    </>
  )
}

function Papiers({ prets, onBasculer }: { prets: string[]; onBasculer: (id: string) => void }) {
  const nbPrets = PIECES_DOSSIER.filter((p) => prets.includes(p.id)).length
  return (
    <>
      <Barre libelle="Papiers prêts" faits={nbPrets} total={PIECES_DOSSIER.length} />
      <p className="alerte">
        Un dossier incomplet est refusé. Le relevé bancaire et le certificat médical doivent dater
        de moins d'1 mois le jour du dépôt.
      </p>
      <ol className="etapes">
        {PIECES_DOSSIER.map((piece, i) => {
          const prete = prets.includes(piece.id)
          return (
            <li key={piece.id} className={`etape-arrivee ${prete ? 'etape-faite' : ''}`}>
              <label className="etape-coche">
                <input type="checkbox" checked={prete} onChange={() => onBasculer(piece.id)} />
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
    </>
  )
}
