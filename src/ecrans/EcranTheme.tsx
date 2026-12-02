// Un thème de vocabulaire (#/theme/konbini) ou une situation de phrases (#/situation/konbini) :
// la liste de ses mots ou phrases, avec l'audio.

import { IconCheck, IconVolume } from '@tabler/icons-react'
import { useState } from 'react'
import { parler, useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import DiagnosticSon from '../composants/DiagnosticSon'
import EnTete from '../composants/EnTete'
import { SITUATIONS } from '../data/phrases'
import { THEMES, type Mot } from '../data/vocabulaire'
import { ajouterTheme, lireVocab, retirerTheme } from '../flashcards'
import { lienVers, parametreEcran } from '../navigation'
import { enregistrerAffichage, lireAffichage, type Affichage } from '../vocabulaire'

export function CarteMot({ mot, affichage }: { mot: Mot; affichage: Affichage }) {
  const principal = affichage === 'romaji' ? mot.romaji : mot.kana
  const secondaire = affichage === 'romaji' ? mot.kana : mot.romaji
  return (
    <li className="mot">
      <button
        type="button"
        className="mot-ecouter"
        onClick={() => parler(mot.kana)}
        aria-label={`Écouter : ${mot.romaji}, ${mot.fr}`}
      >
        <span className="mot-textes">
          <span className="mot-principal" lang={affichage === 'kana' ? 'ja' : undefined}>
            {principal}
          </span>
          <span className="mot-secondaire">
            <span lang={affichage === 'romaji' ? 'ja' : undefined}>{secondaire}</span>
            {mot.kanji && (
              <span className="mot-kanji" lang="ja">
                {mot.kanji}
              </span>
            )}
          </span>
          <span className="mot-fr">{mot.fr}</span>
        </span>
        <IconVolume className="mot-icone" size={26} aria-hidden="true" />
      </button>
      {mot.note && <p className="mot-note">{mot.note}</p>}
      <button type="button" className="mot-lent" onClick={() => parler(mot.kana, { lent: true })}>
        Écouter lentement
      </button>
    </li>
  )
}

// Bouton « Ajouter à mes flashcards » (vocabulaire seulement)
function BoutonRevisions({ themeId }: { themeId: string }) {
  const [ajoute, setAjoute] = useState(() => lireVocab().themes.includes(themeId))

  if (!ajoute) {
    return (
      <button
        type="button"
        className="bouton bouton-large"
        onClick={() => {
          ajouterTheme(themeId)
          setAjoute(true)
        }}
      >
        Ajouter ce thème à mes flashcards
      </button>
    )
  }
  return (
    <div className="revisions-ajoute">
      <p>
        <IconCheck size={20} aria-hidden="true" /> Ce thème est dans tes flashcards.
      </p>
      <a className="bouton bouton-large" href={lienVers('flashcards')}>
        Réviser maintenant
      </a>
      <button
        type="button"
        className="bouton-texte bouton-danger"
        onClick={() => {
          if (window.confirm('Retirer ce thème de tes flashcards ? Ta progression sur ces mots sera effacée.')) {
            retirerTheme(themeId)
            setAjoute(false)
          }
        }}
      >
        Retirer de mes flashcards
      </button>
    </div>
  )
}

export default function EcranTheme({ source }: { source: 'vocabulaire' | 'phrases' }) {
  const liste = source === 'vocabulaire' ? THEMES : SITUATIONS
  const retour = source === 'vocabulaire' ? 'vocabulaire' : 'phrases'
  const theme = liste.find((t) => t.id === parametreEcran())
  const [affichage, setAffichage] = useState<Affichage>(lireAffichage)
  const etatVoix = useVoixJaponaise()

  function choisir(a: Affichage) {
    setAffichage(a)
    enregistrerAffichage(a)
  }

  if (!theme) {
    return (
      <>
        <EnTete titre={source === 'vocabulaire' ? 'Vocabulaire' : 'Phrases'} retour={retour} />
        <main className="contenu">
          <p className="intro">Ce thème n'existe pas (ou plus).</p>
        </main>
      </>
    )
  }

  return (
    <>
      <EnTete titre={theme.titre} retour={retour} />
      <main className="contenu">
        <AlerteVoix etat={etatVoix} />
        <DiagnosticSon />
        <div className="choix-segment choix-segment-large" role="group" aria-label="Écrire en gros">
          <button
            type="button"
            className={`segment ${affichage === 'romaji' ? 'segment-actif' : ''}`}
            aria-pressed={affichage === 'romaji'}
            onClick={() => choisir('romaji')}
          >
            Romaji en gros
          </button>
          <button
            type="button"
            className={`segment ${affichage === 'kana' ? 'segment-actif' : ''}`}
            aria-pressed={affichage === 'kana'}
            onClick={() => choisir('kana')}
          >
            Kana en gros
          </button>
        </div>

        <ul className="liste-mots">
          {theme.mots.map((m) => (
            <CarteMot key={m.id} mot={m} affichage={affichage} />
          ))}
        </ul>

        {source === 'vocabulaire' ? (
          <BoutonRevisions themeId={theme.id} />
        ) : (
          <p className="astuce">
            Touche une phrase pour l'entendre. Astuce : montre l'écran à ton interlocuteur, le
            japonais est écrit juste en dessous.
          </p>
        )}
      </main>
    </>
  )
}
