// Déposer mon dossier : le tutoriel en 3 étapes (déposer, attendre la réponse, récupérer
// le passeport), avec les règles de TON consulat (choisi dans « Prendre rendez-vous »).
// Les étapes cochées sont synchronisées avec le compte (bloc « dossier »).

import { IconChevronDown, IconMapPin } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  CONSULATS,
  CONSULATS_VERIFIE_LE,
  DEPOT,
  SANS_ENVOI_POSTAL,
  consulatDe,
  type Consulat,
} from '../data/consulats'
import {
  PIECES_DOSSIER,
  enregistrerDossier,
  lireDossier,
  nbPiecesPretes,
  type ProgressionDossier,
} from '../data/dossierPvt'
import { lienVers } from '../navigation'

type EtapeDepot = {
  id: string // ne pas changer : sert à retenir les étapes cochées
  titre: string
  quand: string
  textes: string[]
  bouton?: { libelle: string; vers: 'preparer-dossier' | 'visa-obtenu' }
}

function etapesPour(c: Consulat, dateRdv: string | null, piecesPretes: number): EtapeDepot[] {
  const jourJ = dateRdv
    ? new Date(dateRdv + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
    : null
  // Paris, Lyon et Marseille : ticket de retrait, et rien par la poste (pages officielles)
  const sansPoste = SANS_ENVOI_POSTAL.includes(c.id)
  return [
    {
      id: 'depot',
      titre: 'Déposer ton dossier',
      quand: jourJ ? `Le ${jourJ}, à ${c.ville}` : `Au consulat de ${c.ville}`,
      textes: [
        `${c.nom}, ${c.adresse}.`,
        `Quand venir : ${DEPOT[c.id]}`,
        'Ta présence est obligatoire, et seul un dossier complet est accepté.',
        'Signe le formulaire de demande sur place, pas avant.',
        sansPoste
          ? "Ton passeport est gardé pendant le traitement. On te remet un ticket de retrait : garde bien l'original."
          : 'Ton passeport est gardé pendant le traitement.',
      ],
      bouton: {
        libelle: `Vérifier mes papiers (${piecesPretes} / ${PIECES_DOSSIER.length} prêts)`,
        vers: 'preparer-dossier',
      },
    },
    {
      id: 'attente',
      titre: 'Attendre la réponse',
      quand: c.delai,
      textes: [
        `Délai annoncé par le consulat de ${c.ville} : ${c.delai.charAt(0).toLowerCase()}${c.delai.slice(1)}`,
        'Il peut s’allonger de quelques jours si le consulat fait des vérifications.',
        "Ton passeport reste au consulat pendant ce temps : pas de voyage à l'étranger.",
      ],
    },
    {
      id: 'retrait',
      titre: 'Récupérer ton passeport avec le visa',
      quand: 'À partir de la date écrite sur le ticket',
      textes: [
        c.retrait,
        ...(sansPoste ? ["Rien n'est envoyé par la poste : il faut y aller."] : []),
        'Sur place, vérifie ton visa : ton nom, ton numéro de passeport et les dates.',
      ],
      bouton: { libelle: "J'ai obtenu mon visa !", vers: 'visa-obtenu' },
    },
  ]
}

export default function EcranDeposerDossier() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  const idConsulat = dossier.departement ? consulatDe(dossier.departement) : null
  const consulat = idConsulat ? CONSULATS[idConsulat] : null

  function basculer(id: string) {
    const liste = dossier.depot
    const suite = {
      ...dossier,
      depot: liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id],
    }
    setDossier(suite)
    enregistrerDossier(suite)
  }

  return (
    <>
      <EnTete titre="Déposer mon dossier" retour="accueil" />
      <main className="contenu">
        {!consulat ? (
          <section className="bloc-vide">
            <IconMapPin size={36} stroke={1.6} aria-hidden="true" />
            <p>
              Le dépôt se fait au consulat dont dépend ton département. Choisis-le d'abord, et cette
              page s'adaptera à ses horaires et à ses délais.
            </p>
            <a className="bouton bouton-large" href={lienVers('rendez-vous')}>
              Trouver mon consulat
            </a>
          </section>
        ) : (
          <>
            <p className="intro">
              Les 3 étapes au consulat de <strong>{consulat.ville}</strong>. Coche-les au fur et à
              mesure.
            </p>
            <ol className="etapes">
              {etapesPour(consulat, dossier.dateRdv, nbPiecesPretes(dossier)).map((etape, i) => {
                const faite = dossier.depot.includes(etape.id)
                return (
                  <li key={etape.id} className={`etape-arrivee ${faite ? 'etape-faite' : ''}`}>
                    <label className="etape-coche">
                      <input type="checkbox" checked={faite} onChange={() => basculer(etape.id)} />
                      <span className="sr-only">
                        {faite ? 'Fait' : 'Pas encore fait'} : {etape.titre}
                      </span>
                    </label>
                    <details
                      className="etape-details"
                      open={!faite && i === premiereAOuvrir(dossier)}
                    >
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
                        {etape.bouton && (
                          <a
                            className="bouton bouton-secondaire bouton-large"
                            href={lienVers(etape.bouton.vers)}
                          >
                            {etape.bouton.libelle}
                          </a>
                        )}
                      </div>
                    </details>
                  </li>
                )
              })}
            </ol>
            <p className="astuce">
              Pas le bon consulat ? <a href={lienVers('rendez-vous')}>Change ton département</a>.
            </p>
            <p className="verification">
              Horaires et délais vérifiés le {CONSULATS_VERIFIE_LE} sur la page officielle du
              consulat de {consulat.ville}.
            </p>
            <ListeLiens
              liens={[
                {
                  nom: `Page officielle : ${consulat.nom}`,
                  url: consulat.page,
                  description: 'Horaires, fermetures exceptionnelles et délais à jour.',
                },
              ]}
            />
          </>
        )}
      </main>
    </>
  )
}

// La première étape pas encore faite s'ouvre toute seule
const ORDRE = ['depot', 'attente', 'retrait']
function premiereAOuvrir(d: ProgressionDossier): number {
  return ORDRE.findIndex((id) => !d.depot.includes(id))
}
