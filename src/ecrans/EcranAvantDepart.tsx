// Module « Avant le départ » : trois sous-menus.

import { IconBuildingCommunity, IconId, IconShieldCheck } from '@tabler/icons-react'
import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'

export default function EcranAvantDepart() {
  return (
    <>
      <EnTete titre="Avant le départ" retour="accueil" />
      <main className="contenu">
        <p className="intro">Tout ce qu'il faut préparer avant de prendre l'avion.</p>
        <nav className="liste-cartes">
          <CarteMenu
            icone={<IconId className="icone" size={30} stroke={1.8} />}
            titre="Visa et documents"
            description="Tes infos de visa et de carte de résident, gardées sur ce téléphone"
            vers="documents"
          />
          <CarteMenu
            icone={<IconShieldCheck className="icone" size={30} stroke={1.8} />}
            titre="Assurance"
            description="Ce qu'il faut savoir et des propositions d'assurances PVT"
            vers="assurance"
          />
          <CarteMenu
            icone={<IconBuildingCommunity className="icone" size={30} stroke={1.8} />}
            titre="Logement"
            description="Hôtels, auberges, share houses : liens et budgets"
            vers="logement"
          />
        </nav>
      </main>
    </>
  )
}
