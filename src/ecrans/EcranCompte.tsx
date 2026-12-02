// Mon compte : se connecter (Google ou e-mail + mot de passe), voir qui est connecté, se déconnecter.
// Le compte est facultatif. Il servira à retrouver sa progression sur tous ses appareils.

import { IconBrandGoogleFilled, IconUserCircle } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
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

function CeQuiEstEnLigne() {
  return (
    <div className="info-compte">
      <p>
        <strong>Avec un compte</strong>, tu retrouveras ta progression (kana, démarches cochées,
        date de départ) sur tous tes appareils. La synchro arrive bientôt.
      </p>
      <p>
        <strong>Tes documents</strong> (visa, carte de résident, photos) restent uniquement sur ce
        téléphone : ils ne sont jamais envoyés en ligne.
      </p>
    </div>
  )
}

export default function EcranCompte() {
  const etat = useCompte()
  const pseudo = lireProfil()?.pseudo

  return (
    <>
      <EnTete titre="Mon compte" retour="reglages" />
      <main className="contenu">
        {etat.statut === 'chargement' && <p className="intro">Chargement…</p>}

        {etat.statut === 'indisponible' && (
          <p className="erreur" role="alert">
            Impossible de joindre le service de comptes. Vérifie ta connexion internet, puis
            rouvre cet écran. L'appli, elle, marche toujours hors ligne.
          </p>
        )}

        {etat.statut === 'deconnecte' && (
          <>
            <p className="intro">
              Le compte est facultatif : sans compte, tout reste sur ce téléphone et marche hors
              ligne.
            </p>
            <Connexion />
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
                <IconUserCircle className="fiche-compte-photo" size={56} stroke={1.5} aria-hidden="true" />
              )}
              <div className="fiche-compte-texte">
                <span className="fiche-compte-titre">Connecté</span>
                {/* On affiche le pseudo choisi dans l'appli, pas le nom du compte Google. */}
                {pseudo ? (
                  <span className="fiche-compte-nom">{pseudo}</span>
                ) : (
                  <a className="fiche-compte-lien" href={lienVers('reglages')}>
                    Choisir un pseudo
                  </a>
                )}
                <span className="fiche-compte-email">{etat.utilisateur.email}</span>
              </div>
            </div>
            <CeQuiEstEnLigne />
            <BoutonDeconnexion />
          </>
        )}
      </main>
    </>
  )
}

function BoutonDeconnexion() {
  const [enCours, setEnCours] = useState(false)
  return (
    <button
      type="button"
      className="bouton bouton-secondaire bouton-large"
      disabled={enCours}
      onClick={async () => {
        setEnCours(true)
        try {
          await deconnecter()
        } finally {
          setEnCours(false)
        }
      }}
    >
      Se déconnecter
    </button>
  )
}

function Connexion() {
  const [mode, setMode] = useState<'connexion' | 'creation'>('connexion')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [enCours, setEnCours] = useState(false)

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
    if (mode === 'creation') lancer(() => creerCompteEmail(email, motDePasse))
    else lancer(() => connecterAvecEmail(email, motDePasse))
  }

  function motDePasseOublie() {
    if (!email.trim()) {
      setInfo(null)
      setErreur("Écris d'abord ton adresse e-mail, puis appuie à nouveau sur « Mot de passe oublié ».")
      return
    }
    lancer(
      () => envoyerMotDePasseOublie(email),
      `Si un compte existe pour ${email.trim()}, un e-mail pour changer le mot de passe vient d'être envoyé. Regarde aussi dans les spams.`,
    )
  }

  return (
    <div className="connexion">
      <button
        type="button"
        className="bouton bouton-large bouton-google"
        disabled={enCours}
        onClick={() => lancer(connecterAvecGoogle)}
      >
        <IconBrandGoogleFilled size={22} aria-hidden="true" />
        Continuer avec Google
      </button>

      <div className="separateur" aria-hidden="true">
        <span>ou avec ton e-mail</span>
      </div>

      <div className="choix-segment choix-segment-large" role="group" aria-label="Type de connexion">
        <button
          type="button"
          className={`segment ${mode === 'connexion' ? 'segment-actif' : ''}`}
          aria-pressed={mode === 'connexion'}
          onClick={() => setMode('connexion')}
        >
          Déjà inscrit
        </button>
        <button
          type="button"
          className={`segment ${mode === 'creation' ? 'segment-actif' : ''}`}
          aria-pressed={mode === 'creation'}
          onClick={() => setMode('creation')}
        >
          Nouveau compte
        </button>
      </div>

      <form className="formulaire-compte" onSubmit={valider} noValidate>
        <label className="champ-doc">
          <span className="champ-doc-libelle">Adresse e-mail</span>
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
          <span className="champ-doc-libelle">Mot de passe</span>
          {mode === 'creation' && <span className="champ-doc-aide">Au moins 6 caractères.</span>}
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
          {mode === 'creation' ? 'Créer mon compte' : 'Se connecter'}
        </button>
        {mode === 'connexion' && (
          <button type="button" className="bouton-texte" disabled={enCours} onClick={motDePasseOublie}>
            Mot de passe oublié ?
          </button>
        )}
      </form>
    </div>
  )
}
