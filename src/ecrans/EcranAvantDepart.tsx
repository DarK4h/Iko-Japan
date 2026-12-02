// Module « Avant le départ » : la date du visa (compte à rebours des 12 mois),
// puis deux sous-menus (le logement a son propre module).

import { IconLicense, IconShieldCheck } from '@tabler/icons-react'
import { useState } from 'react'
import CarteMenu from '../composants/CarteMenu'
import CompteVisa from '../composants/CompteVisa'
import EnTete from '../composants/EnTete'
import { avecDateVisa, enregistrerProfil, lireProfil } from '../profil'
import { dateDuJour } from '../temps'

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
      <EnTete titre="Avant le départ" retour="accueil" />
      <main className="contenu">
        <p className="intro">Tout ce qu'il faut préparer avant de prendre l'avion.</p>

        {dateVisa ? (
          <CompteVisa dateVisa={dateVisa} modifiable onChanger={changer} />
        ) : (
          <section className="compte-visa">
            <div className="compte-visa-texte">
              <p className="compte-visa-titre">Tu as ton visa ?</p>
              <p className="compte-visa-detail">
                Note sa date de délivrance : tu as 12 mois pour entrer au Japon, l'appli fait le
                compte à rebours.
              </p>
              <label className="champ-doc">
                <span className="champ-doc-libelle">Date de délivrance du visa</span>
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
            titre="Visa et documents"
            description="Tes infos de visa, gardées sur ce téléphone"
            vers="documents"
          />
          <CarteMenu
            icone={<IconShieldCheck className="icone" size={30} stroke={1.8} />}
            titre="Assurance"
            description="Ce qu'il faut savoir et des propositions d'assurances PVT"
            vers="assurance"
          />
        </nav>
      </main>
    </>
  )
}
