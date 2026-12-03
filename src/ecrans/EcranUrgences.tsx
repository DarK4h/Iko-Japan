// Module Urgences : les numéros (on touche pour appeler), les phrases pour le 119,
// que faire en cas de séisme ou de tsunami, se soigner, perte ou vol, et des liens utiles.
// Tout le texte marche hors ligne (seuls les liens ont besoin d'internet).

import { IconPhone } from '@tabler/icons-react'
import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import MotsDeroulants from '../composants/MotsDeroulants'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import LiensDeroulants from '../composants/LiensDeroulants'
import {
  LIENS_URGENCES,
  LIENS_URGENCES_EN,
  MOTS_URGENCES,
  NUMEROS,
  NUMEROS_EN,
  PERTE_VOL,
  PERTE_VOL_EN,
  SANTE,
  SANTE_EN,
  SEISME,
  SEISME_EN,
  URGENCES_VERIFIE_LE,
  URGENCES_VERIFIE_LE_EN,
} from '../data/urgences'
import { selonLangue, t, traduire } from '../langue'
import { lienVers } from '../navigation'

// « #7119 » : le # doit être encodé dans un lien tel:
const lienAppel = (appel: string) => `tel:${appel.replace('#', '%23')}`

export default function EcranUrgences() {
  const etatVoix = useVoixJaponaise()
  const numeros = traduire(NUMEROS, NUMEROS_EN)
  const urgents = numeros.filter((n) => n.urgent)
  const autres = numeros.filter((n) => !n.urgent)

  return (
    <>
      <EnTete titre={t('Urgences', 'Emergencies')} retour="accueil" module="urgences" />
      <main className="contenu" style={couleursModule('urgences')}>
        <p className="intro">
          {t(
            'Les numéros à connaître, et quoi faire en cas de séisme. Touche un numéro pour appeler.',
            'The numbers to know, and what to do in an earthquake. Tap a number to call.',
          )}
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
          {t("Les phrases pour appeler à l'aide", 'Phrases to call for help')}
        </a>

        <h2 className="titre-section">{t('Autres numéros utiles', 'Other useful numbers')}</h2>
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

        <h2 className="titre-section">{t('En cas de séisme', 'In an earthquake')}</h2>
        <div className="blocs-consignes">
          {selonLangue(SEISME, SEISME_EN).map((c) => (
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

        <MotsDeroulants
          titre={t('Les mots à reconnaître', 'Words to recognise')}
          mots={MOTS_URGENCES}
        >
          <p className="astuce">
            {t(
              "Sur les panneaux, les alertes et à la radio. Touche un mot pour l'écouter.",
              'On signs, alerts and the radio. Tap a word to hear it.',
            )}
          </p>
          <AlerteVoix etat={etatVoix} />
        </MotsDeroulants>

        <div className="blocs-consignes">
          <section className="bloc">
            <h2 className="bloc-titre">{t('Se soigner', 'Getting treated')}</h2>
            <ul className="explications explications-serrees">
              {selonLangue(SANTE, SANTE_EN).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a className="bouton bouton-secondaire bouton-large" href={lienVers('assurance')}>
              {t('Mon assurance', 'My insurance')}
            </a>
          </section>

          <section className="bloc">
            <h2 className="bloc-titre">{t('Perte ou vol', 'Loss or theft')}</h2>
            <ul className="explications explications-serrees">
              {selonLangue(PERTE_VOL, PERTE_VOL_EN).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        </div>

        <LiensDeroulants
          titre={t('Liens utiles', 'Useful links')}
          liens={traduire(LIENS_URGENCES, LIENS_URGENCES_EN)}
        />

        <p className="verification">
          {t(
            `Numéros et consignes vérifiés le ${URGENCES_VERIFIE_LE} sur les sites de l'office du tourisme japonais (JNTO), de l'Agence japonaise du tourisme et de France Diplomatie. Les numéros et le texte marchent hors ligne, les liens ont besoin d'internet.`,
            `Numbers and advice checked on ${URGENCES_VERIFIE_LE_EN} on the websites of the Japan National Tourism Organization (JNTO), the Japan Tourism Agency and France Diplomatie. Numbers and text work offline, links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
