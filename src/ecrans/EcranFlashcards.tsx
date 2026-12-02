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

function formatDate(jour: string): string {
  return new Date(`${jour}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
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
      Tu as aussi {nb} kana à réviser : <a href={lienVers('jour')}>Mes kana du jour</a>.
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
            Les flashcards t'aident à retenir le vocabulaire : un peu chaque jour, et les mots ratés
            reviennent plus souvent.
          </p>
          <p className="intro">Commence par ajouter un thème (par exemple « Konbini et courses »).</p>
          <a className="bouton bouton-large" href={lienVers('vocabulaire')}>
            Choisir un thème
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
                Séance terminée ! <strong>{reussisDuPremierCoup}</strong> mot
                {reussisDuPremierCoup > 1 ? 's' : ''} sur {total} su{reussisDuPremierCoup > 1 ? 's' : ''} du
                premier coup.
              </p>
            ) : (
              <p>Rien à réviser pour l'instant.</p>
            )}
            {prochaine && <p className="astuce">Prochaines cartes : {formatDate(prochaine)}.</p>}
          </div>
          <a className="bouton bouton-secondaire bouton-large" href={lienVers('vocabulaire')}>
            Ajouter un autre thème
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
            <span>Cartes vues</span>
            <strong>
              {faits} / {total}
            </strong>
          </div>
          <div className="progression-barre">
            <div className="progression-remplie" style={{ width: `${(faits / total) * 100}%` }} />
          </div>
        </div>

        <div className="flash-carte">
          <p className="flash-consigne">Comment dit-on…</p>
          <p className="flash-fr">{mot.fr}</p>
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
              {mot.note && <p className="mot-note flash-note">{mot.note}</p>}
            </div>
          )}
        </div>

        {revele ? (
          <div className="flash-boutons">
            <button type="button" className="bouton bouton-secondaire" onClick={() => noter(false)}>
              Pas encore
            </button>
            <button type="button" className="bouton" onClick={() => noter(true)}>
              {indice > 0 ? 'Trouvé avec l’indice' : 'Je savais'}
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
              {indice === 0 ? 'Un indice ?' : indice >= lettresMax ? 'Plus d’indice' : 'Encore une lettre'}
            </button>
            <button type="button" className="bouton bouton-large" onClick={retourner}>
              Voir la réponse
            </button>
          </>
        )}
        <p className="astuce">
          Dis le mot à voix haute avant de retourner la carte, puis réponds honnêtement. Un mot trouvé
          avec l'indice revient dès demain.
        </p>
      </main>
    </>
  )
}
