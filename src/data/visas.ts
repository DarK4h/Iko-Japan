// Les visas autres que le PVT : le parcours commun avec le COE, le visa de travail (business),
// le visa de conjoint (mariage) et le visa étudiant (échange scolaire).
// Pas de montants ni de salaires : ils changent, chacun regarde sur les sites officiels.
//
// Sources (vérifiées le 4 décembre 2026) :
//  - Ambassade du Japon en France (https://www.fr.emb-japan.go.jp/itpr_fr/visas-demarches.html) :
//    exemption de visa (motifs permis et conditions, page du 19 mai 2025), travail et longs séjours
//    (parcours du COE, 3 mois pour l'utiliser), demande de visa avec un COE (rendez-vous, pièces,
//    environ 5 jours ouvrés, COE numérique imprimé accepté)
//  - Agence des services de l'immigration (ISA, moj.go.jp/isa) : statuts « Conjoint de Japonais »
//    (pièces du COE), « Technique, sciences humaines, international » (nouvelle règle de langue du
//    15 avril 2026), « Gérant d'entreprise » (règles du 16 octobre 2025), « Personne à charge »,
//    autorisation de travailler en plus (gratuite, 28 h par semaine, 2 semaines à 2 mois)
//  - Study in Japan (site du gouvernement japonais, en français) : visa étudiant, petit boulot,
//    carte de résident, assurance santé
//  - Service-public.fr : mariage d'un Français à l'étranger, voyage d'un mineur

import type { LienUtile } from './avantDepart'
import type { Regle } from './travail'
import type { Mot } from './vocabulaire'

export const VISAS_VERIFIE_LE = '4 décembre 2026'

// Une étape ou un cas (titre + explication)
export type EtapeVisa = { titre: string; texte: string }

// Un statut de résidence (le « visa » une fois au Japon) : nom en français, en japonais, lecture
export type Statut = { nom: string; jp: string; lecture: string; texte: string }

// ---------- Le parcours commun des longs séjours : le COE ----------

export const ETAPES_COE: EtapeVisa[] = [
  {
    titre: 'Trouve ton « organisme d’accueil » au Japon',
    texte:
      'Ton futur employeur, ton école ou ton université, ou ton conjoint (ta conjointe) qui vit au Japon. C’est lui qui fait la demande pour toi. L’ambassade ne peut pas t’aider à le trouver.',
  },
  {
    titre: 'Envoie-lui tes papiers',
    texte: 'Il te donne la liste. Les papiers en français doivent être traduits en japonais.',
  },
  {
    titre: 'Il demande ton COE au Japon',
    texte:
      'Le « certificat d’éligibilité » (在留資格認定証明書, zairyū shikaku nintei shōmeisho), demandé au bureau de l’immigration. L’ambassade ne peut ni suivre ni accélérer ce dossier.',
  },
  {
    titre: 'Tu reçois le COE',
    texte:
      'Sur papier par la poste, ou par e-mail (COE numérique) : dans ce cas, imprime-le en A4.',
  },
  {
    titre: 'Demande ton visa en France',
    texte:
      'À l’ambassade du Japon à Paris, sur rendez-vous demandé par e-mail, ou dans un consulat du Japon (Lyon, Marseille, Strasbourg), qui a ses propres règles. Tu dois venir en personne. Le visa est prêt en 5 jours ouvrés environ.',
  },
  {
    titre: 'Pars dans les 3 mois',
    texte:
      'Tu as 3 mois après la date du COE pour obtenir le visa ET entrer au Japon. Après, le COE n’est plus valable, et le visa non plus.',
  },
  {
    titre: 'À l’arrivée',
    texte:
      'Dans les grands aéroports (Narita, Haneda, Kansai…), on te remet ta carte de résident. Déclare ensuite ton adresse à la mairie dans les 14 jours après avoir trouvé ton logement.',
  },
]

// Pièces à apporter à l'ambassade du Japon à Paris (les consulats peuvent demander autre chose)
export const PAPIERS_VISA: string[] = [
  'Le formulaire de demande de visa (en anglais), rempli en lettres d’imprimerie.',
  'Une photo d’identité de moins de 6 mois (45 × 35 mm), collée sur le formulaire.',
  'Ton passeport valide, avec au moins 2 pages vierges, et une photocopie de la page avec ta photo.',
  'Ton COE : l’original, ou son impression en A4 (recto et verso pour un COE papier).',
  'Les frais éventuels se paient en espèces, au retrait du visa.',
]

