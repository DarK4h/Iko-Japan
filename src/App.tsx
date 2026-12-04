// Composant principal : choisit quel écran afficher selon l'adresse.
// À la toute première ouverture, on affiche d'abord le questionnaire de bienvenue
// (ou l'écran « Mon compte », pour celles et ceux qui ont déjà un compte).

import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { EVENEMENT_DONNEES_RECUES } from './compte/synchro'
import { EVENEMENT_LANGUE, relireLangue, t } from './langue'
import { EVENEMENT_NAVIGATION, lienVers, useEcran, type Ecran } from './navigation'
import { lireProfil } from './profil'
import MenuPC, { useEcranLarge } from './composants/MenuPC'
import EcranAccueil from './ecrans/EcranAccueil'
import EcranApprendre from './ecrans/EcranApprendre'
import EcranArrivee from './ecrans/EcranArrivee'
import EcranAssurance from './ecrans/EcranAssurance'
import EcranAvantDepart from './ecrans/EcranAvantDepart'
import EcranBienvenue from './ecrans/EcranBienvenue'
import EcranCompte from './ecrans/EcranCompte'
import EcranLienEmail, { lireLienEmail } from './ecrans/EcranLienEmail'
import EcranConnaissances from './ecrans/EcranConnaissances'
import EcranEligibilite from './ecrans/EcranEligibilite'
import EcranEtudes from './ecrans/EcranEtudes'
import EcranMonVisa from './ecrans/EcranMonVisa'
import EcranVisaConjoint from './ecrans/EcranVisaConjoint'
import EcranVisaTravail from './ecrans/EcranVisaTravail'
import EcranVoyage from './ecrans/EcranVoyage'
import EcranProximite from './ecrans/EcranProximite'
import EcranExplorer from './ecrans/EcranExplorer'
import EcranItineraire from './ecrans/EcranItineraire'
import EcranPreparerDossier from './ecrans/EcranPreparerDossier'
import EcranRendezVous from './ecrans/EcranRendezVous'
import EcranDeposerDossier from './ecrans/EcranDeposerDossier'
import EcranVisaObtenu from './ecrans/EcranVisaObtenu'
import EcranDocuments from './ecrans/EcranDocuments'
import EcranKana from './ecrans/EcranKana'
import EcranKanaDuJour from './ecrans/EcranKanaDuJour'
import EcranLogement from './ecrans/EcranLogement'
import EcranTravail from './ecrans/EcranTravail'
import EcranRirekisho from './ecrans/EcranRirekisho'
import EcranUrgences from './ecrans/EcranUrgences'
import EcranViePratique from './ecrans/EcranViePratique'
import EcranReglages from './ecrans/EcranReglages'
import EcranTableau from './ecrans/EcranTableau'
import EcranTheme from './ecrans/EcranTheme'
import EcranVocabulaire from './ecrans/EcranVocabulaire'
import EcranFlashcards from './ecrans/EcranFlashcards'
import EcranProgression from './ecrans/EcranProgression'

