// Module Travail : ce que le PVT permet, les papiers à avoir, les mots des annonces,
// et les sites pour chercher. Aucun chiffre de salaire : il change selon la préfecture et
// l'année (on renvoie vers la liste officielle).
//
// Sources (vérifiées le 2 décembre 2026) :
//  - Ministère des Affaires étrangères du Japon (MOFA), page Working Holiday, partie 4
//    « Work Conditions » : https://www.mofa.go.jp/j_info/visit/w_holiday/index.html
//  - Ambassade du Japon en France, page vacances-travail (v0002b.html), partie « limitations »
//  - pvtistes.net, dossier « Trouver du travail au Japon » et « Liens utiles travail Japon »

import type { LienUtile } from './avantDepart'
import type { Mot } from './vocabulaire'
import type { Ecran } from '../navigation'

export const TRAVAIL_VERIFIE_LE = '3 décembre 2026'

export type Regle = {
  type: 'ok' | 'interdit'
  titre: string
  texte: string
}

export const REGLES_TRAVAIL: Regle[] = [
  {
    type: 'ok',
    titre: 'Tu peux travailler pour financer ton voyage',
    texte:
      "Le PVT sert d'abord à découvrir le Japon. Travailler est permis pour compléter ton budget de voyage.",
  },
  {
    type: 'ok',
    titre: "Pas de limite d'heures",
    texte:
      'Une fois sur place, tu peux travailler à temps partiel ou à temps plein. Mais dans ta demande de visa, ne présente pas le travail comme le but de ton séjour.',
  },
  {
    type: 'interdit',
    titre: 'Interdit : bars, cabarets, boîtes de nuit, salles de jeux',
    texte:
      "Tous les lieux « qui touchent aux bonnes mœurs » sont interdits, jeux d'argent compris (comme les pachinko). Si tu y travailles, tu es expulsé(e) du Japon. Si on te propose ce genre de poste, refuse.",
  },
]

// Les papiers demandés avant de commencer (détails dans le module « À l'arrivée »)
export const PAPIERS_TRAVAIL: string[] = [
  'Ta carte de résident (zairyū card), remise à l’arrivée dans les grands aéroports.',
  'Ton adresse déclarée à la mairie, dans les 14 jours après avoir trouvé où habiter.',
  'Un numéro de téléphone japonais.',
  'Un compte en banque japonais, pour recevoir ton salaire.',
  'Ton numéro My Number, demandé pour la paie et les impôts.',
]

// Mots à repérer sur les affiches de recrutement (vitrines des restaurants, cafés, konbini)
export const MOTS_ANNONCES: Mot[] = [
  { id: 'kyujin', kana: 'きゅうじん', kanji: '求人', romaji: 'kyūjin', fr: 'Offre d’emploi', en: 'Job offer' },
  {
    id: 'arubaito-boshu',
    kana: 'アルバイトぼしゅう',
    kanji: 'アルバイト募集',
    romaji: 'arubaito boshū',
    fr: 'On recrute (petit boulot)', en: 'Now hiring (part-time job)',
  },
  {
    id: 'sutaffu-boshuchu',
    kana: 'スタッフぼしゅうちゅう',
    kanji: 'スタッフ募集中',
    romaji: 'sutaffu boshūchū',
    fr: 'On recrute du personnel en ce moment', en: 'Now hiring staff',
  },
  {
    id: 'mikeiken',
    kana: 'みけいけんオーケー',
    kanji: '未経験OK',
    romaji: 'mikeiken ōkē',
    fr: 'Débutants acceptés', en: 'No experience needed',
  },
  {
    id: 'gaikokujin-kangei',
    kana: 'がいこくじんかんげい',
    kanji: '外国人歓迎',
    romaji: 'gaikokujin kangei',
    fr: 'Étrangers bienvenus', en: 'Foreigners welcome',
  },
  {
    id: 'jikyu-annonce',
    kana: 'じきゅう',
    kanji: '時給',
    romaji: 'jikyū',
    fr: 'Salaire à l’heure', en: 'Hourly wage',
  },
  {
    id: 'kotsuhi-shikyu',
    kana: 'こうつうひしきゅう',
    kanji: '交通費支給',
    romaji: 'kōtsūhi shikyū',
    fr: 'Frais de transport remboursés', en: 'Travel expenses paid',
  },
]