// Mots du visa (vérifiés par « npm run verifier-vocabulaire »)
export const MOTS_VISA: Mot[] = [
  {
    id: 'visa-biza',
    kana: 'ビザ',
    romaji: 'biza',
    fr: 'Visa',
    en: 'Visa',
    note: 'Le mot officiel est 査証 (sashō).',
    noteEn: 'The official word is 査証 (sashō).',
  },
  {
    id: 'visa-pasupoto',
    kana: 'パスポート',
    romaji: 'pasupōto',
    fr: 'Passeport',
    en: 'Passport',
  },
  {
    id: 'visa-zairyu-kado',
    kana: 'ざいりゅうカード',
    kanji: '在留カード',
    romaji: 'zairyū kādo',
    fr: 'Carte de résident',
    en: 'Residence card',
  },
  {
    id: 'visa-zairyu-shikaku',
    kana: 'ざいりゅうしかく',
    kanji: '在留資格',
    romaji: 'zairyū shikaku',
    fr: 'Statut de résidence (ton « visa » au Japon)',
    en: 'Status of residence (your “visa” in Japan)',
  },
  {
    id: 'visa-zairyu-kikan',
    kana: 'ざいりゅうきかん',
    kanji: '在留期間',
    romaji: 'zairyū kikan',
    fr: 'Durée de séjour autorisée',
    en: 'Authorised period of stay',
  },
  {
    id: 'visa-nyukan',
    kana: 'にゅうかん',
    kanji: '入管',
    romaji: 'nyūkan',
    fr: 'L’immigration (le bureau)',
    en: 'Immigration (the office)',
    note: 'C’est ainsi qu’on appelle le bureau de l’immigration.',
    noteEn: 'What people call the immigration office.',
  },
  {
    id: 'visa-koshin',
    kana: 'こうしん',
    kanji: '更新',
    romaji: 'kōshin',
    fr: 'Renouvellement',
    en: 'Renewal',
    note: 'Prolonger ton séjour : 在留期間更新 (zairyū kikan kōshin).',
    noteEn: 'Extending your stay: 在留期間更新 (zairyū kikan kōshin).',
  },
  {
    id: 'visa-coe',
    kana: 'ざいりゅうしかくにんていしょうめいしょ',
    kanji: '在留資格認定証明書',
    romaji: 'zairyū shikaku nintei shōmeisho',
    fr: 'Certificat d’éligibilité (COE)',
    en: 'Certificate of Eligibility (COE)',
  },
  {
    id: 'visa-shikakugai',
    kana: 'しかくがいかつどうきょか',
    kanji: '資格外活動許可',
    romaji: 'shikakugai katsudō kyoka',
    fr: 'Autorisation de travailler en plus (petit boulot)',
    en: 'Permission to work outside your status (part-time job)',
  },
]

// Déjà au Japon avec un visa de long séjour (immigration japonaise : renouvellement,
// changement de statut, réentrée spéciale)
export const AU_JAPON_VISA: string[] = [
  'Ton statut et sa date de fin sont écrits sur ta carte de résident. Garde-la toujours sur toi.',
  'Pour rester plus longtemps : demande le renouvellement (在留期間更新, zairyū kikan kōshin) à l’immigration, à partir de 3 mois avant la date de fin.',
  'Nouveau travail, mariage, études ? Il faut parfois changer de statut (在留資格変更, zairyū shikaku henkō) : demande-le aussi à l’immigration.',
  'Tu sors du Japon moins d’un an (et avant la fin de ton séjour) ? Au contrôle de l’aéroport, choisis la « réentrée spéciale » (みなし再入国, minashi sainyūkoku) : ton statut reste valable.',
]

// ---------- Travail et business ----------

// Déplacement professionnel de moins de 90 jours : permis sans visa (ambassade du Japon)
export const AFFAIRES_SANS_VISA: string[] = [
  'Réunions de travail, colloques, conférences et salons.',
  'Visites de clients, négociations, études de marché, audits et visites d’inspection.',
  'Maintenance (SAV) et installation de machines.',
  'Entretiens d’embauche.',
]

// Ce qui demande un visa de travail, même pour quelques jours
export const ATTENTION_TRAVAIL: string[] = [
  'Concerts, tournages, mannequinat, reportages, courses sportives professionnelles : visa de travail (« Entertainer »), même pour quelques jours et même sans salaire sur place.',
  'Bénévolat, wwoofing et séjour au pair : visa de travail, quelle que soit la durée.',
  'Un stage pour ton diplôme, même non payé, peut aussi demander un visa.',
]

