// Écran Tableau : tous les kana, par alphabet. On touche une case pour
// l'entendre et voir sa fiche en bas de l'écran.

import { useState } from 'react'
import { parler, useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import DiagnosticSon from '../composants/DiagnosticSon'
import EnTete from '../composants/EnTete'
import GrilleKana from '../composants/GrilleKana'
import { KANA_PAR_ID, PAQUETS, type Alphabet, type Groupe } from '../kana'
import { lireProgression } from '../progression'

// Petite explication sous le titre de chaque groupe
const EXPLICATIONS: Record<Groupe, string> = {
  base: 'Les sons de base : une voyelle seule, ou une consonne + une voyelle.',
  dakuten:
    'Le ゛ rend le son plus « vibrant » (k → g, s → z, t → d, h → b). Le ゜ transforme h en p.',
  yoon: 'Un kana en « i » + un petit ゃ, ゅ ou ょ : き + ゃ = きゃ (kya).',
}

export default function EcranTableau() {
  const [alphabet, setAlphabet] = useState<Alphabet>('hiragana')
  const [selectionId, setSelectionId] = useState<string>()
  const etatVoix = useVoixJaponaise()
  const [appris] = useState(() => new Set(lireProgression().appris))

  const selection = selectionId ? KANA_PAR_ID.get(selectionId) : undefined

  const choisir = (id: string) => {
    setSelectionId(id)
    parler(id)
  }

  return (
    <>
      <EnTete titre="Tableau des kana" retour="kana" />
      <main className={`contenu${selection ? ' contenu-avec-fiche' : ''}`}>
        <AlerteVoix etat={etatVoix} />
        <DiagnosticSon />

        <div className="onglets" role="tablist">
          {(['hiragana', 'katakana'] as const).map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              aria-selected={alphabet === a}
              className={`onglet${alphabet === a ? ' onglet-actif' : ''}`}
              onClick={() => setAlphabet(a)}
            >
              <span lang="ja">{a === 'hiragana' ? 'ひらがな' : 'カタカナ'}</span>
              <span className="onglet-sous-titre">{a}</span>
            </button>
          ))}
        </div>

        <p className="astuce">
          Touche un kana pour l'entendre. En vert : les kana que tu as appris. Un point bleu = une
          remarque à lire.
        </p>

        {PAQUETS.filter((p) => p.alphabet === alphabet).map((p) => (
          <section key={p.titre} className="section-tableau">
            <h2 className="section-titre">{p.titre}</h2>
            <p className="section-explication">{EXPLICATIONS[p.groupe]}</p>
            <GrilleKana
              lignes={p.lignes}
              selectionId={selectionId}
              appris={appris}
              onChoisir={choisir}
            />
          </section>
        ))}

        <h2 className="titre-section">C'est quoi, les kana ?</h2>
        <p className="intro">
          Le japonais utilise deux alphabets de sons, les <strong>kana</strong>. Chacun a 46
          caractères de base.
        </p>
        <ul className="explications">
          <li>
            <span className="jp">ひらがな</span> <strong>hiragana</strong> : les mots japonais et la
            grammaire.
          </li>
          <li>
            <span className="jp">カタカナ</span> <strong>katakana</strong> : les mots venus d'autres
            langues, comme <span className="jp">コンビニ</span> (konbini, la supérette).
          </li>
        </ul>
      </main>

      {selection && (
        <aside className="fiche" aria-live="polite">
          <button
            type="button"
            className="fiche-fermer"
            onClick={() => setSelectionId(undefined)}
            aria-label="Fermer"
          >
            ×
          </button>
          <div className="fiche-haut">
            <span className="fiche-kana" lang="ja">
              {selection.kana}
            </span>
            <span className="fiche-romaji">{selection.romaji}</span>
          </div>
          {selection.remarque && <p className="fiche-remarque">{selection.remarque}</p>}
          <div className="fiche-boutons">
            <button type="button" className="bouton" onClick={() => parler(selection.kana)}>
              🔊 Réécouter
            </button>
            <button
              type="button"
              className="bouton bouton-secondaire"
              onClick={() => parler(selection.kana, { lent: true })}
            >
              🐢 Lentement
            </button>
          </div>
        </aside>
      )}
    </>
  )
}
