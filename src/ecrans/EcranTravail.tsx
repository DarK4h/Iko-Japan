// Module Travail : ce que ton visa permet (et interdit) — PVT, étudiant ou autre visa, selon
// ta situation —, les étapes pour trouver un boulot (à cocher), les mots à repérer sur les
// annonces (avec l'audio), et les sites pour chercher.

import {
  IconBriefcase,
  IconChevronDown,
  IconLifebuoy,
  IconSchool,
  IconUsersGroup,
  IconWorld,
} from '@tabler/icons-react'
import { useState } from 'react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import ListeRegles from '../composants/ListeRegles'
import MotsDeroulants from '../composants/MotsDeroulants'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import LiensDeroulants from '../composants/LiensDeroulants'
import {
  BON_A_SAVOIR_TRAVAIL,
  BON_A_SAVOIR_TRAVAIL_EN,
  CONSEILS_TRAVAIL,
  CONSEILS_TRAVAIL_EN,
  ETAPES_TRAVAIL as ETAPES_TRAVAIL_FR,
  ETAPES_TRAVAIL_EN,
  LIENS_TRAVAIL as LIENS_TRAVAIL_FR,
  LIENS_TRAVAIL_EN,
  MOTS_ANNONCES,
  REGLES_TRAVAIL,
  REGLES_TRAVAIL_EN,
  TRAVAIL_VERIFIE_LE,
  TRAVAIL_VERIFIE_LE_EN,
} from '../data/travail'
import {
  REGLES_AUTRES_VISAS,
  REGLES_AUTRES_VISAS_EN,
  REGLES_ETUDIANT,
  REGLES_ETUDIANT_EN,
} from '../data/visas'
import { langue, selonLangue, t, traduire } from '../langue'
import { enregistrerEtapesFaites, lireEtapesFaites } from '../data/arrivee'
import { lienVers } from '../navigation'
import { lireProfil, situationDuProfil } from '../profil'

// Les étapes cochées sont rangées avec celles de « À l'arrivée » (synchronisées avec le compte),
// avec des identifiants qui commencent par « travail- ».
function etapesTravailFaites(): string[] {
  return lireEtapesFaites().filter((id) => id.startsWith('travail-'))
}

// Icône de chaque groupe de sites, dans l'ordre de LIENS_TRAVAIL (sites en anglais,
// grands sites japonais, cours de langue, aide officielle, communauté PVT)
const ICONES_LIENS = [IconWorld, IconBriefcase, IconSchool, IconLifebuoy, IconUsersGroup]

// Ce que le visa permet, selon la situation choisie (PVT par défaut)
function reglesDuVisa() {
  const situation = situationDuProfil(lireProfil())
  if (situation === 'etudes') return traduire(REGLES_ETUDIANT, REGLES_ETUDIANT_EN)
  if (situation === 'visa' || situation === 'resident')
    return traduire(REGLES_AUTRES_VISAS, REGLES_AUTRES_VISAS_EN)
  return traduire(REGLES_TRAVAIL, REGLES_TRAVAIL_EN)
}

