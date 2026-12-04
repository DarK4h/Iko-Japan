// Module « Préparer mon voyage » (situation « Pour un voyage ») : entrer au Japon sans visa,
// Visit Japan Web, avant de partir, l'argent (et la nouvelle détaxe), se déplacer,
// le savoir-vivre et le pratique. Pas de prix : ils changent, chacun regarde sur les sites.
//
// Sources (vérifiées le 4 décembre 2026) :
//  - Ambassade du Japon en France, exemption de visa : motifs et conditions (passeport valable
//    jusqu'au retour, billet de sortie, hébergement), bénévolat / wwoofing / au pair = visa de
//    travail, Japan information hotline : https://www.fr.emb-japan.go.jp/itpr_fr/samenjoken.html
//  - France Diplomatie, Japon, entrée et séjour (mise à jour du 24 septembre 2026) : carte
//    d'identité refusée, biométrie, produits à base de viande interdits, Fil d'Ariane
//  - JNTO (office du tourisme japonais) : contrôle à l'arrivée, liquide, cartes, pas de pourboire,
//    prises à deux fiches plates
//  - Agence du numérique (Visit Japan Web) ; Agence japonaise du tourisme (détaxe par
//    remboursement depuis le 1er novembre 2026) ; ministère de la Santé (médicaments)
//  - Agence des services de l'immigration : loi JESTA votée le 29 mai 2026 ;
//    ministère des Transports : lancement prévu pendant l'année fiscale 2028 (avant avril 2029)

import type { LienUtile } from './avantDepart'
import type { Ecran } from '../navigation'

export const VOYAGE_VERIFIE_LE = '4 décembre 2026'

export type PartieVoyage = {
  id: string
  titre: string
  icone: string // emoji
  points: string[]
  raccourci?: { ecran: Ecran; parametre?: string; libelle: string }
}

export const PARTIES_VOYAGE: PartieVoyage[] = [
  {
    id: 'entree',
    titre: 'Entrer au Japon sans visa',
    icone: '🛂',
    points: [
      'Les Français n’ont pas besoin de visa pour un séjour de 90 jours maximum : tourisme, visite à la famille ou aux amis, réunions de travail, cours de langue…',
      'Ton passeport doit être valable jusqu’à ton retour. La carte d’identité ne suffit pas.',
      'À l’arrivée, on peut te demander ton billet de retour (ou de sortie du Japon) et où tu dors, au moins la première nuit.',
      'Au contrôle : une photo, les empreintes des deux index, et quelques questions.',
      'Pas de travail, même sans salaire : le bénévolat, le wwoofing et le séjour au pair demandent un visa de travail.',
      'Bientôt, la JESTA : une autorisation de voyage à demander en ligne avant de partir. La loi est votée, et le lancement est prévu entre avril 2028 et mars 2029 : pour l’instant, rien à faire, et méfie-toi des sites qui la vendent déjà.',
    ],
  },
  {
    id: 'vjw',
    titre: 'Visit Japan Web',
    icone: '📲',
    points: [
      'Le site officiel pour remplir l’immigration et la douane en ligne, avant ton vol. À l’arrivée, tu montres juste un QR code.',
      'Pas obligatoire, mais tu gagnes beaucoup de temps à l’aéroport.',
      'Prépare ton passeport, ton billet d’avion et une adresse e-mail.',
      'Au départ de certains grands aéroports, il sert aussi pour la détaxe.',
    ],
  },
  {
    id: 'avant',
    titre: 'Avant de partir',
    icone: '🧳',
    points: [
      'Prends une assurance voyage : sans assurance, les soins peuvent coûter très cher au Japon.',
      'Inscris-toi sur Fil d’Ariane (France Diplomatie) pour recevoir les alertes pendant ton voyage.',
      'Garde une copie de ton passeport, séparée de l’original.',
      'Médicaments : garde-les dans leur boîte, avec l’ordonnance. Au-delà d’un mois de traitement, il faut une autorisation, et certains médicaments sont interdits : vérifie avant de partir (lien plus bas).',
      'Pas de charcuterie ni de produits à base de viande dans ta valise : interdits sans certificat sanitaire, même pour toi.',
      'Une question avant le départ ? La « Japan information hotline » de l’ambassade du Japon répond 24 h/24, en anglais : 0970 019 017 (depuis la France).',
    ],
  },
  {
    id: 'argent',
    titre: 'L’argent',
    icone: '💴',
    points: [
      'Garde toujours un peu d’espèces : le liquide reste très utilisé, surtout dans les petits commerces.',
      'La carte bancaire marche dans la plupart des magasins, restaurants et taxis des grandes villes.',
      'Pour retirer de l’argent, les distributeurs des 7-Eleven acceptent la plupart des cartes étrangères.',
      'Pas de pourboire : ce n’est pas l’usage au Japon.',
      'Détaxe : depuis le 1er novembre 2026, tu paies le prix normal, taxe comprise. La taxe t’est remboursée après le contrôle de la douane au départ, dans les 90 jours après l’achat.',
      'Garde tes achats détaxés avec toi jusqu’à ce contrôle (pas en soute avant), et n’entame pas la nourriture ni les cosmétiques achetés détaxés : sinon, pas de remboursement.',
    ],
  },
  {
    id: 'transports',
    titre: 'Se déplacer',
    icone: '🚆',
    points: [
      'Prends une carte IC (Suica, PASMO, ICOCA…) : tu passes les portiques sans acheter de ticket, et tu paies aussi au konbini. Sur iPhone, ajoute-la dans l’app Cartes (Wallet).',
      'Le JR Pass permet de prendre beaucoup de trains JR, mais il n’est pas toujours rentable : compare avec des billets simples avant de l’acheter.',
      'Google Maps indique bien les trains, les quais et les horaires.',
      'Dans le train : parle doucement et ne téléphone pas.',
    ],
    raccourci: {
      ecran: 'situation',
      parametre: 'transports',
      libelle: 'Les phrases pour le train',
    },
  },
  {
    id: 'savoir-vivre',
    titre: 'Le savoir-vivre',
    icone: '🙇',
    points: [
      'Enlève tes chaussures à l’entrée des maisons, des ryokan et de certains temples ou restaurants.',
      'Fais la queue, même pour monter dans le train.',
      'Il y a peu de poubelles dans la rue : garde tes déchets jusqu’à ton hôtel ou un konbini.',
      'Au onsen (bain chaud), lave-toi avant d’entrer dans le bain, sans maillot. Les tatouages y sont parfois refusés.',
      'Ne plante pas tes baguettes dans le riz, et ne passe pas de nourriture de baguettes à baguettes : ces gestes rappellent les funérailles.',
    ],
    raccourci: { ecran: 'situation', parametre: 'base', libelle: 'Les phrases de base' },
  },
  {
    id: 'pratique',
    titre: 'Pratique',
    icone: '🔌',
    points: [
      'Les prises ont deux fiches plates (comme aux États-Unis) : prends un adaptateur. Le courant est en 100 V : la plupart des chargeurs l’acceptent, vérifie l’étiquette.',
      'Internet : une eSIM de voyage (vérifie que ton téléphone est compatible), ou un pocket wifi à louer.',
      'En cas d’urgence : 110 pour la police, 119 pour une ambulance ou les pompiers.',
    ],
    raccourci: { ecran: 'urgences', libelle: 'Tous les numéros d’urgence' },
  },
]

