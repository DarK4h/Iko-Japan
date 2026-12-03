// Mon compte : se connecter (Google ou e-mail + mot de passe), voir qui est connecté, se déconnecter.
// Le compte est facultatif. Il servira à retrouver sa progression sur tous ses appareils.

import {
  IconBrandGoogleFilled,
  IconCircleCheck,
  IconCloudCheck,
  IconCloudUp,
  IconUserCircle,
} from '@tabler/icons-react'
import { useEffect, useState, type FormEvent } from 'react'
import EnTete from '../composants/EnTete'
import {
  connecterAvecEmail,
  connecterAvecGoogle,
  creerCompteEmail,
  deconnecter,
  envoyerMotDePasseOublie,
  messageErreur,
  useCompte,
} from '../compte/compte'
import { lienVers } from '../navigation'
import { lireProfil } from '../profil'
import {
  EVENEMENT_ETAT,
  envoyerAvantDeconnexion,
  lireEtatSynchro,
  synchroniserMaintenant,
} from '../compte/synchro'
import { effacerCeTelephone } from '../effacer'
import { EVENEMENT_MODIFICATION } from '../compte/modifications'
import { langue, localeDates, t } from '../langue'

function CeQuiEstEnLigne() {
  return (
    <div className="info-compte">
      {langue() === 'en' ? (
        <>
          <p>
            <strong>With an account</strong>, all your progress (kana, flashcards, day streak,
            ticked steps, Working Holiday application, nickname, departure date) is saved online:
            sign in with the same account on another device to get it back.
          </p>
          <p>
            <strong>Without an account</strong>, the app works too, but your progress stays only on
            this device: no sync between your phone, tablet or computer, and everything is lost if
            you change phones. The account is optional, but much more practical.
          </p>
          <p>
            <strong>Your documents</strong> (visa, residence card, photos) stay only on this phone:
            they are never sent online.
          </p>
        </>
      ) : (
        <>
          <p>
            <strong>Avec un compte</strong>, toute ta progression (kana, flashcards, série de jours,
            démarches cochées, dossier PVT, pseudo, date de départ) est sauvegardée en ligne :
            connecte-toi avec le même compte sur un autre appareil pour la retrouver.
          </p>
          <p>
            <strong>Sans compte</strong>, l'appli marche aussi, mais ta progression reste uniquement
            sur cet appareil : aucune synchro entre ton téléphone, ta tablette ou ton ordinateur, et
            tout est perdu si tu changes de téléphone. Le compte reste facultatif, mais c'est bien
            plus pratique.
          </p>
          <p>
            <strong>Tes documents</strong> (visa, carte de résident, photos) restent uniquement sur
            ce téléphone : ils ne sont jamais envoyés en ligne.
          </p>
        </>
      )}
    </div>
  )
}

// Écran de chargement en cours. Gardé aussi hors de l'écran : à la connexion depuis le tout
// premier écran, l'appli recrée l'écran Compte quand la progression arrive, et il doit
// réafficher le chargement jusqu'au rechargement.
let chargementEnCours: string | null = null

