// Module Travail : ce que le PVT permet (et interdit), les étapes pour trouver un boulot
// (à cocher), les mots à repérer sur les annonces (avec l'audio), et les sites pour chercher.

import { IconChevronDown, IconCircleCheck, IconCircleX } from '@tabler/icons-react'
import { useState } from 'react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  BON_A_SAVOIR_TRAVAIL,
  CONSEILS_TRAVAIL,
  LIENS_TRAVAIL,
  ETAPES_TRAVAIL,
  MOTS_ANNONCES,
  REGLES_TRAVAIL,
  TRAVAIL_VERIFIE_LE,
} from '../data/travail'
import { enregistrerEtapesFaites, lireEtapesFaites } from '../data/arrivee'
import { lienVers } from '../navigation'
import { CarteMot } from './EcranTheme'

// Les étapes cochées sont rangées avec celles de « À l'arrivée » (synchronisées avec le compte),
// avec des identifiants qui commencent par « travail- ».
function etapesTravailFaites(): string[] {
  return lireEtapesFaites().filter((id) => id.startsWith('travail-'))
}

export default function EcranTravail() {
  const etatVoix = useVoixJaponaise()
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
      <EnTete titre="Travail" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Ce que ton PVT te permet, les étapes pour trouver un petit boulot, et où chercher.
        </p>

        <h2 className="titre-section">Ce que ton PVT permet</h2>
        <ul className="regles">
          {REGLES_TRAVAIL.map((r) => (
            <li key={r.titre} className={`regle regle-${r.type}`}>
              {r.type === 'ok' ? (
                <IconCircleCheck size={26} stroke={2} aria-label="Permis" />
              ) : (
                <IconCircleX size={26} stroke={2} aria-label="Interdit" />
              )}
              <div>
                <p className="regle-titre">{r.titre}</p>
                <p className="regle-texte">{r.texte}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="titre-section">Trouver un boulot, étape par étape</h2>
        <div className="progression">
          <div className="progression-texte">
            <span>Étapes faites</span>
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
                    {faite ? 'Fait' : 'Pas encore fait'} : {etape.titre}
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
                    {etape.textes.map((t) => (
                      <p key={t}>{t}</p>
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

        <h2 className="titre-section">Repère les annonces</h2>
        <p className="astuce">
          Ces mots sont affichés sur les vitrines qui recrutent. Touche un mot pour l'écouter.
        </p>
        <AlerteVoix etat={etatVoix} />
        <ul className="liste-mots">
          {MOTS_ANNONCES.map((m) => (
            <CarteMot key={m.id} mot={m} affichage="kana" />
          ))}
        </ul>
        <p className="astuce">
          D'autres mots pour l'entretien et le travail sont dans{' '}
          <a href={lienVers('theme', 'travail')}>Apprendre → Vocabulaire → Petit boulot</a>.
        </p>

        <section className="bloc">
          <h2 className="bloc-titre">Conseils pour trouver</h2>
          <ul className="explications explications-serrees">
            {CONSEILS_TRAVAIL.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="bloc">
          <h2 className="bloc-titre">Bon à savoir</h2>
          <ul className="explications explications-serrees">
            {BON_A_SAVOIR_TRAVAIL.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        {LIENS_TRAVAIL.map((groupe) => (
          <section key={groupe.titre} className="section-liens">
            <h2 className="titre-section">{groupe.titre}</h2>
            <p className="astuce">{groupe.explication}</p>
            <ListeLiens liens={groupe.liens} />
          </section>
        ))}

        <p className="verification">
          Règles vérifiées le {TRAVAIL_VERIFIE_LE} sur les sites du ministère japonais des Affaires
          étrangères et de l'ambassade du Japon en France, conseils de pvtistes.net. Les liens ont
          besoin d'internet.
        </p>
      </main>
    </>
  )
}
