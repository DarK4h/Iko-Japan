// Vocabulaire (#/vocabulaire) ou Phrases (#/phrases) : la liste des thèmes / situations.

import EnTete from '../composants/EnTete'
import { SITUATIONS } from '../data/phrases'
import { THEMES } from '../data/vocabulaire'
import { lireVocab } from '../flashcards'
import { lienVers } from '../navigation'

export default function EcranVocabulaire({ source }: { source: 'vocabulaire' | 'phrases' }) {
  const vocabulaire = source === 'vocabulaire'
  const liste = vocabulaire ? THEMES : SITUATIONS
  const dansRevisions = new Set(lireVocab().themes)

  return (
    <>
      <EnTete titre={vocabulaire ? 'Vocabulaire' : 'Phrases utiles'} retour="apprendre" />
      <main className="contenu">
        <p className="intro">
          {vocabulaire
            ? 'Les mots de survie, rangés par situation. Ajoute un thème à tes flashcards pour le réviser chaque jour.'
            : 'Des phrases toutes faites pour les situations du quotidien, à écouter ou à montrer.'}
        </p>
        <nav className="liste-cartes">
          {liste.map((t) => (
            <a key={t.id} className="carte" href={lienVers(vocabulaire ? 'theme' : 'situation', t.id)}>
              <span className="carte-icone" aria-hidden="true">
                {t.icone}
              </span>
              <span className="carte-texte">
                <span className="carte-titre">{t.titre}</span>
                <span className="carte-description">
                  {t.description} · {t.mots.length} {vocabulaire ? 'mots' : 'phrases'}
                  {vocabulaire && dansRevisions.has(t.id) ? ' · 🃏 en révision' : ''}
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