export const LIENS_VOYAGE: LienUtile[] = [
  {
    nom: 'Ambassade du Japon : séjour sans visa',
    url: 'https://www.fr.emb-japan.go.jp/itpr_fr/samenjoken.html',
    description:
      'Les motifs de séjour permis et les conditions (passeport, billet de retour, hébergement).',
  },
  {
    nom: 'Visit Japan Web',
    url: 'https://services.digital.go.jp/en/visit-japan-web/',
    description: 'Le site officiel (en anglais) pour l’immigration et la douane en ligne.',
  },
  {
    nom: 'France Diplomatie : entrer au Japon',
    url: 'https://www.diplomatie.gouv.fr/fr/information-par-pays/japon/conseils-aux-voyageurs-entree-sejour',
    description: 'Les conseils officiels pour les voyageurs français.',
  },
  {
    nom: 'Fil d’Ariane',
    url: 'https://fildariane.diplomatie.gouv.fr/',
    description: 'Inscris ton voyage pour recevoir les alertes de sécurité.',
  },
  {
    nom: 'Office du tourisme japonais (JNTO)',
    url: 'https://www.japan.travel/fr/',
    description: 'Le site officiel du tourisme au Japon, en français.',
  },
  {
    nom: 'Détaxe : le remboursement (en anglais)',
    url: 'https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html',
    description: 'L’Agence japonaise du tourisme explique les étapes, du magasin à l’aéroport.',
  },
  {
    nom: 'Médicaments (en anglais)',
    url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html',
    description: 'Le ministère japonais de la Santé : ce que tu peux apporter pour toi.',
  },
  {
    nom: 'Japan Rail Pass (site officiel)',
    url: 'https://japanrailpass.net/fr/',
    description: 'Les trains compris et comment l’acheter.',
  },
]

// =====================================================================
// Version anglaise (même ordre que le français, voir « npm run verifier-traductions »)
// =====================================================================

export const VOYAGE_VERIFIE_LE_EN = '4 December 2026'

