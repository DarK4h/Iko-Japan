// Module « Apprendre » : tout ce qui sert à apprendre le japonais.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { lireVocab, motsAReviser } from '../flashcards'

export default function EcranApprendre() {
  const motsDus = motsAReviser(lireVocab(), Infinity).length
  return (
    <>
      <EnTete titre="Apprendre" retour="accueil" />
      <main className="contenu">
        <p className="intro">Le japonais de survie, un peu chaque jour.</p>
        <nav className="liste-cartes">
          <CarteMenu
            icone="あ"
            titre="Kana"
            description="Hiragana et katakana : kana du jour, révisions, tableau"
            vers="kana"
          />
          <CarteMenu
            icone="📚"
            titre="Vocabulaire"
            description="Les mots de survie par thème, avec le son"
            vers="vocabulaire"
          />
          <CarteMenu
            icone="🃏"
            titre="Flashcards"
            description={
              motsDus > 0
                ? `${motsDus} mot${motsDus > 1 ? 's' : ''} à réviser aujourd'hui`
                : 'Révise le vocabulaire, un peu chaque jour'
            }
            vers="flashcards"
          />
          <CarteMenu
            icone="💬"
            titre="Phrases"
            description="Phrases utiles par situation, à écouter ou montrer"
            vers="phrases"
          />
          <CarteMenu
            icone="📈"
            titre="Progression"
            description="Ta série de jours et tes révisions du jour"
            vers="progression"
          />
        </nav>
      </main>
    </>
  )
}
