// « J'ai obtenu mon visa ! » : on note la date de délivrance, le compte à rebours des 12 mois
// démarre, et l'appli passe en mode « j'ai mon visa » (toute l'appli devient accessible).
// La date va dans le profil (synchronisé) et pré-remplit la fiche Visa (gardée sur le téléphone).

import { IconConfetti } from '@tabler/icons-react'
import { useState } from 'react'
import CompteVisa, { formaterDate } from '../composants/CompteVisa'
import EnTete from '../composants/EnTete'
import { enregistrerDocument, lireDocuments } from '../documents'
import { lienVers } from '../navigation'
import {
  avecDateVisa,
  dateLimiteEntree,
  enregistrerProfil,
  etapeDuProfil,
  lireProfil,
} from '../profil'
import { dateDuJour } from '../temps'

// Pré-remplit la fiche Visa (Avant le départ → Visa et documents) sans écraser ce qui y est déjà
function preremplirFicheVisa(dateVisa: string) {
  const visa = lireDocuments().visa ?? {}
  enregistrerDocument('visa', {
    ...visa,
    dateDelivrance: visa.dateDelivrance || dateVisa,
    dateLimiteEntree: visa.dateLimiteEntree || dateLimiteEntree(dateVisa),
  })
}

export default function EcranVisaObtenu() {
  const profil = lireProfil()
  const [date, setDate] = useState(profil?.dateVisa ?? '')
  const [valide, setValide] = useState(
    profil !== null && etapeDuProfil(profil) !== 'dossier' && !!profil.dateVisa,
  )
  const aujourdhui = dateDuJour()
  const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= aujourdhui

  function valider() {
    const p = lireProfil()
    if (!p || !dateOk) return
    enregistrerProfil({ ...avecDateVisa(p, date), etape: 'visa', auJapon: false })
    preremplirFicheVisa(date)
    setValide(true)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <EnTete titre="J'ai obtenu mon visa !" retour="accueil" />
      <main className="contenu">
        {valide && profil ? (
          <>
            <section className="visa-bravo" role="status">
              <IconConfetti size={48} stroke={1.6} aria-hidden="true" />
              <h2 className="visa-bravo-titre">Let's go, tu as eu ton visa ! 🎉</h2>
              <p>
                Tu as maintenant <strong>12 mois</strong> pour l'utiliser. Le compte à rebours a
                démarré le <strong>{formaterDate(lireProfil()?.dateVisa ?? date)}</strong>.
              </p>
            </section>
            <CompteVisa dateVisa={lireProfil()?.dateVisa ?? date} />
            <p className="intro">
              Toute l'appli est maintenant ouverte : préparer ton départ, ton assurance, ton
              logement, tes démarches à l'arrivée… La date est aussi notée dans ta fiche Visa.
            </p>
            <a className="bouton bouton-large" href={lienVers('accueil')}>
              Découvrir toute l'appli
            </a>
          </>
        ) : (
          <>
            <section className="visa-bravo">
              <IconConfetti size={48} stroke={1.6} aria-hidden="true" />
              <h2 className="visa-bravo-titre">Félicitations ! 🎉</h2>
              <p>Note la date de délivrance écrite sur ton visa : le compte à rebours démarre.</p>
            </section>

            <label className="champ-doc">
              <span className="champ-doc-libelle">Date de délivrance du visa</span>
              <input
                className="champ-date"
                type="date"
                value={date}
                max={aujourdhui}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            {dateOk && (
              <p className="astuce">
                Tu auras jusqu'au {formaterDate(dateLimiteEntree(date))} environ pour entrer au
                Japon.
              </p>
            )}
            <button
              type="button"
              className="bouton bouton-large"
              disabled={!dateOk}
              onClick={valider}
            >
              C'est parti !
            </button>
            <p className="astuce">
              L'appli passera en mode « j'ai mon visa » : tout le reste s'ouvre (départ, logement,
              arrivée…). Tu pourras changer cette date dans Avant le départ.
            </p>
          </>
        )}
      </main>
    </>
  )
}
