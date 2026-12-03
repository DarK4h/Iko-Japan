// En bas des réglages : remettre sa progression à zéro, supprimer son compte,
// ou (sans compte) tout effacer de ce téléphone. Toujours avec une confirmation.

import { IconAlertTriangle, IconRefresh, IconTrash } from '@tabler/icons-react'
import { useState, type ReactNode } from 'react'
import {
  compteAvecMotDePasse,
  estVerifie,
  etaitConnecte,
  messageErreur,
  supprimerCompte,
  useCompte,
} from '../compte/compte'
import { remettreProgressionAZero, supprimerDonneesEnLigne } from '../compte/synchro'
import { effacerCeTelephone } from '../effacer'
import { langue, t } from '../langue'

// Le mot à taper pour confirmer, dans la langue de l'appli
const motATaper = () => t('SUPPRIMER', 'DELETE')

type Fenetre = 'remise' | 'compte' | 'telephone' | null

export default function ZoneDangereuse() {
  const etat = useCompte()
  const [fenetre, setFenetre] = useState<Fenetre>(null)
  const [fait, setFait] = useState(false)

  const connecte = etat.statut === 'connecte'
  // Sans compte : seulement si on est sûr que personne n'est connecté.
  const sansCompte =
    etat.statut === 'deconnecte' || (etat.statut === 'indisponible' && !etaitConnecte())

  return (
    <section className="zone-danger" aria-labelledby="zone-danger-titre">
      <h2 id="zone-danger-titre" className="zone-danger-titre">
        <IconAlertTriangle size={22} aria-hidden="true" /> {t('Zone dangereuse', 'Danger zone')}
      </h2>

      <button
        type="button"
        className="bouton bouton-large bouton-danger-plein"
        onClick={() => {
          setFait(false)
          setFenetre('remise')
        }}
      >
        <IconRefresh size={20} aria-hidden="true" />{' '}
        {t('Remettre ma progression à zéro', 'Reset my progress')}
      </button>
      {fait && (
        <p className="info-ok" role="status">
          {t(
            "C'est fait : ta progression est repartie de zéro.",
            'Done: your progress has been reset.',
          )}
        </p>
      )}

      {connecte && (
        <button
          type="button"
          className="bouton bouton-large bouton-danger-plein"
          onClick={() => setFenetre('compte')}
        >
          <IconTrash size={20} aria-hidden="true" />{' '}
          {t('Supprimer mon compte', 'Delete my account')}
        </button>
      )}
      {sansCompte && (
        <button
          type="button"
          className="bouton bouton-large bouton-danger-plein"
          onClick={() => setFenetre('telephone')}
        >
          <IconTrash size={20} aria-hidden="true" />{' '}
          {t('Tout effacer de ce téléphone', 'Erase everything from this phone')}
        </button>
      )}

      {fenetre === 'remise' && (
        <ConfirmerRemise
          avecCompte={connecte && estVerifie(etat.utilisateur)}
          onFermer={() => setFenetre(null)}
          onFait={() => {
            setFenetre(null)
            setFait(true)
          }}
        />
      )}
      {fenetre === 'compte' && connecte && (
        <ConfirmerSuppression
          motDePasse={compteAvecMotDePasse(etat.utilisateur)}
          onFermer={() => setFenetre(null)}
        />
      )}
      {fenetre === 'telephone' && <ConfirmerSuppression onFermer={() => setFenetre(null)} />}
    </section>
  )
}

// Fenêtre au milieu de l'écran, fond assombri.
function Fenetre({
  titre,
  children,
  onFermer,
}: {
  titre: string
  children: ReactNode
  onFermer: () => void
}) {
  return (
    <div
      className="modale"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modale-titre"
      onKeyDown={(e) => e.key === 'Escape' && onFermer()}
    >
      <div className="modale-carte">
        <h2 id="modale-titre" className="modale-titre">
          {titre}
        </h2>
        {children}
      </div>
    </div>
  )
}

function ConfirmerRemise({
  avecCompte,
  onFermer,
  onFait,
}: {
  avecCompte: boolean
  onFermer: () => void
  onFait: () => void
}) {
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)

  async function confirmer() {
    setEnCours(true)
    setErreur(null)
    try {
      await remettreProgressionAZero(avecCompte)
      onFait()
    } catch (e) {
      setErreur(messageErreur(e))
      setEnCours(false)
    }
  }

  return (
    <Fenetre
      titre={t('Remettre ta progression à zéro ?', 'Reset your progress?')}
      onFermer={onFermer}
    >
      <p>{t('Ça efface :', 'This erases:')}</p>
      {langue() === 'en' ? (
        <ul className="modale-liste">
          <li>learned kana and reviews;</li>
          <li>vocabulary flashcards;</li>
          <li>your day streak;</li>
          <li>the ticked paperwork steps;</li>
          <li>the eligibility and ticked documents of the Working Holiday application.</li>
        </ul>
      ) : (
        <ul className="modale-liste">
          <li>les kana appris et les révisions ;</li>
          <li>les flashcards du vocabulaire ;</li>
          <li>ta série de jours ;</li>
          <li>les démarches cochées « À l'arrivée » ;</li>
          <li>l'éligibilité et les papiers cochés du dossier PVT.</li>
        </ul>
      )}
      <p>
        {langue() === 'en'
          ? `Your profile (nickname, departure date…)${avecCompte ? ', your account' : ''} and your documents are kept.`
          : `On garde ton profil (pseudo, date de départ…)${avecCompte ? ', ton compte' : ''} et tes documents.`}
        {avecCompte &&
          t(
            ' Tes autres appareils seront remis à zéro aussi.',
            ' Your other devices will be reset too.',
          )}
      </p>
      <p className="modale-attention">
        {t('Ça ne peut pas être annulé.', 'This cannot be undone.')}
      </p>
      {erreur && (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      )}
      <div className="modale-boutons">
        <button
          type="button"
          className="bouton bouton-large bouton-danger-plein"
          disabled={enCours}
          onClick={confirmer}
        >
          {enCours
            ? t('Remise à zéro…', 'Resetting…')
            : t('Oui, tout remettre à zéro', 'Yes, reset everything')}
        </button>
        <button
          type="button"
          className="bouton bouton-secondaire bouton-large"
          disabled={enCours}
          onClick={onFermer}
          autoFocus
        >
          {t('Annuler', 'Cancel')}
        </button>
      </div>
    </Fenetre>
  )
}