export const STATUTS_TRAVAIL: Statut[] = [
  {
    nom: 'Technique, sciences humaines, international',
    jp: '技術・人文知識・国際業務',
    lecture: 'gijutsu, jinbun chishiki, kokusai gyōmu',
    texte:
      'Le plus courant pour un emploi qualifié : ingénieur, interprète, designer, professeur de langue en entreprise, marketing… Durée : 3 mois, 1 an, 3 ans ou 5 ans, renouvelable.',
  },
  {
    nom: 'Mutation dans ton entreprise',
    jp: '企業内転勤',
    lecture: 'kigyōnai tenkin',
    texte: 'Ton entreprise t’envoie travailler dans son bureau ou sa filiale au Japon.',
  },
  {
    nom: 'Gérant d’entreprise',
    jp: '経営・管理',
    lecture: 'keiei, kanri',
    texte:
      'Pour créer ou diriger une entreprise au Japon. Les conditions ont été fortement durcies le 16 octobre 2025 (par exemple, un plan d’affaires vérifié par un expert) : lis la page officielle avant de te lancer.',
  },
  {
    nom: 'Professionnel hautement qualifié',
    jp: '高度専門職',
    lecture: 'kōdo senmonshoku',
    texte:
      'Pour les profils très qualifiés : un système de points (diplômes, expérience, revenus…) donne accès à des avantages.',
  },
]

export const BON_A_SAVOIR_VISA_TRAVAIL: string[] = [
  'Ton statut permet seulement le type de travail prévu (par exemple un emploi qualifié de bureau). Pour un autre type de travail, il faut parfois changer de statut : renseigne-toi avant.',
  'Un petit boulot en plus ? Il faut d’abord l’autorisation 資格外活動許可 (shikakugai katsudō kyoka), gratuite, à demander à l’immigration.',
  'Depuis le 15 avril 2026, dans certaines petites entreprises, un poste où tu parles surtout une langue avec des clients (accueil, traduction…) demande une preuve de niveau B2 dans cette langue (pour le japonais : le JLPT N2, par exemple).',
  'Changement d’employeur : déclare-le à l’immigration dans les 14 jours.',
  'Pour rester plus longtemps, demande le renouvellement (在留期間更新, zairyū kikan kōshin) à l’immigration, à partir de 3 mois avant la date de fin écrite sur ta carte de résident.',
]

// ---------- Mariage : conjoint de Japonais ----------

// Ce que permet le statut « Conjoint de Japonais » (日本人の配偶者等, Nihonjin no haigūsha tō)
export const CONJOINT_PERMET: string[] = [
  'Travailler librement : n’importe quel travail, sans limite d’heures.',
  'Durée : 6 mois, 1 an, 3 ans ou 5 ans, renouvelable.',
  'Le même statut sert aussi aux enfants d’un parent japonais.',
]

export const MARIAGE_CAS: EtapeVisa[] = [
  {
    titre: 'Mariage en France',
    texte:
      'Ton conjoint (ta conjointe) doit aussi le déclarer au Japon (à l’ambassade ou à un consulat du Japon, ou à sa mairie au Japon), pour qu’il soit écrit dans son koseki (戸籍, le registre de famille japonais).',
  },
  {
    titre: 'Mariage au Japon',
    texte:
      'Avant, demande ton certificat de capacité à mariage à l’ambassade de France. Après, fais transcrire le mariage par l’ambassade de France : l’immigration japonaise demande un acte de mariage de ton pays.',
  },
]

// Pièces du COE « Conjoint de Japonais » (liste de l'immigration japonaise)
export const PAPIERS_CONJOINT: string[] = [
  'Le formulaire de demande de COE et une photo de toi.',
  'Le koseki (戸籍謄本, koseki tōhon) de ton conjoint (ta conjointe), où votre mariage est écrit.',
  'Ton acte de mariage français.',
  'La preuve que vous pouvez vivre au Japon : les certificats d’impôt local (住民税, jūminzei) de la personne qui paie votre vie là-bas, ou sinon des relevés bancaires ou une promesse d’embauche au Japon.',
  'La lettre de garantie (身元保証書, mimoto hoshōsho), signée par ton conjoint (ta conjointe), qui vit au Japon.',
  'Son certificat de résidence (住民票, jūminhyō), avec tout le foyer.',
  'Le questionnaire sur votre couple (質問書, shitsumonsho), qui existe en anglais.',
  '2 ou 3 photos de vous deux (sans filtre), et si possible des preuves de vos échanges (messages, appels).',
]

export const BON_A_SAVOIR_CONJOINT: string[] = [
  'Les papiers japonais doivent dater de moins de 3 mois, et les papiers en français être traduits en japonais.',
  'Tu peux venir au Japon sans visa (moins de 90 jours) pour faire les démarches du mariage.',
  'Vous vivez tous les deux hors du Japon ? Renseigne-toi auprès de l’ambassade du Japon : la démarche peut être différente.',
  'Divorce ou décès de ton conjoint (ta conjointe) : déclare-le à l’immigration dans les 14 jours.',
]