export default function EcranTravail() {
  const etatVoix = useVoixJaponaise()
  const pvt = situationDuProfil(lireProfil()) === 'pvt'
  // Les données dans la langue de l'appli (en anglais : mêmes liens et mêmes raccourcis)
  const en = langue() === 'en'
  const ETAPES_TRAVAIL = ETAPES_TRAVAIL_FR.map((e, i) => {
    const tr = ETAPES_TRAVAIL_EN[i]
    if (!en || !tr) return e
    return {
      ...e,
      titre: tr.titre,
      quand: tr.quand,
      textes: tr.textes,
      raccourci: e.raccourci && {
        ...e.raccourci,
        libelle: tr.raccourciLibelle ?? e.raccourci.libelle,
      },
    }
  })
  const LIENS_TRAVAIL = LIENS_TRAVAIL_FR.map((g, i) => {
    const tr = LIENS_TRAVAIL_EN[i]
    if (!en || !tr) return g
    return { titre: tr.titre, explication: tr.explication, liens: traduire(g.liens, tr.liens) }
  })
  const [faites, setFaites] = useState<string[]>(etapesTravailFaites)

  function basculer(id: string) {
    const toutes = lireEtapesFaites()
    enregistrerEtapesFaites(toutes.includes(id) ? toutes.filter((f) => f !== id) : [...toutes, id])
    setFaites(etapesTravailFaites())
  }

  const nbFaites = ETAPES_TRAVAIL.filter((e) => faites.includes(e.id)).length
  const total = ETAPES_TRAVAIL.length
  const premiere = ETAPES_TRAVAIL.findIndex((e) => !faites.includes(e.id))
  return (
    <>
      <EnTete titre={t('Travail', 'Work')} retour="accueil" module="travail" />
      <main className="contenu" style={couleursModule('travail')}>
        <p className="intro">
          {pvt
            ? t(
                'Ce que ton PVT te permet, les étapes pour trouver un petit boulot, et où chercher.',
                'What your working holiday allows, the steps to find a part-time job, and where to look.',
              )
            : t(
                'Ce que ton visa te permet, les étapes pour trouver un petit boulot, et où chercher.',
                'What your visa allows, the steps to find a part-time job, and where to look.',
              )}
        </p>

        <h2 className="titre-section">
          {pvt
            ? t('Ce que ton PVT permet', 'What your visa allows')
            : t('Ce que ton visa permet', 'What your visa allows')}
        </h2>
        <ListeRegles regles={reglesDuVisa()} />

        <h2 className="titre-section">
          {t('Trouver un boulot, étape par étape', 'Finding a job, step by step')}
        </h2>
        <div className="progression">
          <div className="progression-texte">
            <span>{t('Étapes faites', 'Steps done')}</span>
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
          {ETAPES_TRAVAIL.map((etape, i) => {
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
                <details className="etape-details" open={i === premiere}>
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
                        href={lienVers(etape.raccourci.ecran, etape.raccourci.parametre)}
                      >
                        {etape.raccourci.libelle}
                      </a>
                    )}
                  </div>
                </details>
              </li>
            )
          })}
        </ol>

        <MotsDeroulants titre={t('Repère les annonces', 'Spot the job ads')} mots={MOTS_ANNONCES}>
          <p className="astuce">
            {t(
              "Ces mots sont affichés sur les vitrines qui recrutent. Touche un mot pour l'écouter.",
              'These words are shown in shop windows that are hiring. Tap a word to hear it.',
            )}
          </p>
          <AlerteVoix etat={etatVoix} />
        </MotsDeroulants>
        <p className="astuce">
          {t(
            "D'autres mots pour l'entretien et le travail sont dans",
            'More words for the interview and the job are in',
          )}{' '}
          <a href={lienVers('theme', 'travail')}>
            {t('Apprendre → Vocabulaire → Petit boulot', 'Learn → Vocabulary → Part-time job')}
          </a>
          .
        </p>

        <section className="bloc">
          <h2 className="bloc-titre">{t('Conseils pour trouver', 'Tips for finding a job')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(CONSEILS_TRAVAIL, CONSEILS_TRAVAIL_EN).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="bloc">
          <h2 className="bloc-titre">{t('Bon à savoir', 'Good to know')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(BON_A_SAVOIR_TRAVAIL, BON_A_SAVOIR_TRAVAIL_EN).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        {LIENS_TRAVAIL.map((groupe, i) => {
          const Icone = ICONES_LIENS[i]
          return (
            <LiensDeroulants
              key={groupe.titre}
              titre={groupe.titre}
              liens={groupe.liens}
              icone={Icone && <Icone size={20} stroke={2} />}
            >
              <p className="astuce">{groupe.explication}</p>
            </LiensDeroulants>
          )
        })}

        <p className="verification">
          {t(
            `Règles vérifiées le ${TRAVAIL_VERIFIE_LE} sur les sites du ministère japonais des Affaires étrangères et de l'ambassade du Japon en France, conseils de pvtistes.net. Les liens ont besoin d'internet.`,
            `Rules checked on ${TRAVAIL_VERIFIE_LE_EN} on the websites of Japan’s Ministry of Foreign Affairs and the Embassy of Japan in France, tips from pvtistes.net. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