// Sans « motDePasse » défini : « Tout effacer de ce téléphone » (pas de compte).
// Avec : « Supprimer mon compte » (true = compte e-mail, il faut retaper le mot de passe ;
// false = compte Google, la fenêtre Google se rouvre).
function ConfirmerSuppression({
  motDePasse,
  onFermer,
}: {
  motDePasse?: boolean
  onFermer: () => void
}) {
  const compte = motDePasse !== undefined
  const [mot, setMot] = useState('')
  const [secret, setSecret] = useState('')
  const [avecDocuments, setAvecDocuments] = useState(false)
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)

  const pret = mot.trim().toUpperCase() === motATaper() && (!motDePasse || secret.length > 0)

  async function confirmer() {
    setEnCours(true)
    setErreur(null)
    try {
      if (compte) {
        if (!navigator.onLine) throw Object.assign(new Error('hors ligne'), { code: 'hors-ligne' })
        await supprimerCompte(secret, supprimerDonneesEnLigne)
      }
      await effacerCeTelephone(avecDocuments)
    } catch (e) {
      const code = (e as { code?: string })?.code
      setErreur(
        code === 'auth/invalid-credential' || code === 'auth/wrong-password'
          ? t('Mot de passe incorrect.', 'Wrong password.')
          : messageErreur(e),
      )
      setEnCours(false)
    }
  }

  return (
    <Fenetre
      titre={
        compte
          ? t('Supprimer ton compte ?', 'Delete your account?')
          : t('Tout effacer de ce téléphone ?', 'Erase everything from this phone?')
      }
      onFermer={onFermer}
    >
      {compte ? (
        <p>
          {t(
            "Ton compte et tout ce qui est sauvegardé en ligne seront supprimés pour de bon. Ce téléphone sera aussi remis à zéro : l'appli reviendra à l'écran de bienvenue.",
            'Your account and everything saved online will be deleted for good. This phone will also be reset: the app will go back to the welcome screen.',
          )}
        </p>
      ) : (
        <p>
          {t(
            "Profil, kana, flashcards, série de jours, démarches cochées : tout sera effacé de ce téléphone. L'appli reviendra à l'écran de bienvenue.",
            'Profile, kana, flashcards, day streak, ticked steps: everything will be erased from this phone. The app will go back to the welcome screen.',
          )}
        </p>
      )}

      <label className="modale-case">
        <input
          type="checkbox"
          checked={avecDocuments}
          onChange={(e) => setAvecDocuments(e.target.checked)}
        />
        <span>
          {t(
            'Effacer aussi mes documents de ce téléphone (visa, carte de résident, photos)',
            'Also erase my documents from this phone (visa, residence card, photos)',
          )}
        </span>
      </label>

      <p className="modale-attention">Ça ne peut pas être annulé.</p>

      {motDePasse && (
        <label className="champ-doc">
          <span className="champ-doc-libelle">{t('Ton mot de passe', 'Your password')}</span>
          <span className="champ-doc-aide">
            {t('Par sécurité, on te le redemande.', 'For security, we ask for it again.')}
          </span>
          <input
            className="champ-texte"
            type="password"
            autoComplete="current-password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
          />
        </label>
      )}
      {motDePasse === false && (
        <p className="astuce">
          {t(
            'Par sécurité, Google va te redemander de choisir ton compte.',
            'For security, Google will ask you to choose your account again.',
          )}
        </p>
      )}

      <label className="champ-doc">
        <span className="champ-doc-libelle">
          {t('Pour confirmer, tape', 'To confirm, type')} <strong>{motATaper()}</strong>
        </span>
        <input
          className="champ-texte"
          type="text"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          value={mot}
          onChange={(e) => setMot(e.target.value)}
        />
      </label>

      {erreur && (
        <p className="erreur" role="alert">
          {erreur}
        </p>
      )}
      <div className="modale-boutons">
        <button
          type="button"
          className="bouton bouton-large bouton-danger-plein"
          disabled={!pret || enCours}
          onClick={confirmer}
        >
          {enCours
            ? t('Suppression…', 'Deleting…')
            : compte
              ? t('Supprimer mon compte', 'Delete my account')
              : t('Tout effacer', 'Erase everything')}
        </button>
        <button
          type="button"
          className="bouton bouton-secondaire bouton-large"
          disabled={enCours}
          onClick={onFermer}
        >
          {t('Annuler', 'Cancel')}
        </button>
      </div>
    </Fenetre>
  )
}
