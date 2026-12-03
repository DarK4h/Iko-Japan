// Module « Apprendre » : tout ce qui sert à apprendre le japonais.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import { lireVocab, motsAReviser } from '../flashcards'
import { t } from '../langue'

export default function EcranApprendre() {
  const motsDus = motsAReviser(lireVocab(), Infinity).length
  return (
    <>
      <EnTete titre={t('Apprendre', 'Learn')} retour="accueil" module="apprendre" />
      <main className="contenu" style={couleursModule('apprendre')}>
        <p className="intro">
          {t(
            'Le japonais de survie, un peu chaque jour.',
            'Survival Japanese, a little every day.',
          )}
        </p>
        <nav className="liste-cartes">
          <CarteMenu
            icone="あ"
            titre="Kana"
            description={t(
              'Hiragana et katakana : kana du jour, révisions, tableau',
              'Hiragana and katakana: daily kana, reviews, chart',
            )}
            vers="kana"
          />
          <CarteMenu
            icone="📚"
            titre={t('Vocabulaire', 'Vocabulary')}
            description={t(
              'Les mots de survie par thème, avec le son',
              'Survival words by topic, with audio',
            )}
            vers="vocabulaire"
          />
          <CarteMenu
            icone="🃏"
            titre="Flashcards"
            description={
              motsDus > 0
                ? t(
                    `${motsDus} mot${motsDus > 1 ? 's' : ''} à réviser aujourd'hui`,
                    `${motsDus} word${motsDus > 1 ? 's' : ''} to review today`,
                  )
                : t(
                    'Révise le vocabulaire, un peu chaque jour',
                    'Review vocabulary, a little every day',
                  )
            }
            vers="flashcards"
          />
          <CarteMenu
            icone="💬"
            titre={t('Phrases', 'Phrases')}
            description={t(
              'Phrases utiles par situation, à écouter ou montrer',
              'Useful phrases by situation, to listen to or show',
            )}
            vers="phrases"
          />
          <CarteMenu
            icone="📈"
            titre={t('Progression', 'Progress')}
            description={t(
              'Ta série de jours et tes révisions du jour',
              'Your day streak and today’s reviews',
            )}
            vers="progression"
          />
        </nav>
      </main>
    </>
  )
}
