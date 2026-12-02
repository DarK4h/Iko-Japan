// Vocabulaire : la liste des thèmes (konbini, transports…).

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { THEMES } from '../data/vocabulaire'
import { lienVers } from '../navigation'

export default function EcranVocabulaire() {
  return (
    <>
      <EnTete titre="Vocabulaire" retour="apprendre" />
      <main className="contenu">
        <p className="intro">
          Les mots de survie, rangés par situation. Touche un mot pour l'entendre.
        </p>
        <nav className="liste-cartes">
          {THEMES.map((t) => (
            <a key={t.id} className="carte" href={lienVers('theme', t.id)}>
              <span className="carte-icone" aria-hidden="true">
                {t.icone}
              </span>
              <span className="carte-texte">
                <span className="carte-titre">{t.titre}</span>
                <span className="carte-description">
                  {t.description} · {t.mots.length} mots
                </span>
              </span>
              <span className="carte-fleche" aria-hidden="true">
                ›
              </span>
            </a>
          ))}
          <CarteMenu icone="🍜" titre="Restaurant" description="Commander, demander l'addition" />
          <CarteMenu icone="🏛" titre="Mairie et démarches" description="Inscription, jūminhyō, assurance" />
          <CarteMenu icone="🏦" titre="Banque" description="Ouvrir un compte, retirer de l'argent" />
          <CarteMenu icone="🏠" titre="Logement" description="Visiter, signer, les charges" />
          <CarteMenu icone="💼" titre="Petit boulot" description="Entretien, horaires, salaire" />
          <CarteMenu icone="🚑" titre="Urgences et santé" description="Appeler à l'aide, chez le médecin" />
        </nav>
      </main>
    </>
  )
}
