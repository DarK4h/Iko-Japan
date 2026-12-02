// Module « Apprendre » : tout ce qui sert à apprendre le japonais.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'

export default function EcranApprendre() {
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
          <CarteMenu icone="🃏" titre="Flashcards" description="Cartes à répétition espacée" />
          <CarteMenu
            icone="📚"
            titre="Vocabulaire"
            description="Les mots de survie par thème, avec le son"
            vers="vocabulaire"
          />
          <CarteMenu icone="💬" titre="Phrases" description="Phrases utiles par situation" />
          <CarteMenu icone="📈" titre="Progression" description="Ta série et tes révisions du jour" />
        </nav>
      </main>
    </>
  )
}