// Le droit du travail japonais en bref (pvtistes.net)
export const BON_A_SAVOIR_TRAVAIL: string[] = [
  'Durée légale : 40 heures par semaine, 8 heures par jour.',
  'Pauses obligatoires : au moins 45 minutes au-delà de 6 heures de travail, 1 heure au-delà de 8 heures.',
  'Le salaire minimum dépend de la préfecture (celui de Tokyo est le plus haut) : regarde la liste officielle plus bas.',
  'Les contrats : arubaito (petit boulot à temps partiel), keiyaku shain (CDD), seishain (CDI), haken shain (intérim).',
]

export const CONSEILS_TRAVAIL: string[] = [
  'Le réseau marche très bien : autres PVTistes, soirées Meetup, groupes Facebook de ta ville (attention aux spams).',
  'Regarde les vitrines des restaurants et des cafés : les annonces de recrutement y sont souvent affichées.',
  'Le porte-à-porte peut marcher dans les petits commerces de quartier. Les grandes chaînes te renverront vers leur site.',
  'Vérifie le niveau de japonais demandé avant de postuler : beaucoup d’annonces japonaises supposent un bon niveau.',
]

export type GroupeLiens = { titre: string; explication: string; liens: LienUtile[] }

export const LIENS_TRAVAIL: GroupeLiens[] = [
  {
    titre: 'Sites en anglais, pour les étrangers',
    explication: 'Le plus simple pour commencer, surtout si tu ne parles pas encore japonais.',
    liens: [
      {
        nom: 'YOLO JAPAN',
        url: 'https://www.yolo-japan.com/en/',
        description: 'Petits boulots ouverts aux étrangers, souvent avec peu de japonais.',
      },
      {
        nom: 'GaijinPot Jobs',
        url: 'https://jobs.gaijinpot.com/',
        description: 'Offres pour étrangers : cours d’anglais, hôtellerie, bureau…',
      },
      {
        nom: 'Jobs in Japan',
        url: 'https://jobsinjapan.com/',
        description: 'Offres en anglais dans tout le Japon, filtrables par ville.',
      },
      {
        nom: 'Daijob',
        url: 'https://www.daijob.com/en/',
        description: 'Plutôt des postes qualifiés pour profils bilingues.',
      },
    ],
  },
  {
    titre: 'Grands sites japonais',
    explication: 'Beaucoup plus d’offres, mais souvent en japonais.',
    liens: [
      {
        nom: 'Indeed Japon',
        url: 'https://jp.indeed.com/',
        description: 'Le grand moteur de recherche d’offres, aussi au Japon.',
      },
      {
        nom: 'Wantedly',
        url: 'https://www.wantedly.com/',
        description: 'Très utilisé par les jeunes entreprises japonaises pour recruter.',
      },
    ],
  },
  {
    titre: 'Donner des cours de langue',
    explication:
      'Le français est ta langue maternelle : des élèves cherchent des cours particuliers.',
    liens: [
      {
        nom: 'Hello Sensei',
        url: 'https://hello-sensei.com/en/sensei',
        description: 'Proposer des cours particuliers de langue.',
      },
      {
        nom: 'Enjoy Lesson',
        url: 'https://www.enjoy-lesson.com/provider/',
        description: 'Trouver des élèves pour des cours de langue.',
      },
    ],
  },
  {
    titre: 'Aide officielle, gratuite',
    explication:
      'Hello Work, c’est le France Travail japonais. Pratique surtout si tu parles un peu japonais.',
    liens: [
      {
        nom: 'Hello Work',
        url: 'https://www.hellowork.mhlw.go.jp/',
        description: 'Les offres de l’agence publique pour l’emploi (en japonais).',
      },
      {
        nom: 'Centres d’emploi pour étrangers',
        url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/index.html',
        description:
          'Ministère du Travail : aide en anglais à Tokyo, Nagoya, Osaka et Fukuoka (page en japonais).',
      },
      {
        nom: 'Salaire minimum par préfecture',
        url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/minimumichiran/',
        description: 'La liste officielle, mise à jour chaque année (en japonais).',
      },
    ],
  },
  {
    titre: 'La communauté PVT',
    explication: 'Des offres et des témoignages de personnes en PVT au Japon.',
    liens: [
      {
        nom: 'pvtistes.net : trouver du travail au Japon',
        url: 'https://pvtistes.net/dossiers/trouver-du-travail-au-japon/',
        description: 'Le dossier complet : métiers qui recrutent, CV, entretien…',
      },
      {
        nom: 'pvtistes.net : offres d’emploi',
        url: 'https://pvtistes.net/jobs/',
        description: 'Des offres publiées pour les PVTistes.',
      },
    ],
  },
]

