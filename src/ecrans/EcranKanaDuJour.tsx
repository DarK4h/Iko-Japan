// Écran « Mes kana du jour » : d'abord les révisions des kana déjà appris,
// puis découverte des nouveaux kana un par un, mini-quiz, et compte à rebours.

import { useState } from 'react'
import { parler } from '../audio'
import EnTete from '../composants/EnTete'
import { KANA_PAR_ID, type Kana } from '../kana'
import { lienVers } from '../navigation'
import {
  CHOIX_PAR_JOUR,
  NOMBRE_TOTAL_KANA,
  changerParJour,
  enregistrerRevisions,
  kanaAReviser,
  lireProgression,
  lotBonus,
  terminerLot,
  type ProgressionKana,
} from '../progression'
import { creerQuiz, creerQuizRevision, reposer, type Question } from '../quiz'
import { dateDuJour, formatDuree, msAvantMinuit, useMaintenant } from '../temps'
import { t } from '../langue'

type Phase = 'accueil' | 'revision' | 'decouverte' | 'quiz' | 'fin'
type Bilan = { total: number; reussis: number } // résultat des révisions

const versKana = (ids: string[]) =>
  ids.map((id) => KANA_PAR_ID.get(id)).filter((k): k is Kana => k !== undefined)

function phaseDeDepart(p: ProgressionKana): Phase {
  return p.lotTermine && kanaAReviser(p).length === 0 ? 'fin' : 'accueil'
}

