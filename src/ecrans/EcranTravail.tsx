// Module Travail : ce que le PVT permet (et interdit), les papiers à avoir avant de commencer,
// les mots à repérer sur les annonces (avec l'audio), et les sites pour chercher.

import { IconCircleCheck, IconCircleX } from '@tabler/icons-react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  BON_A_SAVOIR_TRAVAIL,
  CONSEILS_TRAVAIL,
  LIENS_TRAVAIL,
  MOTS_ANNONCES,
  PAPIERS_TRAVAIL,
  REGLES_TRAVAIL,
  TRAVAIL_VERIFIE_LE,
} from '../data/travail'
import { lienVers } from '../navigation'
import { CarteMot } from './EcranTheme'

export default function EcranTravail() {
  const etatVoix = useVoixJaponaise()
  return (
    <>
      <EnTete titre="Travail" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Ce que ton PVT te permet, les papiers à avoir, et où chercher un petit boulot.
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

        <section className="bloc">
          <h2 className="bloc-titre">Avant de commencer, il te faut</h2>
          <ul className="explications explications-serrees">
            {PAPIERS_TRAVAIL.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <a className="bouton bouton-secondaire bouton-large" href={lienVers('arrivee')}>
            Voir les démarches à l'arrivée
          </a>
        </section>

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