// ---- Trouver un boulot, étape par étape (à cocher) ----
// Sources : pvtistes.net, chapitres 2 (métiers), 4 (CV et entretien) du dossier
// « Trouver du travail au Japon » (lus le 3 décembre 2026).
// Les étapes cochées sont rangées avec celles de « À l'arrivée » (bloc « arrivee », synchronisé
// avec le compte) : leurs identifiants commencent par « travail- » pour ne pas se mélanger.

export type EtapeTravail = {
  id: string // ne pas changer : sert à retenir les étapes cochées
  titre: string
  quand: string
  textes: string[]
  raccourci?: { ecran: Ecran; parametre?: string; libelle: string }
}

export const ETAPES_TRAVAIL: EtapeTravail[] = [
  {
    id: 'travail-papiers',
    titre: 'Avoir tes papiers en règle',
    quand: 'Dès ton arrivée',
    textes: ['Les employeurs demandent presque toujours :', ...PAPIERS_TRAVAIL],
    raccourci: { ecran: 'arrivee', libelle: "Voir les démarches à l'arrivée" },
  },
  {
    id: 'travail-choisir',
    titre: 'Choisir quel boulot chercher',
    quand: 'Avant de chercher',
    textes: [
      'Les petits boulots (baito) les plus courants en PVT : cours de français ou d’anglais, serveur ou serveuse (cafés, restaurants occidentaux), aide en cuisine ou plonge, ménage en hôtel ou guesthouse, saison en station de ski ou en bord de mer, konbini, événementiel.',
      'Les baito sont souples (tu donnes tes disponibilités) et recrutent vite. Le salaire est souvent proche du minimum, et le travail peut être physique.',
      'Méfie-toi des annonces « spécial étrangers » qui promettent beaucoup d’argent vite, surtout la nuit : elles cachent souvent des boulots interdits en PVT.',
    ],
  },
  {
    id: 'travail-cv',
    titre: 'Préparer ton CV',
    quand: 'Avant de postuler',
    textes: [
      'Pour la plupart des boulots ouverts aux étrangers, un CV en anglais au format international suffit (un CV en français sert peu). Mets-y ton visa (Working Holiday Visa) et ta date de disponibilité, sans photo.',
      'GaijinPot Jobs permet de créer ce CV en ligne et de postuler directement.',
      'Le CV japonais (rirekisho) n’est utile que si l’employeur le demande, en général pour un poste où il faut bien parler japonais.',
    ],
    raccourci: { ecran: 'rirekisho', libelle: 'Comprendre le rirekisho' },
  },
  {
    id: 'travail-postuler',
    titre: 'Chercher et postuler',
    quand: 'Sur place',
    textes: [
      'Combine les sites d’offres (plus bas), les affiches sur les vitrines et le bouche-à-oreille.',
      'Pour une annonce affichée, tu peux appeler ou entrer demander : prépare la phrase pour l’annonce à l’avance.',
    ],
    raccourci: {
      ecran: 'situation',
      parametre: 'travail',
      libelle: 'Les phrases pour appeler et pour l’entretien',
    },
  },
  {
    id: 'travail-entretien',
    titre: "Passer l'entretien",
    quand: 'Le jour J',
    textes: [
      'Tenue pour un baito : chemise blanche, pantalon noir, chaussures de ville, pas de piercing ni de tatouage visibles, cheveux de couleur naturelle, rasé(e) de près.',
      'Arrive 10 minutes en avance et prends ton CV avec toi.',
      'Les entretiens de baito sont souvent courts (10 à 15 minutes) : on te présente le poste, puis tu te présentes (nom, pays, études, expériences). Prépare cette présentation, en japonais ou en anglais.',
    ],
    raccourci: {
      ecran: 'situation',
      parametre: 'travail',
      libelle: "S'entraîner avec les phrases d'entretien",
    },
  },
  {
    id: 'travail-premier-jour',
    titre: 'Ton premier jour',
    quand: 'Une fois embauché(e)',
    textes: [
      'Sois à l’heure : un retard est très mal vu. Si tu vas être en retard, préviens avant.',
      'Salue tes collègues avec « otsukaresama desu », et pars avec « osaki ni shitsurei shimasu ».',
    ],
    raccourci: { ecran: 'theme', parametre: 'travail', libelle: 'Le vocabulaire du petit boulot' },
  },
]