// Les autres statuts de famille
export const STATUTS_FAMILLE: Statut[] = [
  {
    nom: 'Conjoint d’un étranger qui vit au Japon',
    jp: '家族滞在',
    lecture: 'kazoku taizai',
    texte:
      'Ton conjoint (ta conjointe) n’est pas japonais(e) mais vit au Japon avec un visa de travail ou d’études : c’est le statut « Personne à charge ». Travail seulement avec l’autorisation, 28 h par semaine au maximum.',
  },
  {
    nom: 'Conjoint d’un résident permanent',
    jp: '永住者の配偶者等',
    lecture: 'eijūsha no haigūsha tō',
    texte:
      'Ton conjoint (ta conjointe) est résident permanent au Japon. Comme pour un conjoint de Japonais, tu peux travailler librement.',
  },
]

// ---------- Études et échange scolaire ----------

// Moins de 90 jours : permis sans visa (ambassade du Japon)
export const ETUDES_SANS_VISA: string[] = [
  'Cours de langue.',
  'Voyage scolaire ou voyage d’études.',
  'Examen d’entrée dans une université.',
]

export const TYPES_ECHANGE: EtapeVisa[] = [
  {
    titre: 'Échange universitaire',
    texte:
      'Si ton université a un accord avec une université japonaise, son service des relations internationales t’accompagne, et l’université japonaise demande ton COE.',
  },
  {
    titre: 'Échange de lycéens',
    texte:
      'Il passe en général par un organisme d’échange ou un partenariat entre lycées, qui fait les démarches avec l’école japonaise. Mineur(e) qui part sans ses parents : regarde les papiers demandés pour quitter la France (lien plus bas).',
  },
  {
    titre: 'École de langue japonaise',
    texte:
      'L’école demande ton COE pour toi. Vérifie avec elle les papiers et les délais avant de t’inscrire.',
  },
  {
    titre: 'Bourses',
    texte:
      'Le gouvernement japonais propose la bourse MEXT, présentée par l’ambassade du Japon (lien plus bas).',
  },
]

export const PAPIERS_ETUDES: string[] = [
  'Pour le COE, l’école demande souvent des preuves de ressources : le relevé bancaire de la personne qui paie tes études, ses revenus, et d’où vient l’argent.',
  'Pour le visa : le formulaire, une photo, ton passeport et le COE, comme pour tous les longs séjours.',
]

// Le petit boulot des étudiants (affiché aussi dans le module Travail)
export const REGLES_ETUDIANT: Regle[] = [
  {
    type: 'ok',
    titre: 'Jusqu’à 28 h par semaine, avec l’autorisation',
    texte:
      'Il faut d’abord l’autorisation 資格外活動許可 (shikakugai katsudō kyoka), gratuite. Pendant les longues vacances de ton école : jusqu’à 8 h par jour.',
  },
  {
    type: 'ok',
    titre: 'Demande-la dès l’aéroport',
    texte:
      'Si tu restes plus de 3 mois, tu peux la demander à l’aéroport en arrivant. Sinon, au bureau de l’immigration : compte 2 semaines à 2 mois.',
  },
  {
    type: 'interdit',
    titre: 'Interdit : bars, cabarets, salles de jeux',
    texte:
      'Les lieux de divertissement pour adultes et de jeux d’argent (comme les pachinko) restent interdits. Travailler sans autorisation, c’est une amende ou l’expulsion.',
  },
]

export const ETUDES_SUR_PLACE: string[] = [
  'Dans les grands aéroports, on te donne ta carte de résident (在留カード, zairyū kādo) dès l’arrivée. Ailleurs, elle t’est envoyée par la poste à l’adresse que tu déclares.',
  'Déclare ton adresse à la mairie dans les 14 jours après avoir trouvé ton logement.',
  'Si tu restes plus de 3 mois, l’assurance santé nationale (国民健康保険, kokumin kenkō hoken) est obligatoire : inscris-toi à la mairie. Elle paie 70 % de tes soins.',
  'Garde toujours ta carte de résident sur toi.',
]

// Module Travail, pour les autres visas (et « J'y vis déjà ») : les règles selon le statut
export const REGLES_AUTRES_VISAS: Regle[] = [
  {
    type: 'ok',
    titre: 'Conjoint de Japonais, résident permanent : travail libre',
    texte: 'N’importe quel travail, sans limite d’heures.',
  },
  {
    type: 'ok',
    titre: 'Visa de travail : le travail prévu par ton statut',
    texte:
      'Pour un petit boulot en plus, il faut l’autorisation 資格外活動許可 (shikakugai katsudō kyoka).',
  },
  {
    type: 'ok',
    titre: 'Étudiant, personne à charge : 28 h par semaine',
    texte:
      'Seulement avec l’autorisation 資格外活動許可. Étudiant : jusqu’à 8 h par jour pendant les longues vacances.',
  },
  {
    type: 'interdit',
    titre: 'Avec l’autorisation : pas de bars ni de salles de jeux',
    texte:
      'Pour un petit boulot autorisé en plus de ton statut, les lieux de divertissement pour adultes et de jeux d’argent sont interdits.',
  },
]

