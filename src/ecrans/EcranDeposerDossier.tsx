// Déposer mon dossier : le tutoriel en 3 étapes (déposer, attendre la réponse, récupérer
// le passeport), avec les règles de TON consulat (choisi dans « Prendre rendez-vous »).
// Les étapes cochées sont synchronisées avec le compte (bloc « dossier »).

import { IconChevronDown, IconMapPin } from '@tabler/icons-react'
import { useState } from 'react'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  CONSULATS_VERIFIE_LE,
  CONSULATS_VERIFIE_LE_EN,
  DEPOT,
  DEPOT_EN,
  SANS_ENVOI_POSTAL,
  consulatDe,
  consulatTraduit,
  type Consulat,
} from '../data/consulats'
import { langue, localeDates, t } from '../langue'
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
    ? new Date(dateRdv + 'T12:00').toLocaleDateString(localeDates(), {
        day: 'numeric',
        month: 'long',
      })
    : null
  // Paris, Lyon et Marseille : ticket de retrait, et rien par la poste (pages officielles)
  const sansPoste = SANS_ENVOI_POSTAL.includes(c.id)
  return [
    {
      id: 'depot',
      titre: t('Déposer ton dossier', 'Submit your application'),
      quand: jourJ
        ? t(`Le ${jourJ}, à ${c.ville}`, `On ${jourJ}, in ${c.ville}`)
        : t(`Au consulat de ${c.ville}`, `At the ${c.ville} consulate`),
      textes: [
        `${c.nom}, ${c.adresse}.`,
        t(`Quand venir : ${DEPOT[c.id]}`, `When to come: ${DEPOT_EN[c.id]}`),
        t(
          'Ta présence est obligatoire, et seul un dossier complet est accepté.',
          'You must be there in person, and only a complete application is accepted.',
        ),
        t(
          'Signe le formulaire de demande sur place, pas avant.',
          'Sign the application form there, not before.',
        ),
        sansPoste
          ? t(
              "Ton passeport est gardé pendant le traitement. On te remet un ticket de retrait : garde bien l'original.",
              'Your passport is kept during processing. You are given a collection ticket: keep the original safe.',
            )
          : t(
              'Ton passeport est gardé pendant le traitement.',
              'Your passport is kept during processing.',
            ),
      ],
      bouton: {
        libelle: t(
          `Vérifier mes papiers (${piecesPretes} / ${PIECES_DOSSIER.length} prêts)`,
          `Check my documents (${piecesPretes} / ${PIECES_DOSSIER.length} ready)`,
        ),
        vers: 'preparer-dossier',
      },
    },
    {
      id: 'attente',
      titre: t('Attendre la réponse', 'Wait for the answer'),
      quand: c.delai,
      textes: [
        t(
          `Délai annoncé par le consulat de ${c.ville} : ${c.delai.charAt(0).toLowerCase()}${c.delai.slice(1)}`,
          `Processing time given by the ${c.ville} consulate: ${c.delai.charAt(0).toLowerCase()}${c.delai.slice(1)}`,
        ),
        t(
          'Il peut s’allonger de quelques jours si le consulat fait des vérifications.',
          'It can take a few days longer if the consulate runs checks.',
        ),
        t(
          "Ton passeport reste au consulat pendant ce temps : pas de voyage à l'étranger.",
          'Your passport stays at the consulate in the meantime: no travelling abroad.',
        ),
      ],
    },
    {
      id: 'retrait',
      titre: t('Récupérer ton passeport avec le visa', 'Collect your passport with the visa'),
      quand: t('À partir de la date écrite sur le ticket', 'From the date written on the ticket'),
      textes: [
        c.retrait,
        ...(sansPoste
          ? [
              t(
                "Rien n'est envoyé par la poste : il faut y aller.",
                'Nothing is sent by post: you have to go.',
              ),
            ]
          : []),
        t(
          'Sur place, vérifie ton visa : ton nom, ton numéro de passeport et les dates.',
          'There, check your visa: your name, your passport number and the dates.',
        ),
      ],
      bouton: { libelle: t("J'ai obtenu mon visa !", 'I got my visa!'), vers: 'visa-obtenu' },
    },
  ]
}

export default function EcranDeposerDossier() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  const idConsulat = dossier.departement ? consulatDe(dossier.departement) : null
  const consulat = idConsulat ? consulatTraduit(idConsulat, langue() === 'en') : null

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
      <EnTete titre={t('Déposer mon dossier', 'Submit my application')} retour="accueil" />
      <main className="contenu">
        {!consulat ? (
          <section className="bloc-vide">
            <IconMapPin size={36} stroke={1.6} aria-hidden="true" />
            <p>
              {t(
                "Le dépôt se fait au consulat dont dépend ton département. Choisis-le d'abord, et cette page s'adaptera à ses horaires et à ses délais.",
                'You apply at the consulate that covers your département. Choose it first, and this page will adapt to its opening hours and processing times.',
              )}
            </p>
            <a className="bouton bouton-large" href={lienVers('rendez-vous')}>
              {t('Trouver mon consulat', 'Find my consulate')}
            </a>
          </section>
        ) : (
          <>
            <p className="intro">
              {langue() === 'en' ? (
                <>
                  The 3 steps at the <strong>{consulat.ville}</strong> consulate. Tick them off as
                  you go.
                </>
              ) : (
                <>
                  Les 3 étapes au consulat de <strong>{consulat.ville}</strong>. Coche-les au fur et
                  à mesure.
                </>
              )}
            </p>
            <ol className="etapes">
              {etapesPour(consulat, dossier.dateRdv, nbPiecesPretes(dossier)).map((etape, i) => {
                const faite = dossier.depot.includes(etape.id)
                return (
                  <li key={etape.id} className={`etape-arrivee ${faite ? 'etape-faite' : ''}`}>
                    <label className="etape-coche">
                      <input type="checkbox" checked={faite} onChange={() => basculer(etape.id)} />
                      <span className="sr-only">
                        {faite ? t('Fait :', 'Done:') : t('Pas encore fait :', 'Not done yet:')}{' '}
                        {etape.titre}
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
                        {etape.textes.map((tx) => (
                          <p key={tx}>{tx}</p>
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
              {t('Pas le bon consulat ?', 'Wrong consulate?')}{' '}
              <a href={lienVers('rendez-vous')}>
                {t('Change ton département', 'Change your département')}
              </a>
              .
            </p>
            <p className="verification">
              {t(
                `Horaires et délais vérifiés le ${CONSULATS_VERIFIE_LE} sur la page officielle du consulat de ${consulat.ville}.`,
                `Opening hours and processing times checked on ${CONSULATS_VERIFIE_LE_EN} on the official page of the ${consulat.ville} consulate.`,
              )}
            </p>
            <ListeLiens
              liens={[
                {
                  nom: t(
                    `Page officielle : ${consulat.nom}`,
                    `Official page: ${consulat.nom} (in French)`,
                  ),
                  url: consulat.page,
                  description: t(
                    'Horaires, fermetures exceptionnelles et délais à jour.',
                    'Up-to-date opening hours, exceptional closures and processing times.',
                  ),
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