// ---- Le rirekisho (CV japonais) : ses rubriques ----
// Source : pvtistes.net, chapitre 4. Vérifié par « npm run verifier-vocabulaire ».

export const RUBRIQUES_RIREKISHO: Mot[] = [
  {
    id: 'r-shimei',
    kana: 'しめい',
    kanji: '氏名',
    romaji: 'shimei',
    fr: 'Nom et prénom', en: 'Full name',
    note: 'Au-dessus, la ligne « furigana » : ton nom en katakana.', noteEn: 'Above it, the “furigana” line: your name in katakana.',
  },
  {
    id: 'r-seinengappi',
    kana: 'せいねんがっぴ',
    kanji: '生年月日',
    romaji: 'seinengappi',
    fr: 'Date de naissance', en: 'Date of birth',
  },
  {
    id: 'r-genjusho',
    kana: 'げんじゅうしょ',
    kanji: '現住所',
    romaji: 'genjūsho',
    fr: 'Adresse actuelle', en: 'Current address',
  },
  {
    id: 'r-renrakusaki',
    kana: 'れんらくさき',
    kanji: '連絡先',
    romaji: 'renrakusaki',
    fr: 'Contact (téléphone, e-mail)', en: 'Contact (phone, email)',
  },
  {
    id: 'r-shashin',
    kana: 'しゃしん',
    kanji: '写真',
    romaji: 'shashin',
    fr: 'Photo', en: 'Photo',
    note: 'Obligatoire : photo d’identité de photomaton japonais, tenue soignée. La taille est indiquée sur le modèle.', noteEn: 'Required: an ID photo from a Japanese photo booth, neatly dressed. The size is shown on the template.',
  },
  {
    id: 'r-gakureki',
    kana: 'がくれき',
    kanji: '学歴',
    romaji: 'gakureki',
    fr: 'Études', en: 'Education',
    note: 'Souvent à partir du collège ou du lycée, une ligne par école.', noteEn: 'Often from junior high or high school, one line per school.',
  },
  {
    id: 'r-shokureki',
    kana: 'しょくれき',
    kanji: '職歴',
    romaji: 'shokureki',
    fr: 'Expériences professionnelles', en: 'Work experience',
    note: 'Les expériences importantes, dans l’ordre.', noteEn: 'Your main jobs, in order.',
  },
  {
    id: 'r-ijo',
    kana: 'いじょう',
    kanji: '以上',
    romaji: 'ijō',
    fr: 'Fin (de la liste)', en: 'End (of the list)',
    note: 'S’écrit à la fin de la liste des études et expériences.', noteEn: 'Written at the end of the education and work list.',
  },
  {
    id: 'r-menkyo-shikaku',
    kana: 'めんきょしかく',
    kanji: '免許・資格',
    romaji: 'menkyo shikaku',
    fr: 'Permis et diplômes', en: 'Licences and qualifications',
    note: 'Permis de conduire, diplômes de langue (comme le JLPT pour le japonais)…', noteEn: 'Driving licence, language certificates (like the JLPT for Japanese)…',
  },
  {
    id: 'r-shibo-doki',
    kana: 'しぼうどうき',
    kanji: '志望動機',
    romaji: 'shibō dōki',
    fr: 'Motivation (pourquoi ce poste)', en: 'Motivation (why this job)',
  },
  {
    id: 'r-honnin-kibo',
    kana: 'ほんにんきぼうきにゅうらん',
    kanji: '本人希望記入欄',
    romaji: 'honnin kibō kinyūran',
    fr: 'Tes souhaits (horaires, jours, trajet)', en: 'Your preferences (hours, days, commute)',
  },
]