// ---------- Liens officiels ----------

const AMBASSADE_VISAS = 'https://www.fr.emb-japan.go.jp/itpr_fr/visas-demarches.html'
const AMBASSADE_LONGS_SEJOURS = 'https://www.fr.emb-japan.go.jp/itpr_fr/rodo-choki.html'
const AMBASSADE_COE = 'https://www.fr.emb-japan.go.jp/itpr_fr/coe.html'
const AMBASSADE_SANS_VISA = 'https://www.fr.emb-japan.go.jp/itpr_fr/samenjoken.html'

export const LIENS_MON_VISA: LienUtile[] = [
  {
    nom: 'Ambassade du Japon en France : les visas',
    url: AMBASSADE_VISAS,
    description: 'Tous les visas, et comment déposer ta demande en France.',
  },
  {
    nom: 'Ambassade : travail et longs séjours',
    url: AMBASSADE_LONGS_SEJOURS,
    description: 'Le parcours du COE, et les séjours pour lesquels il est obligatoire.',
  },
  {
    nom: 'Ambassade : demander le visa avec un COE',
    url: AMBASSADE_COE,
    description: 'Rendez-vous, pièces à apporter, délais et retrait du visa (à Paris).',
  },
  {
    nom: 'Immigration japonaise : les statuts (en japonais)',
    url: 'https://www.moj.go.jp/isa/applications/status/index.html',
    description: 'La liste officielle des statuts de résidence, avec les papiers de chacun.',
  },
]

export const LIENS_VISA_TRAVAIL: LienUtile[] = [
  {
    nom: 'Ambassade : séjours sans visa',
    url: AMBASSADE_SANS_VISA,
    description: 'Les motifs permis sans visa, dont les déplacements professionnels.',
  },
  {
    nom: 'Ambassade : travail et longs séjours',
    url: AMBASSADE_LONGS_SEJOURS,
    description: 'Les activités qui demandent un visa de travail, même pour moins de 90 jours.',
  },
  {
    nom: 'Study in Japan : travailler au Japon',
    url: 'https://www.studyinjapan.go.jp/fr/work-in-japan/immigration-procedures/',
    description: 'Site du gouvernement japonais, en français : les démarches du visa de travail.',
  },
  {
    nom: 'Immigration : « Technique, sciences humaines, international » (en japonais)',
    url: 'https://www.moj.go.jp/isa/applications/status/gijinkoku.html',
    description: 'Le statut le plus courant pour travailler : conditions et papiers.',
  },
  {
    nom: 'Immigration : « Gérant d’entreprise » (en japonais)',
    url: 'https://www.moj.go.jp/isa/applications/status/businessmanager.html',
    description: 'Les règles en vigueur depuis le 16 octobre 2025, et les papiers.',
  },
]

export const LIENS_VISA_CONJOINT: LienUtile[] = [
  {
    nom: 'Immigration : « Conjoint de Japonais » (en japonais)',
    url: 'https://www.moj.go.jp/isa/applications/status/spouseorchildofjapanese01.html',
    description: 'La liste officielle des papiers, avec le questionnaire en anglais.',
  },
  {
    nom: 'Service-public.fr : mariage d’un Français à l’étranger',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F21614',
    description: 'Certificat de capacité à mariage et transcription du mariage.',
  },
  {
    nom: 'Ambassade : travail et longs séjours',
    url: AMBASSADE_LONGS_SEJOURS,
    description: 'Le parcours du COE, aussi pour rejoindre son conjoint.',
  },
  {
    nom: 'Immigration : « Personne à charge » (en japonais)',
    url: 'https://www.moj.go.jp/isa/applications/status/dependent.html',
    description: 'Pour le conjoint d’un étranger qui travaille ou étudie au Japon.',
  },
]

export const LIENS_ETUDES: LienUtile[] = [
  {
    nom: 'Study in Japan : les démarches',
    url: 'https://www.studyinjapan.go.jp/fr/planning/immigration-procedures/',
    description: 'Site du gouvernement japonais, en français : COE, visa et arrivée.',
  },
  {
    nom: 'Study in Japan : le petit boulot',
    url: 'https://www.studyinjapan.go.jp/fr/work-in-japan/part-time-jobs/',
    description: 'L’autorisation de travailler et ses règles, en français.',
  },
  {
    nom: 'Ambassade : bourses du gouvernement japonais (MEXT)',
    url: 'https://www.fr.emb-japan.go.jp/itpr_fr/mext.html',
    description: 'Les bourses MEXT et leur visa.',
  },
  {
    nom: 'Ambassade : séjours sans visa',
    url: AMBASSADE_SANS_VISA,
    description: 'Cours de langue et voyages scolaires de moins de 90 jours.',
  },
  {
    nom: 'Immigration : travailler quand on est étudiant (en japonais)',
    url: 'https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html',
    description: 'Les règles officielles de l’autorisation de travailler (28 h par semaine).',
  },
  {
    nom: 'Service-public.fr : voyage d’un mineur à l’étranger',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1922',
    description: 'Les papiers pour quitter la France sans ses parents.',
  },
]

