// Écran Kana : explication courte, puis accès aux tableaux et au quiz.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { PAQUETS, ORDRE_APPRENTISSAGE } from '../kana'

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

        <section className="bloc">
          <h2 className="bloc-titre">
            {ORDRE_APPRENTISSAGE.length} kana à apprendre, dans cet ordre :
          </h2>
          <ol className="liste-paquets">
            {PAQUETS.map((p) => (
              <li key={p.titre}>
                <span>{p.titre}</span>
                <span className="nombre">
                  {p.lignes.reduce((total, l) => total + l.cases.filter((c) => c).length, 0)}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <nav className="liste-cartes">
          <CarteMenu
            icone="☀"
            titre="Mes kana du jour"
            description="Révisions, puis 3 nouveaux kana"
          />
          <CarteMenu
            icone="表"
            titre="Tableau"
            description="Tous les kana, avec le son"
            vers="tableau"
          />
        </nav>
      </main>
    </>
  )
}