export default function EcranKanaDuJour() {
  const [progression, setProgression] = useState(lireProgression)
  const [phase, setPhase] = useState<Phase>(() => phaseDeDepart(progression))
  const [erreurs, setErreurs] = useState<number | null>(null) // null = pas de quiz fait cette fois
  const [bilan, setBilan] = useState<Bilan | null>(null)
  const maintenant = useMaintenant()

  // Passage de minuit pendant que l'écran est ouvert : on recharge le nouveau lot
  if (dateDuJour(maintenant) !== progression.jour) {
    const p = lireProgression()
    setProgression(p)
    setPhase(phaseDeDepart(p))
    setErreurs(null)
    setBilan(null)
  }

  const lot = versKana(progression.lot)
  const aReviser = versKana(kanaAReviser(progression))
  const resteDesNouveaux = !progression.lotTermine && lot.length > 0

  // Lance la découverte des nouveaux kana (ou la fin s'il n'y en a pas)
  const allerAuxNouveaux = () => {
    if (resteDesNouveaux) {
      parler(lot[0].kana)
      setPhase('decouverte')
    } else {
      setPhase('fin')
    }
  }

  let contenu
  if (phase === 'accueil') {
    contenu = (
      <PhaseAccueil
        progression={progression}
        lot={resteDesNouveaux ? lot : []}
        aReviser={aReviser}
        onChangerParJour={(n) => setProgression(changerParJour(progression, n))}
        onCommencer={() => (aReviser.length > 0 ? setPhase('revision') : allerAuxNouveaux())}
      />
    )
  } else if (phase === 'revision') {
    contenu = (
      <>
        <p className="bandeau-phase">🔁 {t('Révisions', 'Reviews')}</p>
        <PhaseQuiz
          key="revision"
          creer={() => creerQuizRevision(aReviser)}
          onFini={(_, rates) => {
            const resultats = Object.fromEntries(aReviser.map((k) => [k.id, !rates.has(k.id)]))
            setProgression(enregistrerRevisions(progression, resultats))
            setBilan({ total: aReviser.length, reussis: aReviser.length - rates.size })
            allerAuxNouveaux()
          }}
        />
      </>
    )
  } else if (phase === 'decouverte') {
    contenu = <PhaseDecouverte lot={lot} onFini={() => setPhase('quiz')} />
  } else if (phase === 'quiz') {
    contenu = (
      <>
        <p className="bandeau-phase">✏️ {t('Quiz des nouveaux kana', 'New kana quiz')}</p>
        <PhaseQuiz
          key="quiz"
          creer={() => creerQuiz(lot)}
          onFini={(nbErreurs) => {
            setErreurs(nbErreurs)
            setProgression(terminerLot(progression))
            setPhase('fin')
          }}
        />
      </>
    )
  } else {
    contenu = (
      <PhaseFin
        progression={progression}
        erreurs={erreurs}
        bilan={bilan}
        lot={lot}
        msRestantes={msAvantMinuit(maintenant)}
        onBonus={() => {
          const p = lotBonus(progression)
          setProgression(p)
          setErreurs(null)
          setBilan(null)
          setPhase('accueil')
        }}
      />
    )
  }

  return (
    <>
      <EnTete titre={t('Mes kana du jour', 'My kana of the day')} retour="kana" />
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
        <span>{t('Kana appris', 'Kana learned')}</span>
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
  lot: Kana[] // vide si le lot du jour est déjà fait
  aReviser: Kana[]
  onChangerParJour: (n: 2 | 3 | 5) => void
  onCommencer: () => void
}) {
  const { progression, lot, aReviser } = props

  if (lot.length === 0 && aReviser.length === 0) {
    return (
      <div className="carte-centre">
        <p className="grand-emoji">🎉</p>
        <h2>
          {t(
            `Tu as appris les ${NOMBRE_TOTAL_KANA} kana !`,
            `You have learned all ${NOMBRE_TOTAL_KANA} kana!`,
          )}
        </h2>
        <p className="intro">
          {t(
            'Bravo. Continue avec le tableau pour réviser.',
            'Well done. Keep going with the chart to review.',
          )}
        </p>
        <a className="bouton bouton-large" href={lienVers('tableau')}>
          {t('Voir le tableau', 'See the chart')}
        </a>
      </div>
    )
  }

  return (
    <>
      <BarreProgression appris={progression.appris.length} />

      <div className="carte-centre">
        {aReviser.length > 0 && (
          <>
            <p className="intro">
              🔁{' '}
              {t(
                `D'abord, ${aReviser.length} kana à réviser :`,
                `First, ${aReviser.length} kana to review:`,
              )}
            </p>
            <p className="apercu-revision" lang="ja">
              {aReviser.map((k) => (
                <span key={k.id}>{k.kana}</span>
              ))}
            </p>
          </>
        )}
        {lot.length > 0 ? (
          <>
            <p className="intro">
              {aReviser.length > 0
                ? t(
                    `Puis ${lot.length} nouveau${lot.length > 1 ? 'x' : ''} kana :`,
                    `Then ${lot.length} new kana:`,
                  )
                : t(
                    `Aujourd'hui, ${lot.length} nouveau${lot.length > 1 ? 'x' : ''} kana :`,
                    `Today, ${lot.length} new kana:`,
                  )}
            </p>
            <p className="apercu-lot" lang="ja">
              {lot.map((k) => (
                <span key={k.id}>{k.kana}</span>
              ))}
            </p>
          </>
        ) : (
          <p className="intro">
            {t(
              'Tes nouveaux kana du jour sont déjà faits',
              'Your new kana for today are already done',
            )}{' '}
            ✓
          </p>
        )}
        <button type="button" className="bouton bouton-large" onClick={props.onCommencer}>
          {aReviser.length > 0
            ? t('Commencer les révisions', 'Start the reviews')
            : t("C'est parti !", "Let's go!")}
        </button>
      </div>

      <div className="reglage">
        <span>{t('Nouveaux kana par jour', 'New kana per day')}</span>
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
        {t('Nouveau kana', 'New kana')} {index + 1} / {lot.length} ·{' '}
        {kana.alphabet === 'hiragana' ? 'hiragana' : 'katakana'}
      </p>
      <button
        type="button"
        className="kana-geant"
        lang="ja"
        onClick={() => parler(kana.kana)}
        aria-label={`${kana.kana}, ${t('écouter', 'listen')}`}
      >
        {kana.kana}
      </button>
      <p className="romaji-geant">{kana.romaji}</p>
      {kana.remarque && (
        <p className="remarque">💡 {t(kana.remarque, kana.remarqueEn ?? kana.remarque)}</p>
      )}

      <div className="rangee-boutons">
        <button
          type="button"
          className="bouton bouton-secondaire"
          onClick={() => parler(kana.kana)}
        >
          🔊 {t('Écouter', 'Listen')}
        </button>
        <button
          type="button"
          className="bouton bouton-secondaire"
          onClick={() => parler(kana.kana, { lent: true })}
        >
          🐢 {t('Lentement', 'Slowly')}
        </button>
      </div>
      <button type="button" className="bouton bouton-large" onClick={suivant}>
        {dernier ? t('Au quiz !', 'To the quiz!') : t('Suivant', 'Next')}
      </button>
    </div>
  )
}