// =====================================================================
// Version anglaise (même ordre que le français, voir « npm run verifier-traductions »)
// =====================================================================

export const VISAS_VERIFIE_LE_EN = '4 December 2026'

export const ETAPES_COE_EN: EtapeVisa[] = [
  {
    titre: 'Find your “host organisation” in Japan',
    texte:
      'Your future employer, your school or university, or your spouse living in Japan. They apply for you. The embassy can’t help you find one.',
  },
  {
    titre: 'Send them your documents',
    texte: 'They give you the list. Documents in French must be translated into Japanese.',
  },
  {
    titre: 'They apply for your COE in Japan',
    texte:
      'The Certificate of Eligibility (在留資格認定証明書, zairyū shikaku nintei shōmeisho), from the immigration office. The embassy can neither track nor speed up this application.',
  },
  {
    titre: 'You receive the COE',
    texte: 'On paper by post, or by e-mail (digital COE): in that case, print it on A4.',
  },
  {
    titre: 'Apply for your visa in France',
    texte:
      'At the Embassy of Japan in Paris, by appointment requested by e-mail, or at a Japanese consulate (Lyon, Marseille, Strasbourg), which has its own rules. You must go in person. The visa is ready in about 5 working days.',
  },
  {
    titre: 'Leave within 3 months',
    texte:
      'You have 3 months from the COE date to get the visa AND enter Japan. After that, the COE is no longer valid, and neither is the visa.',
  },
  {
    titre: 'On arrival',
    texte:
      'At the main airports (Narita, Haneda, Kansai…), you get your residence card. Then register your address at the city hall within 14 days of finding your home.',
  },
]

export const PAPIERS_VISA_EN: string[] = [
  'The visa application form (in English), filled in in block letters.',
  'An ID photo less than 6 months old (45 × 35 mm), glued to the form.',
  'Your valid passport, with at least 2 blank pages, and a photocopy of the photo page.',
  'Your COE: the original, or a printout on A4 (front and back for a paper COE).',
  'Any fees are paid in cash when you collect the visa.',
]

export const AU_JAPON_VISA_EN: string[] = [
  'Your status and its end date are printed on your residence card. Always carry it with you.',
  'To stay longer: apply for a renewal (在留期間更新, zairyū kikan kōshin) at immigration, from 3 months before the end date.',
  'New job, marriage, studies? You sometimes need to change your status (在留資格変更, zairyū shikaku henkō): apply at immigration too.',
  'Leaving Japan for less than a year (and before your stay ends)? At airport immigration, choose “special re-entry” (みなし再入国, minashi sainyūkoku): your status stays valid.',
]

export const AFFAIRES_SANS_VISA_EN: string[] = [
  'Business meetings, symposiums, conferences and trade fairs.',
  'Client visits, negotiations, market research, audits and inspection visits.',
  'Maintenance (after-sales service) and machine installation.',
  'Job interviews.',
]

export const ATTENTION_TRAVAIL_EN: string[] = [
  'Concerts, filming, modelling, reporting, professional sports races: work visa (“Entertainer”), even for a few days and even without pay in Japan.',
  'Volunteering, WWOOFing and au pair stays: work visa, whatever the length.',
  'An internship for your degree, even unpaid, may also need a visa.',
]

export const STATUTS_TRAVAIL_EN: Statut[] = [
  {
    nom: 'Engineer / Specialist in Humanities / International Services',
    jp: '技術・人文知識・国際業務',
    lecture: 'gijutsu, jinbun chishiki, kokusai gyōmu',
    texte:
      'The most common one for a skilled job: engineer, interpreter, designer, language teacher in a company, marketing… Length: 3 months, 1, 3 or 5 years, renewable.',
  },
  {
    nom: 'Intra-company Transferee',
    jp: '企業内転勤',
    lecture: 'kigyōnai tenkin',
    texte: 'Your company sends you to work at its office or subsidiary in Japan.',
  },
  {
    nom: 'Business Manager',
    jp: '経営・管理',
    lecture: 'keiei, kanri',
    texte:
      'To start or run a business in Japan. The requirements were made much stricter on 16 October 2025 (for example, a business plan checked by an expert): read the official page before you start.',
  },
  {
    nom: 'Highly Skilled Professional',
    jp: '高度専門職',
    lecture: 'kōdo senmonshoku',
    texte:
      'For highly qualified profiles: a points system (degrees, experience, income…) gives access to benefits.',
  },
]