// « bienvenue » : ouvert depuis le tout premier écran, avant le questionnaire.
export default function EcranCompte({ bienvenue = false }: { bienvenue?: boolean }) {
  const etat = useCompte()
  const pseudo = lireProfil()?.pseudo
  // true juste après la création du compte : on affiche la carte « Compte créé ! ».
  const [compteCree, setCompteCree] = useState(false)
  // Texte de l'écran de chargement (connexion, déconnexion). Gardé ici, dans l'écran entier :
  // le bouton qui l'affiche disparaît dès que l'état du compte change.
  const [chargement, setChargementEcran] = useState<string | null>(() => chargementEnCours)
  function setChargement(texte: string | null) {
    chargementEnCours = texte
    setChargementEcran(texte)
  }

  return (
    <>
      {chargement && <Chargement texte={chargement} />}
      {compteCree && etat.statut === 'connecte' && (
        <CompteCree email={etat.utilisateur.email} bienvenue={bienvenue} />
      )}
      <EnTete titre={t('Mon compte', 'My account')} retour={bienvenue ? 'accueil' : 'reglages'} />
      <main className="contenu">
        {etat.statut === 'chargement' && <p className="intro">{t('Chargement…', 'Loading…')}</p>}

        {etat.statut === 'indisponible' && (
          <p className="erreur" role="alert">
            {t(
              "Impossible de joindre le service de comptes. Vérifie ta connexion internet, puis rouvre cet écran. L'appli, elle, marche toujours hors ligne.",
              "Can't reach the account service. Check your internet connection, then reopen this screen. The app itself still works offline.",
            )}
          </p>
        )}

        {etat.statut === 'deconnecte' && (
          <>
            <p className="intro">
              {t(
                'Le compte est facultatif : sans compte, tout reste sur ce téléphone et marche hors ligne.',
                'The account is optional: without one, everything stays on this phone and works offline.',
              )}
            </p>
            <Connexion onCompteCree={() => setCompteCree(true)} onChargement={setChargement} />
            <CeQuiEstEnLigne />
          </>
        )}

        {etat.statut === 'connecte' && (
          <>
            <div className="fiche-compte">
              {etat.utilisateur.photoURL ? (
                <img
                  className="fiche-compte-photo"
                  src={etat.utilisateur.photoURL}
                  alt=""
                  referrerPolicy="no-referrer"
                />
              ) : (
                <IconUserCircle
                  className="fiche-compte-photo"
                  size={56}
                  stroke={1.5}
                  aria-hidden="true"
                />
              )}
              <div className="fiche-compte-texte">
                <span className="fiche-compte-titre">{t('Connecté', 'Signed in')}</span>
                {/* On affiche le pseudo choisi dans l'appli, pas le nom du compte Google. */}
                {pseudo ? (
                  <span className="fiche-compte-nom">{pseudo}</span>
                ) : (
                  <a className="fiche-compte-lien" href={lienVers('reglages')}>
                    {t('Choisir un pseudo', 'Choose a nickname')}
                  </a>
                )}
                <span className="fiche-compte-email">{etat.utilisateur.email}</span>
              </div>
            </div>
            {bienvenue ? (
              <a className="bouton bouton-large" href={lienVers('accueil')}>
                {t('Continuer', 'Continue')}
              </a>
            ) : (
              <EtatSynchro />
            )}
            <CeQuiEstEnLigne />
            <BoutonDeconnexion onChargement={setChargement} />
          </>
        )}
      </main>
    </>
  )
}

// Juste après la création du compte : un balayage de gauche à droite, puis une carte
// au milieu de l'écran pour bien montrer que c'est fait.
function CompteCree({ email, bienvenue }: { email: string | null; bienvenue: boolean }) {
  return (
    <div
      className="compte-cree"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compte-cree-titre"
    >
      <div className="compte-cree-balayage" aria-hidden="true" />
      <div className="compte-cree-carte">
        <IconCircleCheck className="compte-cree-icone" size={64} stroke={1.8} aria-hidden="true" />
        <h2 id="compte-cree-titre" className="compte-cree-titre">
          {t('Compte créé !', 'Account created!')}
        </h2>
        {email && <p className="compte-cree-email">{email}</p>}
        <p>
          {bienvenue
            ? t(
                'Ta progression sera sauvegardée en ligne. Encore quatre petites questions, et c’est parti !',
                'Your progress will be saved online. Just four quick questions, and off you go!',
              )
            : t(
                'Ta progression est maintenant sauvegardée en ligne, sur tous tes appareils.',
                'Your progress is now saved online, on all your devices.',
              )}
        </p>
        <a className="bouton bouton-large" href={lienVers('accueil')} autoFocus>
          {t("Accéder à l'application", 'Go to the app')}
        </a>
      </div>
    </div>
  )
}

