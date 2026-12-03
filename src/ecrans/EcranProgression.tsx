// Progression : la série de jours, les kana et le vocabulaire, ce qu'il reste à réviser aujourd'hui.

import { calculerSerie } from '../activite'
import EnTete from '../composants/EnTete'
import { THEMES } from '../data/vocabulaire'
import { SEUIL_MAITRISE, lireVocab, motsAReviser, motsMaitrises } from '../flashcards'
import { lienVers } from '../navigation'
import { NOMBRE_TOTAL_KANA, kanaAReviser, lireProgression } from '../progression'
import { t } from '../langue'

function Chiffre({ valeur, libelle }: { valeur: string | number; libelle: string }) {
  return (
    <div className="chiffre">
      <span className="chiffre-valeur">{valeur}</span>
      <span className="chiffre-libelle">{libelle}</span>
    </div>
  )
}

export default function EcranProgression() {
  const serie = calculerSerie()
  const kana = lireProgression()
  const kanaMaitrises = kana.appris.filter(
    (id) => (kana.cartes[id]?.repetitions ?? 0) >= SEUIL_MAITRISE,
  ).length
  const kanaDus = kanaAReviser(kana).length
  const vocab = lireVocab()
  const motsDansRevisions = Object.keys(vocab.cartes).length
  const motsDus = motsAReviser(vocab, Infinity).length
  const totalMots = THEMES.reduce((n, t) => n + t.mots.length, 0)

  return (
    <>
      <EnTete titre={t('Progression', 'Progress')} retour="apprendre" />
      <main className="contenu">
        <section className="serie">
          <span className="serie-flamme" aria-hidden="true">
            🔥
          </span>
          <div>
            <p className="serie-nombre">
              {t(
                `${serie.actuelle} jour${serie.actuelle > 1 ? 's' : ''} d'affilée`,
                `${serie.actuelle}-day streak`,
              )}
            </p>
            <p className="serie-texte">
              {serie.aujourdhuiFait
                ? t('Bravo, ta journée est validée !', 'Well done, today counts!')
                : serie.actuelle > 0
                  ? t(
                      "Révise aujourd'hui pour continuer ta série.",
                      'Review today to keep your streak.',
                    )
                  : t(
                      'Apprends ou révise quelque chose pour lancer ta série.',
                      'Learn or review something to start your streak.',
                    )}
              {serie.record > serie.actuelle &&
                t(` Record : ${serie.record} jours.`, ` Record: ${serie.record} days.`)}
            </p>
          </div>
        </section>

        <h2 className="section-titre">{t("Aujourd'hui", 'Today')}</h2>
        <div className="chiffres">
          <Chiffre valeur={kanaDus} libelle={t('kana à réviser', 'kana to review')} />
          <Chiffre
            valeur={motsDus}
            libelle={
              motsDus > 1
                ? t('mots à réviser', 'words to review')
                : t('mot à réviser', 'word to review')
            }
          />
        </div>
        <div className="boutons-progression">
          {kanaDus > 0 && (
            <a className="bouton bouton-large" href={lienVers('jour')}>
              {t('Réviser les kana', 'Review kana')}
            </a>
          )}
          {motsDus > 0 && (
            <a className="bouton bouton-large" href={lienVers('flashcards')}>
              {t('Réviser le vocabulaire', 'Review vocabulary')}
            </a>
          )}
        </div>

        <h2 className="section-titre">Kana</h2>
        <div className="chiffres">
          <Chiffre
            valeur={`${kana.appris.length} / ${NOMBRE_TOTAL_KANA}`}
            libelle={t('kana appris', 'kana learned')}
          />
          <Chiffre valeur={kanaMaitrises} libelle={t('kana maîtrisés', 'kana mastered')} />
        </div>

        <h2 className="section-titre">{t('Vocabulaire', 'Vocabulary')}</h2>
        <div className="chiffres">
          <Chiffre
            valeur={`${motsDansRevisions} / ${totalMots}`}
            libelle={t('mots en flashcards', 'words in flashcards')}
          />
          <Chiffre valeur={motsMaitrises(vocab)} libelle={t('mots maîtrisés', 'words mastered')} />
        </div>

        <p className="astuce">
          {t(
            `« Maîtrisé » = réussi ${SEUIL_MAITRISE} fois d'affilée en révision. Les révisions s'espacent ensuite toutes seules.`,
            `“Mastered” = right ${SEUIL_MAITRISE} times in a row in review. Reviews then space out on their own.`,
          )}
        </p>
      </main>
    </>
  )
}
