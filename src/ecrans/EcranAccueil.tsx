// Écran d'accueil : la liste des modules de l'appli.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'

export default function EcranAccueil() {
  return (
    <>
      <EnTete titre="PVT Japan Helper" />
      <main className="contenu">
        <p className="intro">Ton compagnon pour un PVT au Japon, un petit pas chaque jour.</p>

        <nav className="liste-cartes">
          <CarteMenu
            icone="あ"
            titre="Kana"
            description="Hiragana et katakana : tableaux et quiz"
            vers="kana"
          />
          <CarteMenu icone="🃏" titre="Révisions" description="Flashcards à répétition espacée" />
          <CarteMenu icone="📚" titre="Vocabulaire" description="Les mots de survie par thème" />
          <CarteMenu icone="💬" titre="Phrases" description="Phrases utiles par situation" />
          <CarteMenu icone="📈" titre="Progression" description="Ta série et tes révisions du jour" />
        </nav>
      </main>
    </>
  )
}