// « Sauvegardé en ligne à 14 h 32 » ou « En attente de réseau… »
function EtatSynchro() {
  const [etat, setEtat] = useState(lireEtatSynchro)

  useEffect(() => {
    const relire = () => setEtat(lireEtatSynchro())
    const evenements = [EVENEMENT_ETAT, EVENEMENT_MODIFICATION, 'online', 'offline']
    for (const e of evenements) window.addEventListener(e, relire)
    return () => {
      for (const e of evenements) window.removeEventListener(e, relire)
    }
  }, [])

  if (etat.statut === 'a-envoyer') {
    return (
      <p className="etat-synchro" role="status">
        <IconCloudUp size={22} aria-hidden="true" />
        {etat.horsLigne
          ? t(
              'Pas de réseau : tes changements seront envoyés dès que tu seras connecté à internet.',
              'No network: your changes will be sent as soon as you are back online.',
            )
          : t('Sauvegarde en ligne en cours…', 'Saving online…')}
      </p>
    )
  }
  return (
    <p className="etat-synchro" role="status">
      <IconCloudCheck size={22} aria-hidden="true" />
      {etat.derniere
        ? t('Progression sauvegardée en ligne', 'Progress saved online') +
          ` (${etat.derniere.toLocaleString(localeDates(), {
            day: 'numeric',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit',
          })}).`
        : t('Progression sauvegardée en ligne.', 'Progress saved online.')}
    </p>
  )
}

// Écran de chargement plein écran (connexion, déconnexion)
function Chargement({ texte }: { texte: string }) {
  return (
    <div className="chargement" role="status" aria-live="polite">
      <div className="chargement-rond" aria-hidden="true" />
      <p>{texte}</p>
    </div>
  )
}

// Recharge l'appli sur l'accueil, après au moins ~1 s d'écran de chargement
async function rechargerApres(debut: number) {
  const reste = 1000 - (Date.now() - debut)
  if (reste > 0) await new Promise((r) => setTimeout(r, reste))
  history.replaceState(null, '', lienVers('accueil'))
  window.location.reload()
}

// Se déconnecter : on envoie d'abord ce qui reste, puis on efface la progression de cet
// appareil (elle est en ligne) et l'appli repart comme au premier jour.
// Les documents (visa, carte de résident, photos), jamais envoyés en ligne, restent ici.
function BoutonDeconnexion({ onChargement }: { onChargement: (t: string | null) => void }) {
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)

  async function seDeconnecter() {
    const debut = Date.now()
    setErreur(null)
    setEnCours(true)
    onChargement(t('Déconnexion…', 'Signing out…'))
    try {
      if (!(await envoyerAvantDeconnexion())) {
        onChargement(null)
        setErreur(
          t(
            'Tes derniers changements ne sont pas encore sauvegardés en ligne. Vérifie ta connexion internet, puis réessaie (sinon ils seraient perdus).',
            'Your latest changes are not saved online yet. Check your internet connection, then try again (otherwise they would be lost).',
          ),
        )
        setEnCours(false)
        return
      }
      await deconnecter()
      const reste = 1000 - (Date.now() - debut)
      if (reste > 0) await new Promise((r) => setTimeout(r, reste))
      await effacerCeTelephone(false) // recharge l'appli
    } catch (e) {
      onChargement(null)
      setErreur(
        messageErreur(e) ??
          t('La déconnexion a échoué. Réessaie.', 'Signing out failed. Try again.'),
      )
      setEnCours(false)
    }
  }

  return (
    <>
      {erreur && (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      )}
      <button
        type="button"
        className="bouton bouton-secondaire bouton-large"
        disabled={enCours}
        onClick={seDeconnecter}
      >
        {t('Se déconnecter', 'Sign out')}
      </button>
    </>
  )
}

