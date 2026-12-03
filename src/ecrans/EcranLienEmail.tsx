// Écran ouvert par un lien reçu par e-mail (envoyé par Firebase) :
//   ...PVT-Japan-Helper/?mode=verifyEmail&oobCode=XXXX    -> confirmer son adresse e-mail
//   ...PVT-Japan-Helper/?mode=resetPassword&oobCode=XXXX  -> choisir un nouveau mot de passe
// « oobCode » est un code secret à usage unique, créé par Firebase.
// Pour que les e-mails pointent ici, la console Firebase doit avoir comme « URL d'action »
// l'adresse de l'appli (Authentication → Modèles → modifier un modèle → « Personnaliser l'URL d'action »).

import { IconCircleCheck, IconCircleX, IconLock } from '@tabler/icons-react'
import { useEffect, useState, type FormEvent } from 'react'
import {
  appliquerLienVerification,
  changerMotDePasse,
  lireLienMotDePasse,
  messageErreur,
} from '../compte/compte'
import { t } from '../langue'
import type { Ecran } from '../navigation'
import { motDePasseValide } from '../compte/motDePasse'
import ReglesMotDePasse from '../composants/ReglesMotDePasse'

export type LienEmail = { mode: string; code: string }

// Lit le lien dans l'adresse (null si l'appli a été ouverte normalement)
export function lireLienEmail(): LienEmail | null {
  const p = new URLSearchParams(window.location.search)
  const mode = p.get('mode')
  const code = p.get('oobCode')
  return mode && code ? { mode, code } : null
}

// Un code ne sert qu'une fois : on garde la promesse pour ne pas l'utiliser deux fois
// (React lance les effets deux fois en mode développement).
const verifications = new Map<string, Promise<void>>()

type Etat =
  | { etape: 'chargement' }
  | { etape: 'formulaire'; email: string }
  | { etape: 'fait' }
  | { etape: 'erreur'; message: string }

export default function EcranLienEmail({
  lien,
  onFini,
}: {
  lien: LienEmail
  onFini: (vers: Ecran) => void
}) {
  const [etat, setEtat] = useState<Etat>({ etape: 'chargement' })

  useEffect(() => {
    let annule = false
    const erreur = (e: unknown) =>
      !annule &&
      setEtat({
        etape: 'erreur',
        message:
          messageErreur(e) ?? t("Ça n'a pas marché. Réessaie.", "That didn't work. Try again."),
      })

    if (lien.mode === 'verifyEmail') {
      let p = verifications.get(lien.code)
      if (!p) {
        p = appliquerLienVerification(lien.code)
        verifications.set(lien.code, p)
      }
      p.then(() => !annule && setEtat({ etape: 'fait' })).catch(erreur)
    } else if (lien.mode === 'resetPassword') {
      lireLienMotDePasse(lien.code)
        .then((email) => !annule && setEtat({ etape: 'formulaire', email }))
        .catch(erreur)
    } else {
      setEtat({
        etape: 'erreur',
        message: t(
          "Ce lien n'est pas pris en charge par l'appli.",
          "This link isn't supported by the app.",
        ),
      })
    }
    return () => {
      annule = true
    }
  }, [lien])

  const motDePasse = lien.mode === 'resetPassword'

  return (
    <>
      <header className="entete-bloc">
        <div className="entete">
          <h1 className="entete-titre">
            {motDePasse
              ? t('Nouveau mot de passe', 'New password')
              : t('Vérification de ton e-mail', 'E-mail verification')}
          </h1>
        </div>
      </header>
      <main className="contenu">
        <section className="lien-email" role="status" aria-live="polite">
          {etat.etape === 'chargement' && (
            <>
              <div className="chargement-rond" aria-hidden="true" />
              <p>{t('Vérification en cours…', 'Checking…')}</p>
            </>
          )}

          {etat.etape === 'formulaire' && (
            <NouveauMotDePasse
              code={lien.code}
              email={etat.email}
              onFait={() => setEtat({ etape: 'fait' })}
            />
          )}

          {etat.etape === 'fait' && (
            <>
              <IconCircleCheck
                className="compte-cree-icone"
                size={64}
                stroke={1.8}
                aria-hidden="true"
              />
              <h2 className="lien-email-titre">
                {motDePasse
                  ? t('Mot de passe changé !', 'Password changed!')
                  : t("C'est bon, ton e-mail est vérifié !", 'All good, your e-mail is verified!')}
              </h2>
              <p>
                {motDePasse
                  ? t(
                      'Tu peux maintenant te connecter avec ton nouveau mot de passe.',
                      'You can now sign in with your new password.',
                    )
                  : t(
                      "La sauvegarde en ligne de ta progression est activée. Si l'appli est ouverte sur un autre appareil, elle le verra toute seule.",
                      'Online saving of your progress is on. If the app is open on another device, it will notice by itself.',
                    )}
              </p>
              <button
                type="button"
                className="bouton bouton-large"
                onClick={() => onFini(motDePasse ? 'compte' : 'accueil')}
              >
                {motDePasse
                  ? t('Me connecter', 'Sign in')
                  : t("Accéder à l'application", 'Go to the app')}
              </button>
            </>
          )}

          {etat.etape === 'erreur' && (
            <>
              <IconCircleX size={64} stroke={1.8} aria-hidden="true" />
              <h2 className="lien-email-titre">{t('Lien non valable', 'Invalid link')}</h2>
              <p>{etat.message}</p>
              <p className="astuce">
                {motDePasse
                  ? t(
                      'Tu peux redemander un e-mail avec « Mot de passe oublié ? » dans Mon compte.',
                      'You can ask for a new e-mail with “Forgot password?” in My account.',
                    )
                  : t(
                      "Tu peux renvoyer l'e-mail de vérification depuis Mon compte. Si ton adresse est déjà vérifiée, tout est bon.",
                      'You can send the verification e-mail again from My account. If your address is already verified, all is good.',
                    )}
              </p>
              <button
                type="button"
                className="bouton bouton-large"
                onClick={() => onFini('compte')}
              >
                {t('Aller à Mon compte', 'Go to My account')}
              </button>
            </>
          )}
        </section>
      </main>
    </>
  )
}

