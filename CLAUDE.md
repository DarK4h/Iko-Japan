# Projet : appli pour apprendre le japonais (préparation PVT)

## Contexte
- Je pars au Japon en PVT (Permis Vacances-Travail) dans 1 à 3 mois.
- Je suis **débutant total** en japonais : je ne lis pas encore les kana.
- Je débute aussi en programmation : explique simplement ce que tu fais, en français,
  et dis-moi toujours comment tester chaque changement.

## Objectif
Une **PWA** (application web installable sur téléphone) pour apprendre le japonais
de survie avant et pendant mon séjour. Elle doit marcher **hors ligne**.

## Choix techniques
- React + Vite + TypeScript
- PWA avec `vite-plugin-pwa` (installable, fonctionne hors ligne)
- Pas de serveur ni de compte utilisateur : la progression est stockée sur le téléphone
  (localStorage ou IndexedDB)
- Audio : synthèse vocale du navigateur (Web Speech API, voix `ja-JP`), gratuite
- Pensé **mobile d'abord** : gros boutons, lisible à une main, mode sombre
- Contenu (kana, vocabulaire, phrases) dans des fichiers de données séparés (JSON ou TS),
  faciles à compléter sans toucher au code
- Mise en ligne prévue sur GitHub Pages, Vercel ou Netlify

## Fonctionnalités de la V1 (dans cet ordre)
1. **Kana** : tableaux des hiragana et katakana, avec écoute de chaque caractère,
   puis quiz (caractère vers romaji, et romaji vers caractère).
2. **Flashcards en répétition espacée** (type Anki, algorithme SM-2 simplifié) :
   les cartes ratées reviennent plus souvent. Elles servent pour les kana ET le vocabulaire.
3. **Vocabulaire de survie par thème** : salutations et politesse, konbini et courses,
   restaurant, transports (train, métro, carte IC), mairie et démarches (inscription,
   jūminhyō, assurance), banque, recherche de logement, recherche de petit boulot,
   urgences et santé. Chaque mot : kana, kanji éventuel, romaji, traduction française, audio.
4. **Phrases utiles** par situation, avec audio et lecture lente.
5. **Tableau de progression** : kana maîtrisés, cartes à réviser aujourd'hui, série de jours.

## Plus tard (pas dans la V1)
- Kanji de base
- Mini-dialogues et jeux de rôle
- Reconnaissance vocale pour s'entraîner à prononcer
- Version native sur les stores

## Façon de travailler
- Avance par petites étapes : une fonctionnalité à la fois, testable sur mon téléphone.
- Propose un plan avant les gros changements et attends ma validation.
- Fais un commit Git à la fin de chaque étape qui marche.
- Vérifie le japonais (kana, romaji Hepburn, traductions) : une erreur dans le contenu
  me ferait apprendre quelque chose de faux.
