// Écran Kana : explication courte, puis accès aux tableaux et au quiz.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'

export default function EcranKana() {
  return (
    <>
      <EnTete titre="Kana" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Le japonais utilise deux alphabets de sons, les <strong>kana</strong>. Chacun a 46
          caractères de base.
        </p>
        <ul className="explications">
          <li>
            <span className="jp">ひらがな</span> <strong>hiragana</strong> : les mots japonais et
            la grammaire.
          </li>
          <li>
            <span className="jp">カタカナ</span> <strong>katakana</strong> : les mots venus
            d'autres langues, comme <span className="jp">コンビニ</span> (konbini, la supérette).
          </li>
        </ul>

        <nav className="liste-cartes">
          <CarteMenu icone="表" titre="Tableaux" description="Voir et écouter chaque kana" />
          <CarteMenu icone="？" titre="Quiz" description="Tester ce que tu as retenu" />
        </nav>
      </main>
    </>
  )
}