export const CONSEILS_RIREKISHO: string[] = [
  'Le rirekisho a un format unique : des modèles vierges se téléchargent en ligne, et la plupart se ressemblent.',
  'Il s’écrit en japonais : aide-toi d’un dictionnaire (comme jisho.org) et installe le clavier japonais.',
  'Les années s’écrivent souvent avec l’ère japonaise : 2026 = Reiwa 8 (令和8年), 2027 = Reiwa 9.',
  'Un employeur peut aussi demander un « shokumu keirekisho » (détail des postes occupés) : c’est rare pour un petit boulot.',
]

// ============================================================
//  VERSION ANGLAISE (appli en anglais, voir src/langue.ts)
// ============================================================
// Même ordre que les listes françaises : chaque élément remplace le texte de l'élément
// français au même rang. Les liens et les écrans des raccourcis restent ceux du français.

export const TRAVAIL_VERIFIE_LE_EN = '3 December 2026'

export const REGLES_TRAVAIL_EN: Partial<Regle>[] = [
  {
    titre: 'You can work to fund your trip',
    texte:
      'The working holiday is first of all for discovering Japan. Working is allowed to top up your travel budget.',
  },
  {
    titre: 'No limit on hours',
    texte:
      'Once there, you can work part-time or full-time. But in your visa application, don’t present work as the purpose of your stay.',
  },
  {
    titre: 'Forbidden: bars, cabarets, nightclubs, gaming halls',
    texte:
      'All places “affecting public morals” are forbidden, gambling included (like pachinko). If you work there, you will be deported from Japan. If you’re offered this kind of job, say no.',
  },
]

export const PAPIERS_TRAVAIL_EN: string[] = [
  'Your residence card (zairyū card), given on arrival at the main airports.',
  'Your address registered at city hall, within 14 days of finding a place to live.',
  'A Japanese phone number.',
  'A Japanese bank account, to receive your pay.',
  'Your My Number, needed for payroll and taxes.',
]

export const BON_A_SAVOIR_TRAVAIL_EN: string[] = [
  'Legal working time: 40 hours a week, 8 hours a day.',
  'Required breaks: at least 45 minutes beyond 6 hours of work, 1 hour beyond 8 hours.',
  'The minimum wage depends on the prefecture (Tokyo’s is the highest): see the official list below.',
  'Contracts: arubaito (part-time job), keiyaku shain (fixed-term), seishain (permanent), haken shain (temp agency).',
]

export const CONSEILS_TRAVAIL_EN: string[] = [
  'Networking works very well: other working holidaymakers, Meetup events, Facebook groups for your city (watch out for spam).',
  'Look at restaurant and café windows: job ads are often posted there.',
  'Asking door to door can work in small neighbourhood shops. Big chains will send you to their website.',
  'Check the level of Japanese required before applying: many Japanese ads assume a good level.',
]

export const LIENS_TRAVAIL_EN: {
  titre: string
  explication: string
  liens: Partial<LienUtile>[]
}[] = [
  {
    titre: 'English-language sites, for foreigners',
    explication: 'The easiest way to start, especially if you don’t speak Japanese yet.',
    liens: [
      { description: 'Part-time jobs open to foreigners, often with little Japanese.' },
      { description: 'Jobs for foreigners: English teaching, hospitality, office…' },
      { description: 'English-language jobs all over Japan, filterable by city.' },
      { description: 'Mostly skilled positions for bilingual profiles.' },
    ],
  },
  {
    titre: 'Big Japanese sites',
    explication: 'Many more offers, but often in Japanese.',
    liens: [
      { nom: 'Indeed Japan', description: 'The big job search engine, in Japan too.' },
      { description: 'Widely used by Japanese start-ups to recruit.' },
    ],
  },
  {
    titre: 'Teaching languages',
    explication: 'If French (or English) is your native language: students look for private lessons.',
    liens: [
      { description: 'Offer private language lessons.' },
      { description: 'Find students for language lessons.' },
    ],
  },
  {
    titre: 'Official help, free',
    explication:
      'Hello Work is Japan’s public employment agency. Most useful if you speak some Japanese.',
    liens: [
      { description: 'Offers from the public employment agency (in Japanese).' },
      {
        nom: 'Employment centres for foreigners',
        description:
          'Ministry of Labour: help in English in Tokyo, Nagoya, Osaka and Fukuoka (page in Japanese).',
      },
      {
        nom: 'Minimum wage by prefecture',
        description: 'The official list, updated every year (in Japanese).',
      },
    ],
  },
  {
    titre: 'The working holiday community',
    explication: 'Offers and stories from people on a working holiday in Japan (in French).',
    liens: [
      {
        nom: 'pvtistes.net: finding work in Japan',
        description: 'The complete guide: jobs that hire, CV, interview… (in French).',
      },
      { nom: 'pvtistes.net: job offers', description: 'Offers posted for working holidaymakers.' },
    ],
  },
]