function NouveauMotDePasse({
  code,
  email,
  onFait,
}: {
  code: string
  email: string
  onFait: () => void
}) {
  const [nouveau, setNouveau] = useState('')
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)

  async function valider(e: FormEvent) {
    e.preventDefault()
    setErreur(null)
    if (!motDePasseValide(nouveau)) {
      setErreur(
        t(
          'Ton mot de passe ne respecte pas encore toutes les règles : regarde la liste sous le champ.',
          "Your password doesn't meet all the rules yet: see the list under the field.",
        ),
      )
      return
    }
    setEnCours(true)
    try {
      await changerMotDePasse(code, nouveau)
      onFait()
    } catch (err) {
      setErreur(messageErreur(err))
      setEnCours(false)
    }
  }

  return (
    <>
      <IconLock size={48} stroke={1.6} aria-hidden="true" />
      <p>
        {t('Choisis un nouveau mot de passe pour', 'Choose a new password for')}{' '}
        <strong>{email}</strong>
      </p>
      <form className="formulaire-compte" onSubmit={valider} noValidate>
        {/* Champ e-mail caché : aide le gestionnaire de mots de passe du téléphone */}
        <input type="email" value={email} autoComplete="username" readOnly hidden />
        <label className="champ-doc">
          <span className="champ-doc-libelle">{t('Nouveau mot de passe', 'New password')}</span>
          <input
            className="champ-texte"
            type="password"
            autoComplete="new-password"
            value={nouveau}
            onChange={(e) => setNouveau(e.target.value)}
            aria-describedby="regles-mdp-nouveau"
          />
          <ReglesMotDePasse motDePasse={nouveau} id="regles-mdp-nouveau" />
        </label>
        {erreur && (
          <p className="erreur" role="alert">
            {erreur}
          </p>
        )}
        <button type="submit" className="bouton bouton-large" disabled={enCours}>
          {t('Enregistrer le mot de passe', 'Save the password')}
        </button>
      </form>
    </>
  )
}