export const BON_A_SAVOIR_VISA_TRAVAIL_EN: string[] = [
  'Your status only allows the type of work planned (for example a skilled office job). For another type of work, you may need to change status: check first.',
  'A side job? You first need the permission 資格外活動許可 (shikakugai katsudō kyoka), free of charge, from immigration.',
  'Since 15 April 2026, in some small companies, a job where you mainly use a language with customers (reception, translation…) requires proof of B2 level in that language (for Japanese: JLPT N2, for example).',
  'Changing employer: report it to immigration within 14 days.',
  'To stay longer, apply for renewal (在留期間更新, zairyū kikan kōshin) at immigration, from 3 months before the end date on your residence card.',
]

export const CONJOINT_PERMET_EN: string[] = [
  'Work freely: any kind of job, with no limit on hours.',
  'Length: 6 months, 1 year, 3 years or 5 years, renewable.',
  'The same status also covers children of a Japanese parent.',
]

export const MARIAGE_CAS_EN: EtapeVisa[] = [
  {
    titre: 'Married in France',
    texte:
      'Your spouse must also report it in Japan (at a Japanese embassy or consulate, or at their city hall in Japan), so that it’s written in their koseki (戸籍, the Japanese family register).',
  },
  {
    titre: 'Married in Japan',
    texte:
      'Before, ask the French embassy for your certificate of capacity to marry. After, have the marriage transcribed by the French embassy: Japanese immigration asks for a marriage certificate from your country.',
  },
]

export const PAPIERS_CONJOINT_EN: string[] = [
  'The COE application form and a photo of you.',
  'Your spouse’s koseki (戸籍謄本, koseki tōhon), showing your marriage.',
  'Your French marriage certificate.',
  'Proof that you can live in Japan: the local tax certificates (住民税, jūminzei) of the person paying for your life there, or else bank statements or a job offer in Japan.',
  'The letter of guarantee (身元保証書, mimoto hoshōsho), signed by your spouse, who lives in Japan.',
  'Their certificate of residence (住民票, jūminhyō), with the whole household.',
  'The questionnaire about your relationship (質問書, shitsumonsho), available in English.',
  '2 or 3 photos of you both (no filters), and if possible proof of your exchanges (messages, calls).',
]

export const BON_A_SAVOIR_CONJOINT_EN: string[] = [
  'Japanese documents must be less than 3 months old, and French documents translated into Japanese.',
  'You can come to Japan without a visa (less than 90 days) to arrange the marriage.',
  'Do you both live outside Japan? Check with the Embassy of Japan: the process may be different.',
  'Divorce or death of your spouse: report it to immigration within 14 days.',
]

export const STATUTS_FAMILLE_EN: Statut[] = [
  {
    nom: 'Spouse of a foreigner living in Japan',
    jp: '家族滞在',
    lecture: 'kazoku taizai',
    texte:
      'Your spouse isn’t Japanese but lives in Japan with a work or study visa: this is the “Dependent” status. Work only with permission, 28 hours a week at most.',
  },
  {
    nom: 'Spouse of a permanent resident',
    jp: '永住者の配偶者等',
    lecture: 'eijūsha no haigūsha tō',
    texte:
      'Your spouse is a permanent resident of Japan. As for a spouse of a Japanese national, you can work freely.',
  },
]

export const ETUDES_SANS_VISA_EN: string[] = [
  'Language courses.',
  'School trip or study trip.',
  'University entrance exam.',
]

export const TYPES_ECHANGE_EN: EtapeVisa[] = [
  {
    titre: 'University exchange',
    texte:
      'If your university has an agreement with a Japanese university, its international office helps you, and the Japanese university applies for your COE.',
  },
  {
    titre: 'High school exchange',
    texte:
      'It usually goes through an exchange organisation or a partnership between schools, which handles the paperwork with the Japanese school. Under 18 and leaving without your parents: check the documents needed to leave France (link below).',
  },
  {
    titre: 'Japanese language school',
    texte:
      'The school applies for your COE. Check the documents and deadlines with them before you enrol.',
  },
  {
    titre: 'Scholarships',
    texte:
      'The Japanese government offers the MEXT scholarship, presented by the Embassy of Japan (link below).',
  },
]

export const PAPIERS_ETUDES_EN: string[] = [
  'For the COE, the school often asks for proof of funds: the bank statement of the person paying for your studies, their income, and where the money comes from.',
  'For the visa: the form, a photo, your passport and the COE, as for all long stays.',
]

