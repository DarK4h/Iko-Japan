// Module « Avant le départ » : la date du visa (compte à rebours des 12 mois),
// puis deux sous-menus (le logement a son propre module).

import { IconLicense, IconShieldCheck } from '@tabler/icons-react'
import { useState } from 'react'
import CarteMenu from '../composants/CarteMenu'
import CompteVisa from '../composants/CompteVisa'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import { avecDateVisa, enregistrerProfil, lireProfil } from '../profil'
import { dateDuJour } from '../temps'
import { t } from '../langue'

export default function EcranAvantDepart() {
  const [dateVisa, setDateVisa] = useState<string | null>(() => lireProfil()?.dateVisa ?? null)

  // La date va dans le profil (synchronisé avec le compte)
  function changer(date: string | null) {
    const p = lireProfil()
    if (!p) return
    enregistrerProfil(avecDateVisa(p, date))
    setDateVisa(date)
  }

  return (
    <>
      <EnTete titre={t('Avant le départ', 'Before you leave')} retour="accueil" module="depart" />
      <main className="contenu" style={couleursModule('depart')}>
        <p className="intro">
          {t(
            "Tout ce qu'il faut préparer avant de prendre l'avion.",
            'Everything to prepare before you fly.',
          )}
        </p>

        {dateVisa ? (
          <CompteVisa dateVisa={dateVisa} modifiable onChanger={changer} />
        ) : (
          <section className="compte-visa">
            <div className="compte-visa-texte">
              <p className="compte-visa-titre">{t('Tu as ton visa ?', 'Got your visa?')}</p>
              <p className="compte-visa-detail">
                {t(
                  "Note sa date de délivrance : tu as 12 mois pour entrer au Japon, l'appli fait le compte à rebours.",
                  'Enter its date of issue: you have 12 months to enter Japan, the app counts down for you.',
                )}
              </p>
              <label className="champ-doc">
                <span className="champ-doc-libelle">
                  {t('Date de délivrance du visa', 'Visa date of issue')}
                </span>
                <input
                  className="champ-date"
                  type="date"
                  max={dateDuJour()}
                  onChange={(e) => e.target.value && changer(e.target.value)}
                />
              </label>
            </div>
          </section>
        )}

        <nav className="liste-cartes">
          <CarteMenu
            icone={<IconLicense className="icone" size={30} stroke={1.8} />}
            titre={t('Visa et documents', 'Visa and documents')}
            description={t(
              'Tes infos de visa, gardées sur ce téléphone',
              'Your visa details, kept on this phone',
            )}
            vers="documents"
          />
          <CarteMenu
            icone={<IconShieldCheck className="icone" size={30} stroke={1.8} />}
            titre={t('Assurance', 'Insurance')}
            description={t(
              "Ce qu'il faut savoir et des propositions d'assurances PVT",
              'What to know and some Working Holiday insurance options',
            )}
            vers="assurance"
          />
        </nav>
      </main>
    </>
  )
}