// ---------- 3. Mini-quiz ----------
// Une question ratée revient à la fin : il faut tout réussir au moins une fois.
// À la fin : nombre d'erreurs, et la liste des kana ratés au moins une fois.
function PhaseQuiz({
  creer,
  onFini,
}: {
  creer: () => Question[]
  onFini: (erreurs: number, rates: Set<string>) => void
}) {
  const [file, setFile] = useState<Question[]>(creer)
  const [total] = useState(file.length)
  const [reussies, setReussies] = useState(0)
  const [rates, setRates] = useState<Set<string>>(() => new Set())
  const [erreurs, setErreurs] = useState(0)
  const [reponse, setReponse] = useState<string | null>(null)

  const question = file[0]
  const juste = reponse === question.bonneReponse

  const repondre = (choix: string) => {
    if (reponse !== null) return
    setReponse(choix)
    parler(question.kana.kana)
    if (choix === question.bonneReponse) {
      setReussies(reussies + 1)
    } else {
      setErreurs(erreurs + 1)
      setRates(new Set(rates).add(question.kana.id))
    }
  }

  const continuer = () => {
    const reste = file.slice(1)
    const nouvelleFile = juste ? reste : [...reste, reposer(question)]
    if (nouvelleFile.length === 0) {
      onFini(erreurs, rates)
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
        {question.sens === 'kana-romaji'
          ? t('Comment se lit ce kana ?', 'How do you read this kana?')
          : t('Quel kana fait ce son ?', 'Which kana makes this sound?')}
      </p>
      <p
        className={question.sens === 'kana-romaji' ? 'kana-geant' : 'romaji-enonce'}
        lang={question.sens === 'kana-romaji' ? 'ja' : undefined}
      >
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
            {juste ? t('Bravo ! ', 'Well done! ') : t('Pas tout à fait. ', 'Not quite. ')}
            <span lang="ja">{question.kana.kana}</span> {t('se lit', 'is read')}{' '}
            <strong>{question.kana.romaji}</strong>.
            {!juste &&
              t(' Cette question reviendra à la fin.', ' This question will come back at the end.')}
          </p>
          <button type="button" className="bouton bouton-large" onClick={continuer}>
            {t('Continuer', 'Continue')}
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
  bilan: Bilan | null
  lot: Kana[]
  msRestantes: number
  onBonus: () => void
}) {
  const { progression, erreurs, bilan, lot } = props
  const toutAppris = progression.appris.length >= NOMBRE_TOTAL_KANA
  const sansFaute = erreurs === 0 && (bilan === null || bilan.reussis === bilan.total)

  return (
    <>
      <div className="carte-centre">
        <p className="grand-emoji">{sansFaute ? '🌸' : '✅'}</p>
        <h2>
          {erreurs === null && bilan === null
            ? t('Kana du jour terminés !', 'Kana of the day done!')
            : t('Bravo, journée terminée !', 'Well done, day complete!')}
        </h2>
        {bilan !== null && (
          <p className="intro">
            🔁{' '}
            {t(
              `Révisions : ${bilan.reussis} / ${bilan.total} du premier coup`,
              `Reviews: ${bilan.reussis} / ${bilan.total} right first time`,
            )}
            {bilan.reussis < bilan.total &&
              t(' (les ratés reviendront demain)', ' (the missed ones will come back tomorrow)')}
          </p>
        )}
        {erreurs !== null && (
          <p className="intro">
            {erreurs === 0
              ? t(
                  '✏️ Nouveaux kana : sans aucune erreur, impressionnant !',
                  '✏️ New kana: not a single mistake, impressive!',
                )
              : t(
                  `✏️ Nouveaux kana : ${erreurs} erreur${erreurs > 1 ? 's' : ''} corrigée${erreurs > 1 ? 's' : ''}, c'est comme ça qu'on apprend.`,
                  `✏️ New kana: ${erreurs} mistake${erreurs > 1 ? 's' : ''} corrected, that’s how you learn.`,
                )}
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
          <span>{t('Prochains kana dans', 'Next kana in')}</span>
          <strong>{formatDuree(props.msRestantes)}</strong>
        </div>
      )}

      <div className="pile-boutons">
        {!toutAppris && (
          <button type="button" className="bouton bouton-large" onClick={props.onBonus}>
            {t("J'en veux plus !", 'I want more!')} (+{progression.parJour})
          </button>
        )}
        <a className="bouton bouton-large bouton-secondaire" href={lienVers('tableau')}>
          {t('Voir le tableau', 'See the chart')}
        </a>
      </div>
    </>
  )
}
