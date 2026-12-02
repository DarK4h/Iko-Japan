// Progression : la série de jours, les kana et le vocabulaire, ce qu'il reste à réviser aujourd'hui.

import { calculerSerie } from '../activite'
import EnTete from '../composants/EnTete'
import { THEMES } from '../data/vocabulaire'
import { SEUIL_MAITRISE, lireVocab, motsAReviser, motsMaitrises } from '../flashcards'
import { lienVers } from '../navigation'
import { NOMBRE_TOTAL_KANA, kanaAReviser, lireProgression } from '../progression'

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
  const kanaMaitrises = kana.appris.filter((id) => (kana.cartes[id]?.repetitions ?? 0) >= SEUIL_MAITRISE).length
  const kanaDus = kanaAReviser(kana).length
  const vocab = lireVocab()
  const motsDansRevisions = Object.keys(vocab.cartes).length
  const motsDus = motsAReviser(vocab, Infinity).length
  const totalMots = THEMES.reduce((n, t) => n + t.mots.length, 0)

  return (
    <>
      <EnTete titre="Progression" retour="apprendre" />
      <main className="contenu">
        <section className="serie">
          <span className="serie-flamme" aria-hidden="true">
            🔥
          </span>
          <div>
            <p className="serie-nombre">
              {serie.actuelle} jour{serie.actuelle > 1 ? 's' : ''} d'affilée
            </p>
            <p className="serie-texte">
              {serie.aujourdhuiFait
                ? 'Bravo, ta journée est validée !'
                : serie.actuelle > 0
                  ? "Révise aujourd'hui pour continuer ta série."
                  : 'Apprends ou révise quelque chose pour lancer ta série.'}
              {serie.record > serie.actuelle && ` Record : ${serie.record} jours.`}
            </p>
          </div>
        </section>

        <h2 className="section-titre">Aujourd'hui</h2>
        <div className="chiffres">
          <Chiffre valeur={kanaDus} libelle="kana à réviser" />
          <Chiffre valeur={motsDus} libelle={motsDus > 1 ? 'mots à réviser' : 'mot à réviser'} />
        </div>
        <div className="boutons-progression">
          {kanaDus > 0 && (
            <a className="bouton bouton-large" href={lienVers('jour')}>
              Réviser les kana
            </a>
          )}
          {motsDus > 0 && (
            <a className="bouton bouton-large" href={lienVers('flashcards')}>
              Réviser le vocabulaire
            </a>
          )}
        </div>

        <h2 className="section-titre">Kana</h2>
        <div className="chiffres">
          <Chiffre valeur={`${kana.appris.length} / ${NOMBRE_TOTAL_KANA}`} libelle="kana appris" />
          <Chiffre valeur={kanaMaitrises} libelle="kana maîtrisés" />
        </div>

        <h2 className="section-titre">Vocabulaire</h2>
        <div className="chiffres">
          <Chiffre valeur={`${motsDansRevisions} / ${totalMots}`} libelle="mots en flashcards" />
          <Chiffre valeur={motsMaitrises(vocab)} libelle="mots maîtrisés" />
        </div>

        <p className="astuce">
          « Maîtrisé » = réussi {SEUIL_MAITRISE} fois d'affilée en révision. Les révisions
          s'espacent ensuite toutes seules.
        </p>
      </main>
    </>
  )
}
