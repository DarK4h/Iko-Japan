// Vocabulaire (#/vocabulaire) ou Phrases (#/phrases) : la liste des thèmes / situations.

import EnTete from '../composants/EnTete'
import { SITUATIONS } from '../data/phrases'
import { THEMES } from '../data/vocabulaire'
import { lireVocab } from '../flashcards'
import { lienVers } from '../navigation'
import { t } from '../langue'

export default function EcranVocabulaire({ source }: { source: 'vocabulaire' | 'phrases' }) {
  const vocabulaire = source === 'vocabulaire'
  const liste = vocabulaire ? THEMES : SITUATIONS
  const dansRevisions = new Set(lireVocab().themes)

  return (
    <>
      <EnTete
        titre={vocabulaire ? t('Vocabulaire', 'Vocabulary') : t('Phrases utiles', 'Useful phrases')}
        retour="apprendre"
      />
      <main className="contenu">
        <p className="intro">
          {vocabulaire
            ? t(
                'Les mots de survie, rangés par situation. Ajoute un thème à tes flashcards pour le réviser chaque jour.',
                'Survival words, sorted by situation. Add a topic to your flashcards to review it every day.',
              )
            : t(
                'Des phrases toutes faites pour les situations du quotidien, à écouter ou à montrer.',
                'Ready-made phrases for everyday situations, to listen to or show.',
              )}
        </p>
        <nav className="liste-cartes">
          {liste.map((th) => (
            <a
              key={th.id}
              className="carte"
              href={lienVers(vocabulaire ? 'theme' : 'situation', th.id)}
            >
              <span className="carte-icone" aria-hidden="true">
                {th.icone}
              </span>
              <span className="carte-texte">
                <span className="carte-titre">{t(th.titre, th.titreEn ?? th.titre)}</span>
                <span className="carte-description">
                  {t(th.description, th.descriptionEn ?? th.description)} · {th.mots.length}{' '}
                  {vocabulaire ? t('mots', 'words') : t('phrases', 'phrases')}
                  {vocabulaire && dansRevisions.has(th.id)
                    ? ` · 🃏 ${t('en révision', 'in review')}`
                    : ''}
                </span>
              </span>
              <span className="carte-fleche" aria-hidden="true">
                ›
              </span>
            </a>
          ))}
        </nav>
      </main>
    </>
  )
}