function choisirEcran(ecran: Ecran): ReactNode {
  switch (ecran) {
    case 'apprendre':
      return <EcranApprendre />
    case 'kana':
      return <EcranKana />
    case 'tableau':
      return <EcranTableau />
    case 'jour':
      return <EcranKanaDuJour />
    case 'reglages':
      return <EcranReglages />
    case 'depart':
      return <EcranAvantDepart />
    case 'documents':
      return (
        <EcranDocuments
          titre={t('Visa et documents', 'Visa and documents')}
          retour="depart"
          ids={['visa']}
        />
      )
    case 'carte':
      return (
        <EcranDocuments
          titre={t('Carte de résident', 'Residence card')}
          retour="accueil"
          ids={['zairyu']}
        />
      )
    case 'assurance':
      return <EcranAssurance />
    case 'arrivee':
      return <EcranArrivee />
    case 'compte':
      return <EcranCompte />
    case 'vocabulaire':
      return <EcranVocabulaire source="vocabulaire" />
    case 'theme':
      return <EcranTheme source="vocabulaire" />
    case 'phrases':
      return <EcranVocabulaire source="phrases" />
    case 'situation':
      return <EcranTheme source="phrases" />
    case 'flashcards':
      return <EcranFlashcards />
    case 'progression':
      return <EcranProgression />
    case 'connaissances':
      return <EcranConnaissances />
    case 'eligibilite':
      return <EcranEligibilite />
    case 'preparer-dossier':
      return <EcranPreparerDossier />
    case 'rendez-vous':
      return <EcranRendezVous />
    case 'deposer-dossier':
      return <EcranDeposerDossier />
    case 'visa-obtenu':
      return <EcranVisaObtenu />
    case 'pratique':
      return <EcranViePratique />
    case 'urgences':
      return <EcranUrgences />
    case 'rirekisho':
      return <EcranRirekisho />
    case 'travail':
      return <EcranTravail />
    case 'logement':
      return <EcranLogement />
    case 'voyage':
      return <EcranVoyage />
    case 'mon-visa':
      return <EcranMonVisa />
    case 'visa-travail':
      return <EcranVisaTravail />
    case 'visa-conjoint':
      return <EcranVisaConjoint />
    case 'etudes':
      return <EcranEtudes />
    case 'proximite':
      return <EcranProximite />
    case 'explorer':
      return <EcranExplorer />
    case 'itineraire':
      return <EcranItineraire />
    default:
      return <EcranAccueil />
  }
}

export default function App() {
  const ecran = useEcran()
  const ecranLarge = useEcranLarge()
  const [questionnaireFait, setQuestionnaireFait] = useState(() => lireProfil() !== null)
  // Augmente quand la synchro apporte des données d'un autre appareil : l'écran se réaffiche.
  const [version, setVersion] = useState(0)
  // Appli ouverte par un lien reçu par e-mail (vérification de l'adresse, mot de passe oublié)
  const [lienEmail, setLienEmail] = useState(lireLienEmail)

  useEffect(() => {
    const quandDonneesRecues = () => {
      relireLangue() // la langue a pu changer sur un autre appareil
      setVersion((v) => v + 1)
      if (lireProfil() !== null) setQuestionnaireFait(true) // profil récupéré du compte
    }
    // Nouvelle langue choisie : tout l'écran se réaffiche dans cette langue
    const quandLangueChange = () => setVersion((v) => v + 1)
    window.addEventListener(EVENEMENT_DONNEES_RECUES, quandDonneesRecues)
    window.addEventListener(EVENEMENT_LANGUE, quandLangueChange)
    return () => {
      window.removeEventListener(EVENEMENT_DONNEES_RECUES, quandDonneesRecues)
      window.removeEventListener(EVENEMENT_LANGUE, quandLangueChange)
    }
  }, [])

  if (lienEmail) {
    return (
      <EcranLienEmail
        lien={lienEmail}
        onFini={(vers) => {
          // On enlève le code de l'adresse (il ne sert qu'une fois), puis on ouvre l'écran voulu
          history.replaceState(null, '', window.location.pathname + lienVers(vers))
          window.dispatchEvent(new Event(EVENEMENT_NAVIGATION))
          setLienEmail(null)
        }}
      />
    )
  }

  if (!questionnaireFait) {
    // Avant le questionnaire, on peut quand même se connecter à un compte existant.
    if (ecran === 'compte') return <EcranCompte bienvenue key={version} />
    return <EcranBienvenue onTermine={() => setQuestionnaireFait(true)} key={version} />
  }

  // « key » change avec l'écran : React recrée l'écran (il repart de zéro).
  // Le Fragment avec « version » réaffiche l'écran quand des données arrivent d'un autre appareil.
  // Pas d'animation entre les écrans : sur iPhone, elle faisait de petits flashs noirs
  // (l'iPhone ne dessinait plus rien pendant quelques images à la fin du glissement).
  const page = (
    <div key={ecran}>
      <Fragment key={version}>{choisirEcran(ecran)}</Fragment>
    </div>
  )

  // Sur ordinateur : menu vertical à gauche, l'écran ouvert à droite. Sur téléphone : inchangé.
  if (!ecranLarge) return page
  return (
    <div className="pc">
      <MenuPC ecran={ecran} key={version} />
      <div className="pc-zone">{page}</div>
    </div>
  )
}
