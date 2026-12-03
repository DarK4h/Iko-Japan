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
import { langue, t } from '../langue'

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
      <EnTete titre={t("J'ai obtenu mon visa !", 'I got my visa!')} retour="accueil" />
      <main className="contenu">
        {valide && profil ? (
          <>
            <section className="visa-bravo" role="status">
              <IconConfetti size={48} stroke={1.6} aria-hidden="true" />
              <h2 className="visa-bravo-titre">
                {t("Let's go, tu as eu ton visa ! 🎉", "Let's go, you got your visa! 🎉")}
              </h2>
              {langue() === 'en' ? (
                <p>
                  You now have <strong>12 months</strong> to use it. The countdown started on{' '}
                  <strong>{formaterDate(lireProfil()?.dateVisa ?? date)}</strong>.
                </p>
              ) : (
                <p>
                  Tu as maintenant <strong>12 mois</strong> pour l'utiliser. Le compte à rebours a
                  démarré le <strong>{formaterDate(lireProfil()?.dateVisa ?? date)}</strong>.
                </p>
              )}
            </section>
            <CompteVisa dateVisa={lireProfil()?.dateVisa ?? date} />
            <p className="intro">
              {t(
                "Toute l'appli est maintenant ouverte : préparer ton départ, ton assurance, ton logement, tes démarches à l'arrivée… La date est aussi notée dans ta fiche Visa.",
                'The whole app is now open: preparing your departure, your insurance, your housing, your paperwork on arrival… The date is also saved in your Visa card.',
              )}
            </p>
            <a className="bouton bouton-large" href={lienVers('accueil')}>
              {t("Découvrir toute l'appli", 'Explore the whole app')}
            </a>
          </>
        ) : (
          <>
            <section className="visa-bravo">
              <IconConfetti size={48} stroke={1.6} aria-hidden="true" />
              <h2 className="visa-bravo-titre">{t('Félicitations ! 🎉', 'Congratulations! 🎉')}</h2>
              <p>
                {t(
                  'Note la date de délivrance écrite sur ton visa : le compte à rebours démarre.',
                  'Enter the date of issue written on your visa: the countdown starts.',
                )}
              </p>
            </section>

            <label className="champ-doc">
              <span className="champ-doc-libelle">
                {t('Date de délivrance du visa', 'Visa date of issue')}
              </span>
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
                {t(
                  `Tu auras jusqu'au ${formaterDate(dateLimiteEntree(date))} environ pour entrer au Japon.`,
                  `You will have until about ${formaterDate(dateLimiteEntree(date))} to enter Japan.`,
                )}
              </p>
            )}
            <button
              type="button"
              className="bouton bouton-large"
              disabled={!dateOk}
              onClick={valider}
            >
              {t("C'est parti !", "Let's go!")}
            </button>
            <p className="astuce">
              {t(
                "L'appli passera en mode « j'ai mon visa » : tout le reste s'ouvre (départ, logement, arrivée…). Tu pourras changer cette date dans Avant le départ.",
                'The app will switch to “I have my visa” mode: everything else opens up (departure, housing, arrival…). You can change this date in Before you leave.',
              )}
            </p>
          </>
        )}
      </main>
    </>
  )
}
