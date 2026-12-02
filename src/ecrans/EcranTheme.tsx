// Un thème de vocabulaire : la liste de ses mots, avec l'audio.
// L'adresse donne le thème : #/theme/konbini

import { IconVolume } from '@tabler/icons-react'
import { useState } from 'react'
import { parler, useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import DiagnosticSon from '../composants/DiagnosticSon'
import EnTete from '../composants/EnTete'
import { THEMES, type Mot } from '../data/vocabulaire'
import { parametreEcran } from '../navigation'
import { enregistrerAffichage, lireAffichage, type Affichage } from '../vocabulaire'

function CarteMot({ mot, affichage }: { mot: Mot; affichage: Affichage }) {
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

export default function EcranTheme() {
  const theme = THEMES.find((t) => t.id === parametreEcran())
  const [affichage, setAffichage] = useState<Affichage>(lireAffichage)
  const etatVoix = useVoixJaponaise()

  function choisir(a: Affichage) {
    setAffichage(a)
    enregistrerAffichage(a)
  }

  if (!theme) {
    return (
      <>
        <EnTete titre="Vocabulaire" retour="vocabulaire" />
        <main className="contenu">
          <p className="intro">Ce thème n'existe pas (ou plus).</p>
        </main>
      </>
    )
  }

  return (
    <>
      <EnTete titre={theme.titre} retour="vocabulaire" />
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

        <p className="astuce">
          Touche un mot pour l'entendre. Bientôt : ajouter ce thème à tes flashcards pour le
          réviser chaque jour.
        </p>
      </main>
    </>
  )
}