export const REGLES_ETUDIANT_EN: Partial<Regle>[] = [
  {
    titre: 'Up to 28 hours a week, with permission',
    texte:
      'You first need the permission 資格外活動許可 (shikakugai katsudō kyoka), free of charge. During your school’s long holidays: up to 8 hours a day.',
  },
  {
    titre: 'Ask for it at the airport',
    texte:
      'If you’re staying more than 3 months, you can apply at the airport when you arrive. Otherwise, at the immigration office: allow 2 weeks to 2 months.',
  },
  {
    titre: 'Forbidden: bars, cabarets, gaming halls',
    texte:
      'Adult entertainment and gambling venues (like pachinko) remain forbidden. Working without permission means a fine or deportation.',
  },
]

export const ETUDES_SUR_PLACE_EN: string[] = [
  'At the main airports, you get your residence card (在留カード, zairyū kādo) on arrival. Elsewhere, it’s sent by post to the address you register.',
  'Register your address at the city hall within 14 days of finding your home.',
  'If you stay more than 3 months, the national health insurance (国民健康保険, kokumin kenkō hoken) is compulsory: sign up at the city hall. It pays 70% of your medical costs.',
  'Always carry your residence card.',
]

export const REGLES_AUTRES_VISAS_EN: Partial<Regle>[] = [
  {
    titre: 'Spouse of a Japanese national, permanent resident: free to work',
    texte: 'Any job, with no limit on hours.',
  },
  {
    titre: 'Work visa: the work your status covers',
    texte: 'For a side job, you need the permission 資格外活動許可 (shikakugai katsudō kyoka).',
  },
  {
    titre: 'Student, dependent: 28 hours a week',
    texte:
      'Only with the permission 資格外活動許可. Students: up to 8 hours a day during long holidays.',
  },
  {
    titre: 'With permission: no bars or gaming halls',
    texte:
      'For a side job allowed on top of your status, adult entertainment and gambling venues are forbidden.',
  },
]

export const LIENS_MON_VISA_EN: Partial<LienUtile>[] = [
  {
    nom: 'Embassy of Japan in France: visas',
    description: 'All visas, and how to apply in France (in French).',
  },
  {
    nom: 'Embassy: work and long stays',
    description: 'The COE process, and the stays that require it (in French).',
  },
  {
    nom: 'Embassy: applying for the visa with a COE',
    description: 'Appointment, documents, processing time and collection (in Paris, in French).',
  },
  {
    nom: 'Japanese immigration: statuses (in Japanese)',
    description: 'The official list of statuses of residence, with the documents for each.',
  },
]

export const LIENS_VISA_TRAVAIL_EN: Partial<LienUtile>[] = [
  {
    nom: 'Embassy: stays without a visa',
    description: 'What you can do without a visa, including business trips (in French).',
  },
  {
    nom: 'Embassy: work and long stays',
    description: 'Activities that need a work visa, even for less than 90 days (in French).',
  },
  {
    nom: 'Study in Japan: working in Japan',
    description: 'Japanese government website, in French: the work visa process.',
  },
  {
    nom: 'Immigration: “Engineer / Specialist…” (in Japanese)',
    description: 'The most common work status: requirements and documents.',
  },
  {
    nom: 'Immigration: “Business Manager” (in Japanese)',
    description: 'The rules in force since 16 October 2025, and the documents.',
  },
]

export const LIENS_VISA_CONJOINT_EN: Partial<LienUtile>[] = [
  {
    nom: 'Immigration: “Spouse of a Japanese national” (in Japanese)',
    description: 'The official list of documents, with the questionnaire in English.',
  },
  {
    nom: 'Service-public.fr: a French citizen marrying abroad',
    description: 'Certificate of capacity to marry and transcription of the marriage (in French).',
  },
  {
    nom: 'Embassy: work and long stays',
    description: 'The COE process, also to join your spouse (in French).',
  },
  {
    nom: 'Immigration: “Dependent” (in Japanese)',
    description: 'For the spouse of a foreigner who works or studies in Japan.',
  },
]

export const LIENS_ETUDES_EN: Partial<LienUtile>[] = [
  {
    nom: 'Study in Japan: procedures',
    description: 'Japanese government website, in French: COE, visa and arrival.',
  },
  {
    nom: 'Study in Japan: part-time jobs',
    description: 'The work permission and its rules, in French.',
  },
  {
    nom: 'Embassy: Japanese government scholarships (MEXT)',
    description: 'MEXT scholarships and their visa (in French).',
  },
  {
    nom: 'Embassy: stays without a visa',
    description: 'Language courses and school trips of less than 90 days (in French).',
  },
  {
    nom: 'Immigration: working as a student (in Japanese)',
    description: 'The official rules of the work permission (28 hours a week).',
  },
  {
    nom: 'Service-public.fr: minors travelling abroad',
    description: 'The documents to leave France without your parents (in French).',
  },
]
