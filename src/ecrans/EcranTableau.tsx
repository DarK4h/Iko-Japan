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
import { t } from '../langue'

// Petite explication sous le titre de chaque groupe
// (fonction : le texte est choisi dans la langue de l'appli au moment de l'affichage)
const explication = (g: Groupe): string =>
  ({
    base: t(
      'Les sons de base : une voyelle seule, ou une consonne + une voyelle.',
      'The basic sounds: a vowel on its own, or a consonant + a vowel.',
    ),
    dakuten: t(
      'Le ゛ rend le son plus « vibrant » (k → g, s → z, t → d, h → b). Le ゜ transforme h en p.',
      'The ゛ makes the sound “voiced” (k → g, s → z, t → d, h → b). The ゜ turns h into p.',
    ),
    yoon: t(
      'Un kana en « i » + un petit ゃ, ゅ ou ょ : き + ゃ = きゃ (kya).',
      'A kana ending in “i” + a small ゃ, ゅ or ょ: き + ゃ = きゃ (kya).',
    ),
  })[g]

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
      <EnTete titre={t('Tableau des kana', 'Kana chart')} retour="kana" />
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
          {t(
            "Touche un kana pour l'entendre. En vert : les kana que tu as appris. Un point bleu = une remarque à lire.",
            'Tap a kana to hear it. In green: the kana you have learned. A blue dot = a note to read.',
          )}
        </p>

        {PAQUETS.filter((p) => p.alphabet === alphabet).map((p) => (
          <section key={p.titre} className="section-tableau">
            <h2 className="section-titre">{t(p.titre, p.titreEn)}</h2>
            <p className="section-explication">{explication(p.groupe)}</p>
            <GrilleKana
              lignes={p.lignes}
              selectionId={selectionId}
              appris={appris}
              onChoisir={choisir}
            />
          </section>
        ))}

        <h2 className="titre-section">{t("C'est quoi, les kana ?", 'What are kana?')}</h2>
        <p className="intro">
          {t(
            'Le japonais utilise deux alphabets de sons, les kana. Chacun a 46 caractères de base.',
            'Japanese uses two sound alphabets, the kana. Each has 46 basic characters.',
          )}
        </p>
        <ul className="explications">
          <li>
            <span className="jp">ひらがな</span> <strong>hiragana</strong> :{' '}
            {t('les mots japonais et la grammaire.', 'Japanese words and grammar.')}
          </li>
          <li>
            <span className="jp">カタカナ</span> <strong>katakana</strong> :{' '}
            {t("les mots venus d'autres langues, comme", 'words from other languages, like')}{' '}
            <span className="jp">コンビニ</span>{' '}
            {t('(konbini, la supérette).', '(konbini, the convenience store).')}
          </li>
        </ul>
      </main>

      {selection && (
        <aside className="fiche" aria-live="polite">
          <button
            type="button"
            className="fiche-fermer"
            onClick={() => setSelectionId(undefined)}
            aria-label={t('Fermer', 'Close')}
          >
            ×
          </button>
          <div className="fiche-haut">
            <span className="fiche-kana" lang="ja">
              {selection.kana}
            </span>
            <span className="fiche-romaji">{selection.romaji}</span>
          </div>
          {selection.remarque && (
            <p className="fiche-remarque">
              {t(selection.remarque, selection.remarqueEn ?? selection.remarque)}
            </p>
          )}
          <div className="fiche-boutons">
            <button type="button" className="bouton" onClick={() => parler(selection.kana)}>
              🔊 {t('Réécouter', 'Play again')}
            </button>
            <button
              type="button"
              className="bouton bouton-secondaire"
              onClick={() => parler(selection.kana, { lent: true })}
            >
              🐢 {t('Lentement', 'Slowly')}
            </button>
          </div>
        </aside>
      )}
    </>
  )
}