function Connexion({
  onCompteCree,
  onChargement,
}: {
  onCompteCree: () => void
  onChargement: (t: string | null) => void
}) {
  const [mode, setMode] = useState<'connexion' | 'creation'>('connexion')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [enCours, setEnCours] = useState(false)

  // Connecté à un compte existant : écran de chargement le temps de récupérer la
  // progression du compte, puis l'appli se recharge pour tout afficher à jour.
  async function apresConnexion() {
    const debut = Date.now()
    onChargement(t('Connexion… on récupère ta progression', 'Signing in… getting your progress'))
    await synchroniserMaintenant()
    await rechargerApres(debut)
  }

  // Lance une action (connexion…) en gérant le bouton grisé et les messages.
  async function lancer(action: () => Promise<void>, messageOk?: string) {
    setErreur(null)
    setInfo(null)
    setEnCours(true)
    try {
      await action()
      if (messageOk) setInfo(messageOk)
    } catch (e) {
      setErreur(messageErreur(e))
    } finally {
      setEnCours(false)
    }
  }

  function valider(e: FormEvent) {
    e.preventDefault()
    if (mode === 'creation')
      lancer(async () => {
        await creerCompteEmail(email, motDePasse)
        onCompteCree()
      })
    else
      lancer(async () => {
        await connecterAvecEmail(email, motDePasse)
        await apresConnexion()
      })
  }

  function motDePasseOublie() {
    if (!email.trim()) {
      setInfo(null)
      setErreur(
        t(
          "Écris d'abord ton adresse e-mail, puis appuie à nouveau sur « Mot de passe oublié ».",
          'First enter your e-mail address, then tap “Forgot password?” again.',
        ),
      )
      return
    }
    lancer(
      () => envoyerMotDePasseOublie(email),
      t(
        `Si un compte existe pour ${email.trim()}, un e-mail pour changer le mot de passe vient d'être envoyé. Regarde aussi dans les spams.`,
        `If an account exists for ${email.trim()}, an e-mail to reset the password has just been sent. Check your spam too.`,
      ),
    )
  }

  return (
    <div className="connexion">
      <button
        type="button"
        className="bouton bouton-large bouton-google"
        disabled={enCours}
        onClick={() =>
          lancer(async () => {
            if (await connecterAvecGoogle())
              onCompteCree() // nouveau compte Google
            else await apresConnexion()
          })
        }
      >
        <IconBrandGoogleFilled size={22} aria-hidden="true" />
        {t('Continuer avec Google', 'Continue with Google')}
      </button>

      <div className="separateur" aria-hidden="true">
        <span>{t('ou avec ton e-mail', 'or with your e-mail')}</span>
      </div>

      <div
        className="choix-segment choix-segment-large"
        role="group"
        aria-label={t('Type de connexion', 'Sign-in type')}
      >
        <button
          type="button"
          className={`segment ${mode === 'connexion' ? 'segment-actif' : ''}`}
          aria-pressed={mode === 'connexion'}
          onClick={() => setMode('connexion')}
        >
          {t('Déjà inscrit', 'I have an account')}
        </button>
        <button
          type="button"
          className={`segment ${mode === 'creation' ? 'segment-actif' : ''}`}
          aria-pressed={mode === 'creation'}
          onClick={() => setMode('creation')}
        >
          {t('Nouveau compte', 'New account')}
        </button>
      </div>

      <form className="formulaire-compte" onSubmit={valider} noValidate>
        <label className="champ-doc">
          <span className="champ-doc-libelle">{t('Adresse e-mail', 'E-mail address')}</span>
          <input
            className="champ-texte"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="champ-doc">
          <span className="champ-doc-libelle">{t('Mot de passe', 'Password')}</span>
          {mode === 'creation' && (
            <span className="champ-doc-aide">
              {t('Au moins 6 caractères.', 'At least 6 characters.')}
            </span>
          )}
          <input
            className="champ-texte"
            type="password"
            autoComplete={mode === 'creation' ? 'new-password' : 'current-password'}
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
          />
        </label>

        {erreur && (
          <p className="erreur" role="alert">
            {erreur}
          </p>
        )}
        {info && (
          <p className="info-ok" role="status">
            {info}
          </p>
        )}

        <button type="submit" className="bouton bouton-large" disabled={enCours}>
          {mode === 'creation'
            ? t('Créer mon compte', 'Create my account')
            : t('Se connecter', 'Sign in')}
        </button>
        {mode === 'connexion' && (
          <button
            type="button"
            className="bouton-texte"
            disabled={enCours}
            onClick={motDePasseOublie}
          >
            {t('Mot de passe oublié ?', 'Forgot password?')}
          </button>
        )}
      </form>
    </div>
  )
}
