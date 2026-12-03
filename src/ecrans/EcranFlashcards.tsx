// Flashcards du vocabulaire : on voit le mot en français, on essaie de le dire en japonais,
// on retourne la carte, puis on répond honnêtement « Je savais » ou « Pas encore ».
// Les mots ratés reviennent en fin de séance, et plus souvent les jours suivants.
// Les cartes arrivent dans le désordre, et on peut demander un indice (lettre par lettre).

import { IconBulb, IconVolume } from '@tabler/icons-react'
import { useState } from 'react'
import { parler } from '../audio'
import EnTete from '../composants/EnTete'
import { MOT_PAR_ID } from '../data/vocabulaire'
import { lireVocab, motsAReviser, prochaineRevision, repondre } from '../flashcards'
import { lienVers } from '../navigation'
import { kanaAReviser, lireProgression } from '../progression'
import { melanger } from '../quiz'
import { lireAffichage } from '../vocabulaire'
import { localeDates, t } from '../langue'

function formatDate(jour: string): string {
  return new Date(`${jour}T12:00:00`).toLocaleDateString(localeDates(), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

// Indice : le romaji avec seulement les « lettres » premières lettres visibles,
// le reste remplacé par des tirets (les espaces et la ponctuation restent visibles).
// Ex. « arigatō » avec 2 lettres : « ar _ _ _ _ _ ».
export function texteIndice(romaji: string, lettres: number): string {
  let vues = 0
  return romaji
    .split(' ')
    .map((mot) => {
      const morceaux = [...mot].map((c) => (estLettre(c) && ++vues > lettres ? '_' : c))
      // Les lettres visibles restent collées, les tirets sont espacés : « ar_ _ » → « ar _ _ »
      return morceaux.reduce(
        (texte, m, i) => texte + (i > 0 && (m === '_' || morceaux[i - 1] === '_') ? ' ' : '') + m,
        '',
      )
    })
    .join('   ') // espace large entre les mots
}

function estLettre(c: string): boolean {
  return /\p{L}/u.test(c)
}

function nombreLettres(romaji: string): number {
  return [...romaji].filter(estLettre).length
}

function LienKana() {
  const nb = kanaAReviser(lireProgression()).length
  if (nb === 0) return null
  return (
    <p className="astuce">
      {t(`Tu as aussi ${nb} kana à réviser :`, `You also have ${nb} kana to review:`)}{' '}
      <a href={lienVers('jour')}>{t('Mes kana du jour', 'My kana of the day')}</a>.
    </p>
  )
}

export default function EcranFlashcards() {
  // Les mots les plus en retard sont choisis, puis mélangés : jamais le même ordre que la liste
  const [file, setFile] = useState<string[]>(() => melanger(motsAReviser(lireVocab())))
  const [total] = useState(file.length)
  const [revele, setRevele] = useState(false)
  const [indice, setIndice] = useState(0) // nombre de lettres montrées en indice
  const [deja, setDeja] = useState<Set<string>>(new Set()) // mots déjà notés pendant la séance
  const [reussisDuPremierCoup, setReussis] = useState(0)
  const affichage = lireAffichage()

  const vocab = lireVocab()

  // Aucun thème ajouté
  if (vocab.themes.length === 0) {
    return (
      <>
        <EnTete titre="Flashcards" retour="apprendre" />
        <main className="contenu">
          <p className="intro">
            {t(
              "Les flashcards t'aident à retenir le vocabulaire : un peu chaque jour, et les mots ratés reviennent plus souvent.",
              'Flashcards help you remember vocabulary: a little every day, and the words you miss come back more often.',
            )}
          </p>
          <p className="intro">
            {t(
              'Commence par ajouter un thème (par exemple « Konbini et courses »).',
              'Start by adding a topic (for example “Konbini and shopping”).',
            )}
          </p>
          <a className="bouton bouton-large" href={lienVers('vocabulaire')}>
            {t('Choisir un thème', 'Choose a topic')}
          </a>
          <LienKana />
        </main>
      </>
    )
  }

  // Séance terminée, ou rien à réviser
  if (file.length === 0) {
    const prochaine = prochaineRevision(lireVocab())
    return (
      <>
        <EnTete titre="Flashcards" retour="apprendre" />
        <main className="contenu">
          <div className="flash-fin">
            <span className="flash-fin-emoji" aria-hidden="true">
              🎉
            </span>
            {total > 0 ? (
              <p>
                {t('Séance terminée !', 'Session complete!')}{' '}
                <strong>{reussisDuPremierCoup}</strong>{' '}
                {t(
                  `mot${reussisDuPremierCoup > 1 ? 's' : ''} sur ${total} su${reussisDuPremierCoup > 1 ? 's' : ''} du premier coup.`,
                  `word${reussisDuPremierCoup > 1 ? 's' : ''} out of ${total} known first time.`,
                )}
              </p>
            ) : (
              <p>{t("Rien à réviser pour l'instant.", 'Nothing to review for now.')}</p>
            )}
            {prochaine && (
              <p className="astuce">
                {t('Prochaines cartes :', 'Next cards:')} {formatDate(prochaine)}.
              </p>
            )}
          </div>
          <a className="bouton bouton-secondaire bouton-large" href={lienVers('vocabulaire')}>
            {t('Ajouter un autre thème', 'Add another topic')}
          </a>
          <LienKana />
        </main>
      </>
    )
  }

  const id = file[0]
  const mot = MOT_PAR_ID.get(id)!

  function retourner() {
    setRevele(true)
    parler(mot.kana)
  }

  const lettresMax = Math.max(1, nombreLettres(mot.romaji) - 1) // on ne donne jamais tout le mot

  function noter(reussi: boolean) {
    // Seule la première réponse de la séance compte pour la répétition espacée.
    // Trouvé grâce à l'indice : bravo, mais le mot revient dès demain pour bien l'ancrer.
    if (!deja.has(id)) {
      repondre(id, reussi && indice === 0)
      setDeja(new Set(deja).add(id))
      if (reussi && indice === 0) setReussis((n) => n + 1)
    }
    // Raté : le mot revient à la fin de la séance
    setFile(reussi ? file.slice(1) : [...file.slice(1), id])
    setRevele(false)
    setIndice(0)
  }

  const faits = total - file.filter((x) => !deja.has(x)).length

  return (
    <>
      <EnTete titre="Flashcards" retour="apprendre" />
      <main className="contenu">
        <div className="progression">
          <div className="progression-texte">
            <span>{t('Cartes vues', 'Cards seen')}</span>
            <strong>
              {faits} / {total}
            </strong>
          </div>
          <div className="progression-barre">
            <div className="progression-remplie" style={{ width: `${(faits / total) * 100}%` }} />
          </div>
        </div>

        <div className="flash-carte">
          <p className="flash-consigne">{t('Comment dit-on…', 'How do you say…')}</p>
          <p className="flash-fr">{t(mot.fr, mot.en ?? mot.fr)}</p>
          {!revele && indice > 0 && (
            <p className="flash-indice" aria-live="polite">
              {texteIndice(mot.romaji, indice)}
            </p>
          )}
          {revele && (
            <div className="flash-reponse">
              <button type="button" className="flash-ecouter" onClick={() => parler(mot.kana)}>
                <span className="mot-principal" lang={affichage === 'kana' ? 'ja' : undefined}>
                  {affichage === 'romaji' ? mot.romaji : mot.kana}
                </span>
                <IconVolume size={26} aria-hidden="true" />
              </button>
              <span className="mot-secondaire">
                <span lang={affichage === 'romaji' ? 'ja' : undefined}>
                  {affichage === 'romaji' ? mot.kana : mot.romaji}
                </span>
                {mot.kanji && (
                  <span className="mot-kanji" lang="ja">
                    {mot.kanji}
                  </span>
                )}
              </span>
              {mot.note && (
                <p className="mot-note flash-note">{t(mot.note, mot.noteEn ?? mot.note)}</p>
              )}
            </div>
          )}
        </div>

        {revele ? (
          <div className="flash-boutons">
            <button type="button" className="bouton bouton-secondaire" onClick={() => noter(false)}>
              {t('Pas encore', 'Not yet')}
            </button>
            <button type="button" className="bouton" onClick={() => noter(true)}>
              {indice > 0
                ? t('Trouvé avec l’indice', 'Found with the hint')
                : t('Je savais', 'I knew it')}
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              className="bouton bouton-secondaire bouton-large flash-bouton-indice"
              onClick={() => setIndice((n) => n + 1)}
              disabled={indice >= lettresMax}
            >
              <IconBulb size={20} aria-hidden="true" />
              {indice === 0
                ? t('Un indice ?', 'A hint?')
                : indice >= lettresMax
                  ? t('Plus d’indice', 'No more hints')
                  : t('Encore une lettre', 'One more letter')}
            </button>
            <button type="button" className="bouton bouton-large" onClick={retourner}>
              {t('Voir la réponse', 'Show the answer')}
            </button>
          </>
        )}
        <p className="astuce">
          {t(
            "Dis le mot à voix haute avant de retourner la carte, puis réponds honnêtement. Un mot trouvé avec l'indice revient dès demain.",
            'Say the word out loud before flipping the card, then answer honestly. A word found with the hint comes back tomorrow.',
          )}
        </p>
      </main>
    </>
  )
}
