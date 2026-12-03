// Module Urgences : les numéros (on touche pour appeler), les phrases pour le 119,
// que faire en cas de séisme ou de tsunami, se soigner, perte ou vol, et des liens utiles.
// Tout le texte marche hors ligne (seuls les liens ont besoin d'internet).

import { IconPhone } from '@tabler/icons-react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  LIENS_URGENCES,
  MOTS_URGENCES,
  NUMEROS,
  PERTE_VOL,
  SANTE,
  SEISME,
  URGENCES_VERIFIE_LE,
} from '../data/urgences'
import { lienVers } from '../navigation'
import { CarteMot } from './EcranTheme'

// « #7119 » : le # doit être encodé dans un lien tel:
const lienAppel = (appel: string) => `tel:${appel.replace('#', '%23')}`

export default function EcranUrgences() {
  const etatVoix = useVoixJaponaise()
  const urgents = NUMEROS.filter((n) => n.urgent)
  const autres = NUMEROS.filter((n) => !n.urgent)

  return (
    <>
      <EnTete titre="Urgences" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Les numéros à connaître, et quoi faire en cas de séisme. Touche un numéro pour appeler.
        </p>

        <div className="numeros-urgents">
          {urgents.map((n) => (
            <a key={n.numero} className="numero-urgent" href={lienAppel(n.appel)}>
              <span className="numero-urgent-chiffres">{n.numero}</span>
              <span className="numero-urgent-titre">{n.titre}</span>
              <span className="numero-urgent-texte">{n.texte}</span>
            </a>
          ))}
        </div>

        <a
          className="bouton bouton-secondaire bouton-large"
          href={lienVers('situation', 'urgences')}
        >
          Les phrases pour appeler à l'aide
        </a>

        <h2 className="titre-section">Autres numéros utiles</h2>
        <ul className="numeros">
          {autres.map((n) => (
            <li key={n.numero}>
              <a className="numero" href={lienAppel(n.appel)}>
                <IconPhone className="numero-icone" size={24} stroke={1.8} aria-hidden="true" />
                <span className="numero-textes">
                  <span className="numero-titre">{n.titre}</span>
                  <span className="numero-chiffres">{n.numero}</span>
                  <span className="numero-texte">{n.texte}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h2 className="titre-section">En cas de séisme</h2>
        <div className="blocs-consignes">
          {SEISME.map((c) => (
            <section key={c.titre} className="bloc">
              <h3 className="bloc-titre">{c.titre}</h3>
              <ul className="explications explications-serrees">
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <h2 className="titre-section">Les mots à reconnaître</h2>
        <p className="astuce">
          Sur les panneaux, les alertes et à la radio. Touche un mot pour l'écouter.
        </p>
        <AlerteVoix etat={etatVoix} />
        <ul className="liste-mots">
          {MOTS_URGENCES.map((m) => (
            <CarteMot key={m.id} mot={m} affichage="kana" />
          ))}
        </ul>

        <div className="blocs-consignes">
          <section className="bloc">
            <h2 className="bloc-titre">Se soigner</h2>
            <ul className="explications explications-serrees">
              {SANTE.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a className="bouton bouton-secondaire bouton-large" href={lienVers('assurance')}>
              Mon assurance
            </a>
          </section>

          <section className="bloc">
            <h2 className="bloc-titre">Perte ou vol</h2>
            <ul className="explications explications-serrees">
              {PERTE_VOL.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        </div>

        <h2 className="titre-section">Liens utiles</h2>
        <ListeLiens liens={LIENS_URGENCES} />

        <p className="verification">
          Numéros et consignes vérifiés le {URGENCES_VERIFIE_LE} sur les sites de l'office du
          tourisme japonais (JNTO), de l'Agence japonaise du tourisme et de France Diplomatie. Les
          numéros et le texte marchent hors ligne, les liens ont besoin d'internet.
        </p>
      </main>
    </>
  )
}
