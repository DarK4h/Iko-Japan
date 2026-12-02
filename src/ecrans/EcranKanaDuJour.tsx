// Écran « Mes kana du jour » : découverte des nouveaux kana un par un,
// puis mini-quiz, puis compte à rebours jusqu'aux prochains.

import { useState } from 'react'
import { parler } from '../audio'
import EnTete from '../composants/EnTete'
import { KANA_PAR_ID, type Kana } from '../kana'
import { lienVers } from '../navigation'
import {
  CHOIX_PAR_JOUR,
  NOMBRE_TOTAL_KANA,
  changerParJour,
  lireProgression,
  lotBonus,
  terminerLot,
  type ProgressionKana,
} from '../progression'
import { creerQuiz, reposer, type Question } from '../quiz'
import { dateDuJour, formatDuree, msAvantMinuit, useMaintenant } from '../temps'

type Phase = 'accueil' | 'decouverte' | 'quiz' | 'fin'

export default function EcranKanaDuJour() {
  const [progression, setProgression] = useState(lireProgression)
  const [phase, setPhase] = useState<Phase>(progression.lotTermine ? 'fin' : 'accueil')
  const [erreurs, setErreurs] = useState<number | null>(null) // null = pas de quiz fait cette fois
  const maintenant = useMaintenant()

  // Passage de minuit pendant que l'écran est ouvert : on recharge le nouveau lot
  if (dateDuJour(maintenant) !== progression.jour) {
    const p = lireProgression()
    setProgression(p)
    setPhase(p.lotTermine ? 'fin' : 'accueil')
    setErreurs(null)
  }

  const lot = progression.lot
    .map((id) => KANA_PAR_ID.get(id))
    .filter((k): k is Kana => k !== undefined)

  let contenu
  if (phase === 'accueil') {
    contenu = (
      <PhaseAccueil
        progression={progression}
        lot={lot}
        onChangerParJour={(n) => setProgression(changerParJour(progression, n))}
        onCommencer={() => {
          parler(lot[0].kana)
          setPhase('decouverte')
        }}
      />
    )
  } else if (phase === 'decouverte') {
    contenu = <PhaseDecouverte lot={lot} onFini={() => setPhase('quiz')} />
  } else if (phase === 'quiz') {
    contenu = (
      <PhaseQuiz
        lot={lot}
        onFini={(nbErreurs) => {
          setErreurs(nbErreurs)
          setProgression(terminerLot(progression))
          setPhase('fin')
        }}
      />
    )
  } else {
    contenu = (
      <PhaseFin
        progression={progression}
        erreurs={erreurs}
        lot={lot}
        msRestantes={msAvantMinuit(maintenant)}
        onBonus={() => {
          const p = lotBonus(progression)
          setProgression(p)
          setErreurs(null)
          setPhase('accueil')
        }}
      />
    )
  }

  return (
    <>
      <EnTete titre="Mes kana du jour" retour="kana" />
      <main className="contenu">{contenu}</main>
    </>
  )
}

// ---------- Barre de progression générale ----------
function BarreProgression({ appris }: { appris: number }) {
  const pourcent = Math.round((appris / NOMBRE_TOTAL_KANA) * 100)
  return (
    <div className="progression">
      <div className="progression-texte">
        <span>Kana appris</span>
        <strong>
          {appris} / {NOMBRE_TOTAL_KANA}
        </strong>
      </div>
      <div className="progression-barre" role="progressbar" aria-valuenow={pourcent}>
        <div className="progression-remplie" style={{ width: `${pourcent}%` }} />
      </div>
    </div>
  )
}