export const ETAPES_TRAVAIL_EN: {
  titre: string
  quand: string
  textes: string[]
  raccourciLibelle?: string
}[] = [
  {
    titre: 'Get your papers in order',
    quand: 'As soon as you arrive',
    textes: ['Employers almost always ask for:', ...PAPIERS_TRAVAIL_EN],
    raccourciLibelle: 'See the steps on arrival',
  },
  {
    titre: 'Choose what job to look for',
    quand: 'Before you search',
    textes: [
      'The most common part-time jobs (baito) on a working holiday: French or English lessons, waiting tables (cafés, Western restaurants), kitchen help or dishwashing, cleaning in a hotel or guesthouse, seasonal work at a ski resort or by the sea, konbini, events.',
      'Baito are flexible (you give your availability) and hire fast. Pay is often close to the minimum, and the work can be physical.',
      'Be wary of ads “for foreigners” promising a lot of money fast, especially at night: they often hide jobs forbidden on a working holiday.',
    ],
  },
  {
    titre: 'Prepare your CV',
    quand: 'Before applying',
    textes: [
      'For most jobs open to foreigners, an English CV in the international format is enough. Include your visa (Working Holiday Visa) and when you’re available, without a photo.',
      'GaijinPot Jobs lets you build this CV online and apply directly.',
      'The Japanese CV (rirekisho) is only useful if the employer asks for it, usually for a job where you need good Japanese.',
    ],
    raccourciLibelle: 'Understand the rirekisho',
  },
  {
    titre: 'Search and apply',
    quand: 'Once there',
    textes: [
      'Combine job sites (below), ads in shop windows and word of mouth.',
      'For a posted ad, you can call or walk in and ask: prepare the phrase for the ad in advance.',
    ],
    raccourciLibelle: 'Phrases for calling and for the interview',
  },
  {
    titre: 'The interview',
    quand: 'On the day',
    textes: [
      'Outfit for a baito: white shirt, black trousers, smart shoes, no visible piercings or tattoos, natural hair colour, clean-shaven.',
      'Arrive 10 minutes early and bring your CV.',
      'Baito interviews are often short (10 to 15 minutes): they present the job, then you introduce yourself (name, country, studies, experience). Prepare this introduction, in Japanese or English.',
    ],
    raccourciLibelle: 'Practise with the interview phrases',
  },
  {
    titre: 'Your first day',
    quand: 'Once hired',
    textes: [
      'Be on time: being late is badly seen. If you’re going to be late, let them know beforehand.',
      'Greet your colleagues with “otsukaresama desu”, and leave with “osaki ni shitsurei shimasu”.',
    ],
    raccourciLibelle: 'Part-time job vocabulary',
  },
]

export const CONSEILS_RIREKISHO_EN: string[] = [
  'The rirekisho has a standard format: blank templates can be downloaded online, and most look alike.',
  'It’s written in Japanese: use a dictionary (like jisho.org) and install the Japanese keyboard.',
  'Years are often written with the Japanese era: 2026 = Reiwa 8 (令和8年), 2027 = Reiwa 9.',
  'An employer may also ask for a “shokumu keirekisho” (details of past jobs): rare for a part-time job.',
]