export const PARTIES_VOYAGE_EN: { titre: string; points: string[]; raccourciLibelle?: string }[] = [
  {
    titre: 'Entering Japan without a visa',
    points: [
      'French citizens don’t need a visa for a stay of up to 90 days: sightseeing, visiting family or friends, business meetings, language courses…',
      'Your passport must be valid until you return. An ID card is not enough.',
      'On arrival, you may be asked for your return ticket (or ticket out of Japan) and where you’re staying, at least for the first night.',
      'At the border: a photo, fingerprints of both index fingers, and a few questions.',
      'No work, even unpaid: volunteering, WWOOFing and au pair stays need a work visa.',
      'Coming soon, JESTA: a travel authorisation to apply for online before you leave. The law has been passed, and the launch is planned between April 2028 and March 2029: nothing to do for now, and beware of websites already selling it.',
    ],
  },
  {
    titre: 'Visit Japan Web',
    points: [
      'The official website to fill in immigration and customs online, before your flight. On arrival, you just show a QR code.',
      'Not compulsory, but you save a lot of time at the airport.',
      'Have your passport, your plane ticket and an e-mail address ready.',
      'When leaving from some major airports, it’s also used for tax refunds.',
    ],
  },
  {
    titre: 'Before you leave',
    points: [
      'Get travel insurance: without it, medical care can be very expensive in Japan.',
      'If you’re French, sign up to Fil d’Ariane (France Diplomatie) to get alerts during your trip.',
      'Keep a copy of your passport, separate from the original.',
      'Medicines: keep them in their box, with the prescription. Beyond one month of treatment you need a permit, and some medicines are banned: check before you leave (link below).',
      'No cured meats or meat products in your luggage: banned without a health certificate, even for yourself.',
      'A question before you leave? The Embassy of Japan’s “Japan information hotline” answers 24/7, in English: 0970 019 017 (from France).',
    ],
  },
  {
    titre: 'Money',
    points: [
      'Always keep some cash: it’s still widely used, especially in small shops.',
      'Bank cards work in most shops, restaurants and taxis in big cities.',
      'To withdraw cash, 7-Eleven ATMs accept most foreign cards.',
      'No tipping: it isn’t the custom in Japan.',
      'Tax-free: since 1 November 2026, you pay the normal price, tax included. The tax is refunded after the customs check when you leave, within 90 days of purchase.',
      'Keep your tax-free purchases with you until that check (not in checked baggage before), and don’t open the food or cosmetics bought tax-free: otherwise, no refund.',
    ],
  },
  {
    titre: 'Getting around',
    points: [
      'Get an IC card (Suica, PASMO, ICOCA…): you go through the gates without buying a ticket, and you can pay at the konbini too. On iPhone, add it to the Wallet app.',
      'The JR Pass covers many JR trains, but it isn’t always worth it: compare with single tickets before buying.',
      'Google Maps shows trains, platforms and times well.',
      'On the train: speak quietly and don’t make phone calls.',
    ],
    raccourciLibelle: 'Phrases for the train',
  },
  {
    titre: 'Etiquette',
    points: [
      'Take off your shoes when entering homes, ryokan and some temples or restaurants.',
      'Queue up, even to get on the train.',
      'There are few bins in the street: keep your rubbish until your hotel or a konbini.',
      'At an onsen (hot spring), wash before getting into the bath, without a swimsuit. Tattoos are sometimes not allowed.',
      'Don’t stick your chopsticks upright in rice, and don’t pass food from chopsticks to chopsticks: these gestures recall funerals.',
    ],
    raccourciLibelle: 'Basic phrases',
  },
  {
    titre: 'Practical',
    points: [
      'Sockets have two flat pins (like in the US): bring an adapter. The voltage is 100 V: most chargers accept it, check the label.',
      'Internet: a travel eSIM (check that your phone is compatible), or a pocket wifi to rent.',
      'In an emergency: 110 for the police, 119 for an ambulance or the fire brigade.',
    ],
    raccourciLibelle: 'All emergency numbers',
  },
]

export const LIENS_VOYAGE_EN: Partial<LienUtile>[] = [
  {
    nom: 'Embassy of Japan: stays without a visa',
    description:
      'What you can do and the conditions (passport, return ticket, accommodation), in French.',
  },
  {
    nom: 'Visit Japan Web',
    description: 'The official website for immigration and customs online.',
  },
  {
    nom: 'France Diplomatie: entering Japan',
    description: 'Official advice for French travellers (in French).',
  },
  {
    nom: 'Fil d’Ariane',
    description: 'For French citizens: register your trip to get security alerts (in French).',
  },
  {
    nom: 'Japan National Tourism Organization (JNTO)',
    description: 'The official tourism website for Japan.',
  },
  {
    nom: 'Tax-free: the refund',
    description: 'The Japan Tourism Agency explains the steps, from the shop to the airport.',
  },
  {
    nom: 'Medicines',
    description: 'Japan’s Ministry of Health: what you can bring for yourself.',
  },
  {
    nom: 'Japan Rail Pass (official website)',
    description: 'The trains included and how to buy it.',
  },
]
