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
import { t } from '../langue'

export function CarteMot({ mot, affichage }: { mot: Mot; affichage: Affichage }) {
  const principal = affichage === 'romaji' ? mot.romaji : mot.kana
  const secondaire = affichage === 'romaji' ? mot.kana : mot.romaji
  // Traduction dans la langue de l'appli (en français si l'anglais n'existe pas encore)
  const traduction = t(mot.fr, mot.en ?? mot.fr)
  return (
    <li className="mot">
      <button
        type="button"
        className="mot-ecouter"
        onClick={() => parler(mot.kana)}
        aria-label={`${t('Écouter :', 'Listen:')} ${mot.romaji}, ${traduction}`}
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
          <span className="mot-fr">{traduction}</span>
        </span>
        <IconVolume className="mot-icone" size={26} aria-hidden="true" />
      </button>
      {mot.note && <p className="mot-note">{t(mot.note, mot.noteEn ?? mot.note)}</p>}
      <button type="button" className="mot-lent" onClick={() => parler(mot.kana, { lent: true })}>
        {t('Écouter lentement', 'Listen slowly')}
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
        {t('Ajouter ce thème à mes flashcards', 'Add this topic to my flashcards')}
      </button>
    )
  }
  return (
    <div className="revisions-ajoute">
      <p>
        <IconCheck size={20} aria-hidden="true" />{' '}
        {t('Ce thème est dans tes flashcards.', 'This topic is in your flashcards.')}
      </p>
      <a className="bouton bouton-large" href={lienVers('flashcards')}>
        {t('Réviser maintenant', 'Review now')}
      </a>
      <button
        type="button"
        className="bouton-texte bouton-danger"
        onClick={() => {
          if (
            window.confirm(
              t(
                'Retirer ce thème de tes flashcards ? Ta progression sur ces mots sera effacée.',
                'Remove this topic from your flashcards? Your progress on these words will be erased.',
              ),
            )
          ) {
            retirerTheme(themeId)
            setAjoute(false)
          }
        }}
      >
        {t('Retirer de mes flashcards', 'Remove from my flashcards')}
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
        <EnTete
          titre={
            source === 'vocabulaire' ? t('Vocabulaire', 'Vocabulary') : t('Phrases', 'Phrases')
          }
          retour={retour}
        />
        <main className="contenu">
          <p className="intro">
            {t("Ce thème n'existe pas (ou plus).", 'This topic doesn’t exist (anymore).')}
          </p>
        </main>
      </>
    )
  }

  return (
    <>
      <EnTete titre={t(theme.titre, theme.titreEn ?? theme.titre)} retour={retour} />
      <main className="contenu">
        <AlerteVoix etat={etatVoix} />
        <DiagnosticSon />
        <div
          className="choix-segment choix-segment-large"
          role="group"
          aria-label={t('Écrire en gros', 'Show in large')}
        >
          <button
            type="button"
            className={`segment ${affichage === 'romaji' ? 'segment-actif' : ''}`}
            aria-pressed={affichage === 'romaji'}
            onClick={() => choisir('romaji')}
          >
            {t('Romaji en gros', 'Large romaji')}
          </button>
          <button
            type="button"
            className={`segment ${affichage === 'kana' ? 'segment-actif' : ''}`}
            aria-pressed={affichage === 'kana'}
            onClick={() => choisir('kana')}
          >
            {t('Kana en gros', 'Large kana')}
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
            {t(
              "Touche une phrase pour l'entendre. Astuce : montre l'écran à ton interlocuteur, le japonais est écrit juste en dessous.",
              'Tap a phrase to hear it. Tip: show the screen to the person you’re talking to, the Japanese is written right below.',
            )}
          </p>
        )}
      </main>
    </>
  )
}
