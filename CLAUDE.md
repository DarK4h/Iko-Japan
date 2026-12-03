# Projet : Ikō Japan (anciennement PVT Japan Helper)

## Contexte
- Je pars au Japon en PVT (Permis Vacances-Travail) dans 1 à 3 mois.
- Je suis **débutant total** en japonais : je ne lis pas encore les kana.
- Je débute aussi en programmation : explique simplement ce que tu fais, en français,
  et dis-moi toujours comment tester chaque changement.

## Objectif
**Ikō Japan** (行こう, « allons-y ! ») : une **PWA** (application web installable sur téléphone)
pour **toutes les personnes qui vont au Japon** : voyage, PVT, autres visas, ou qui y vivent déjà.
Chacun a une interface selon sa situation (choix fait le 3 décembre 2026, avant : seulement le PVT). Elle aide à apprendre
le japonais de survie, à préparer le départ et à s'installer sur place.
Elle doit marcher **hors ligne**. En ligne : https://dark4h.github.io/Iko-Japan/

## Vision (idées à affiner ensemble, découper en V1 / V2…)
- **Accueil multi-modules** : Apprendre, Avant le départ, À l'arrivée (démarches),
  Logement, Travail, Vie pratique, Urgences. DA (direction artistique) à redéfinir.
- **Compte à rebours personnel** en haut de l'accueil : « J-45 avant le départ »,
  puis « Jour 12 au Japon ». L'accueil s'adapte au moment (avant / arrivée / sur place).
- **Questionnaire à la création du compte** : as-tu commencé le japonais (oui / non, niveau) ?
  Date de départ ? Déjà parti ? Les réponses règlent le compte à rebours et le niveau
  des modules d'apprentissage.
- **Logement** (module à part, pas dans « Avant le départ ») : liens utiles (share houses, appartements, sites de référence),
  **sans estimation de prix** : les prix bougent trop, chacun regarde sur les sites.
- **Carte de résident (zairyū card)** : c'est pour l'arrivée, pas « Avant le départ ».
  Accessible par l'icône de carte à côté du titre de l'accueil.
- **Travail** : sites de référence + petits exemples des étapes pour trouver un travail.
- Les infos pratiques (visa, démarches, assurance, liens) viennent de **sources fiables**
  et affichent une **date de dernière vérification** : une info fausse peut gêner quelqu'un.

## Choix techniques
- React + Vite + TypeScript
- PWA avec `vite-plugin-pwa` (installable, fonctionne hors ligne)
- Progression stockée sur l'appareil (localStorage), ce qui permet le hors ligne.
  Après la mise en ligne : **comptes + synchro avec Firebase** (connexion Google ou lien
  par e-mail) pour retrouver sa progression sur tous ses appareils. La copie locale reste,
  la synchro se fait quand le réseau revient.
- Audio : synthèse vocale du navigateur (Web Speech API, voix `ja-JP`), gratuite
- Pensé **mobile d'abord** : gros boutons, lisible à une main, mode sombre
- Contenu (kana, vocabulaire, phrases) dans des fichiers de données séparés (JSON ou TS),
  faciles à compléter sans toucher au code
- Mise en ligne prévue sur GitHub Pages, Vercel ou Netlify

## Fonctionnalités de la V1 (dans cet ordre)
1. **Kana**, appris de façon ludique, un peu chaque jour :
   - **Kana du jour** : 3 nouveaux kana par jour (réglable : 2, 3 ou 5), découverts un par un
     (grand caractère, romaji, audio), puis mini-quiz dans les deux sens
     (caractère vers romaji, et romaji vers caractère).
   - Nouveaux kana débloqués chaque jour à minuit (heure du téléphone), avec compte à rebours.
     Les jours sautés ne s'accumulent pas. Bouton « J'en veux plus ! » pour en débloquer d'autres.
   - **Révisions** chaque jour des kana déjà appris : ceux qu'on rate reviennent plus souvent.
   - Ordre d'apprentissage : hiragana de base, katakana de base, kana avec ゛ et ゜, combinaisons (yōon).
   - **Onglet Tableau** de référence : tous les kana avec écoute, kana appris mis en valeur.
   - Étapes de réalisation : D données, E tableau, F kana du jour, G révisions,
     H PWA hors ligne, I mise en ligne, J comptes + synchro Firebase.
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