// ---------- 1. Accueil ----------
function PhaseAccueil(props: {
  progression: ProgressionKana
  lot: Kana[]
  onChangerParJour: (n: 2 | 3 | 5) => void
  onCommencer: () => void
}) {
  const { progression, lot } = props

  if (lot.length === 0) {
    return (
      <div className="carte-centre">
        <p className="grand-emoji">🎉</p>
        <h2>Tu as appris les {NOMBRE_TOTAL_KANA} kana !</h2>
        <p className="intro">Bravo. Continue avec le tableau pour réviser.</p>
        <a className="bouton bouton-large" href={lienVers('tableau')}>
          Voir le tableau
        </a>
      </div>
    )
  }

  return (
    <>
      <BarreProgression appris={progression.appris.length} />

      <div className="carte-centre">
        <p className="intro">
          Aujourd'hui, {lot.length} nouveau{lot.length > 1 ? 'x' : ''} kana :
        </p>
        <p className="apercu-lot" lang="ja">
          {lot.map((k) => (
            <span key={k.id}>{k.kana}</span>
          ))}
        </p>
        <button type="button" className="bouton bouton-large" onClick={props.onCommencer}>
          C'est parti !
        </button>
      </div>

      <div className="reglage">
        <span>Nouveaux kana par jour</span>
        <div className="choix-segment">
          {CHOIX_PAR_JOUR.map((n) => (
            <button
              key={n}
              type="button"
              className={`segment${progression.parJour === n ? ' segment-actif' : ''}`}
              aria-pressed={progression.parJour === n}
              onClick={() => props.onChangerParJour(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

// ---------- 2. Découverte, un kana à la fois ----------
function PhaseDecouverte({ lot, onFini }: { lot: Kana[]; onFini: () => void }) {
  const [index, setIndex] = useState(0)
  const kana = lot[index]
  const dernier = index === lot.length - 1

  const suivant = () => {
    if (dernier) {
      onFini()
    } else {
      parler(lot[index + 1].kana)
      setIndex(index + 1)
    }
  }

  return (
    <div className="carte-centre">
      <p className="etape">
        Nouveau kana {index + 1} / {lot.length} ·{' '}
        {kana.alphabet === 'hiragana' ? 'hiragana' : 'katakana'}
      </p>
      <button
        type="button"
        className="kana-geant"
        lang="ja"
        onClick={() => parler(kana.kana)}
        aria-label={`${kana.kana}, écouter`}
      >
        {kana.kana}
      </button>
      <p className="romaji-geant">{kana.romaji}</p>
      {kana.remarque && <p className="remarque">💡 {kana.remarque}</p>}

      <div className="rangee-boutons">
        <button type="button" className="bouton bouton-secondaire" onClick={() => parler(kana.kana)}>
          🔊 Écouter
        </button>
        <button
          type="button"
          className="bouton bouton-secondaire"
          onClick={() => parler(kana.kana, { lent: true })}
        >
          🐢 Lentement
        </button>
      </div>
      <button type="button" className="bouton bouton-large" onClick={suivant}>
        {dernier ? 'Au quiz !' : 'Suivant'}
      </button>
    </div>
  )
}

// ---------- 3. Mini-quiz ----------
// Une question ratée revient à la fin : il faut tout réussir au moins une fois.
function PhaseQuiz({ lot, onFini }: { lot: Kana[]; onFini: (erreurs: number) => void }) {
  const [file, setFile] = useState<Question[]>(() => creerQuiz(lot))
  const [total] = useState(lot.length * 2)
  const [reussies, setReussies] = useState(0)
  const [erreurs, setErreurs] = useState(0)
  const [reponse, setReponse] = useState<string | null>(null)

  const question = file[0]
  const juste = reponse === question.bonneReponse

  const repondre = (choix: string) => {
    if (reponse !== null) return
    setReponse(choix)
    parler(question.kana.kana)
    if (choix === question.bonneReponse) setReussies(reussies + 1)
    else setErreurs(erreurs + 1)
  }

  const continuer = () => {
    const reste = file.slice(1)
    const nouvelleFile = juste ? reste : [...reste, reposer(question)]
    if (nouvelleFile.length === 0) {
      onFini(erreurs)
      return
    }
    setFile(nouvelleFile)
    setReponse(null)
  }

  return (
    <div className="quiz">
      <div className="progression-barre" role="progressbar">
        <div className="progression-remplie" style={{ width: `${(reussies / total) * 100}%` }} />
      </div>
      <p className="etape">
        {question.sens === 'kana-romaji' ? 'Comment se lit ce kana ?' : 'Quel kana fait ce son ?'}
      </p>
      <p className={question.sens === 'kana-romaji' ? 'kana-geant' : 'romaji-enonce'} lang={question.sens === 'kana-romaji' ? 'ja' : undefined}>
        {question.enonce}
      </p>

      <div className="choix-grille">
        {question.choix.map((c) => {
          let etat = ''
          if (reponse !== null) {
            if (c === question.bonneReponse) etat = ' choix-bon'
            else if (c === reponse) etat = ' choix-faux'
          }
          return (
            <button
              key={c}
              type="button"
              className={`choix${etat}${question.sens === 'romaji-kana' ? ' choix-kana' : ''}`}
              lang={question.sens === 'romaji-kana' ? 'ja' : undefined}
              onClick={() => repondre(c)}
              disabled={reponse !== null && c !== reponse && c !== question.bonneReponse}
            >
              {c}
            </button>
          )
        })}
      </div>

      {reponse !== null && (
        <div className={`retour ${juste ? 'retour-bon' : 'retour-faux'}`}>
          <p>
            {juste ? 'Bravo ! ' : 'Pas tout à fait. '}
            <span lang="ja">{question.kana.kana}</span> se lit <strong>{question.kana.romaji}</strong>.
            {!juste && ' Cette question reviendra à la fin.'}
          </p>
          <button type="button" className="bouton bouton-large" onClick={continuer}>
            Continuer
          </button>
        </div>
      )}
    </div>
  )
}

// ---------- 4. Fin + compte à rebours ----------
function PhaseFin(props: {
  progression: ProgressionKana
  erreurs: number | null
  lot: Kana[]
  msRestantes: number
  onBonus: () => void
}) {
  const { progression, erreurs, lot } = props
  const toutAppris = progression.appris.length >= NOMBRE_TOTAL_KANA

  return (
    <>
      <div className="carte-centre">
        <p className="grand-emoji">{erreurs === 0 ? '🌸' : '✅'}</p>
        <h2>{erreurs === null ? 'Kana du jour terminés !' : 'Bravo, lot terminé !'}</h2>
        {erreurs !== null && (
          <p className="intro">
            {erreurs === 0
              ? 'Sans aucune erreur, impressionnant !'
              : `${erreurs} erreur${erreurs > 1 ? 's' : ''} corrigée${erreurs > 1 ? 's' : ''}, c'est comme ça qu'on apprend.`}
          </p>
        )}
        <p className="apercu-lot apercu-lot-petit" lang="ja">
          {lot.map((k) => (
            <span key={k.id}>{k.kana}</span>
          ))}
        </p>
      </div>

      <BarreProgression appris={progression.appris.length} />

      {!toutAppris && (
        <div className="compte-a-rebours">
          <span>Prochains kana dans</span>
          <strong>{formatDuree(props.msRestantes)}</strong>
        </div>
      )}

      <div className="pile-boutons">
        {!toutAppris && (
          <button type="button" className="bouton bouton-large" onClick={props.onBonus}>
            J'en veux plus ! (+{progression.parJour})
          </button>
        )}
        <a className="bouton bouton-large bouton-secondaire" href={lienVers('tableau')}>
          Voir le tableau
        </a>
      </div>
    </>
  )
}
