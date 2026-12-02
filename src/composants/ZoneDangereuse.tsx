// En bas des réglages : remettre sa progression à zéro, supprimer son compte,
// ou (sans compte) tout effacer de ce téléphone. Toujours avec une confirmation.

import { IconAlertTriangle, IconRefresh, IconTrash } from '@tabler/icons-react'
import { useState, type ReactNode } from 'react'
import {
  compteAvecMotDePasse,
  etaitConnecte,
  messageErreur,
  supprimerCompte,
  useCompte,
} from '../compte/compte'
import { remettreProgressionAZero, supprimerDonneesEnLigne } from '../compte/synchro'
import { effacerCeTelephone } from '../effacer'

const MOT_A_TAPER = 'SUPPRIMER'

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
        <IconAlertTriangle size={22} aria-hidden="true" /> Zone dangereuse
      </h2>

      <button
        type="button"
        className="bouton bouton-large bouton-danger-plein"
        onClick={() => {
          setFait(false)
          setFenetre('remise')
        }}
      >
        <IconRefresh size={20} aria-hidden="true" /> Remettre ma progression à zéro
      </button>
      {fait && (
        <p className="info-ok" role="status">
          C'est fait : ta progression est repartie de zéro.
        </p>
      )}

      {connecte && (
        <button
          type="button"
          className="bouton bouton-large bouton-danger-plein"
          onClick={() => setFenetre('compte')}
        >
          <IconTrash size={20} aria-hidden="true" /> Supprimer mon compte
        </button>
      )}
      {sansCompte && (
        <button
          type="button"
          className="bouton bouton-large bouton-danger-plein"
          onClick={() => setFenetre('telephone')}
        >
          <IconTrash size={20} aria-hidden="true" /> Tout effacer de ce téléphone
        </button>
      )}

      {fenetre === 'remise' && (
        <ConfirmerRemise
          avecCompte={connecte}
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
    <Fenetre titre="Remettre ta progression à zéro ?" onFermer={onFermer}>
      <p>Ça efface :</p>
      <ul className="modale-liste">
        <li>les kana appris et les révisions ;</li>
        <li>les flashcards du vocabulaire ;</li>
        <li>ta série de jours ;</li>
        <li>les démarches cochées « À l'arrivée » ;</li>
        <li>l'éligibilité et les papiers cochés du dossier PVT.</li>
      </ul>
      <p>
        On garde ton profil (pseudo, date de départ…){avecCompte ? ', ton compte' : ''} et tes
        documents.
        {avecCompte && ' Tes autres appareils seront remis à zéro aussi.'}
      </p>
      <p className="modale-attention">Ça ne peut pas être annulé.</p>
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
          {enCours ? 'Remise à zéro…' : 'Oui, tout remettre à zéro'}
        </button>
        <button
          type="button"
          className="bouton bouton-secondaire bouton-large"
          disabled={enCours}
          onClick={onFermer}
          autoFocus
        >
          Annuler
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

  const pret = mot.trim().toUpperCase() === MOT_A_TAPER && (!motDePasse || secret.length > 0)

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
          ? 'Mot de passe incorrect.'
          : messageErreur(e),
      )
      setEnCours(false)
    }
  }

  return (
    <Fenetre
      titre={compte ? 'Supprimer ton compte ?' : 'Tout effacer de ce téléphone ?'}
      onFermer={onFermer}
    >
      {compte ? (
        <p>
          Ton compte et tout ce qui est sauvegardé en ligne seront supprimés pour de bon. Ce
          téléphone sera aussi remis à zéro : l'appli reviendra à l'écran de bienvenue.
        </p>
      ) : (
        <p>
          Profil, kana, flashcards, série de jours, démarches cochées : tout sera effacé de ce
          téléphone. L'appli reviendra à l'écran de bienvenue.
        </p>
      )}

      <label className="modale-case">
        <input
          type="checkbox"
          checked={avecDocuments}
          onChange={(e) => setAvecDocuments(e.target.checked)}
        />
        <span>Effacer aussi mes documents de ce téléphone (visa, carte de résident, photos)</span>
      </label>

      <p className="modale-attention">Ça ne peut pas être annulé.</p>

      {motDePasse && (
        <label className="champ-doc">
          <span className="champ-doc-libelle">Ton mot de passe</span>
          <span className="champ-doc-aide">Par sécurité, on te le redemande.</span>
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
        <p className="astuce">Par sécurité, Google va te redemander de choisir ton compte.</p>
      )}

      <label className="champ-doc">
        <span className="champ-doc-libelle">
          Pour confirmer, tape <strong>{MOT_A_TAPER}</strong>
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
          {enCours ? 'Suppression…' : compte ? 'Supprimer mon compte' : 'Tout effacer'}
        </button>
        <button
          type="button"
          className="bouton bouton-secondaire bouton-large"
          disabled={enCours}
          onClick={onFermer}
        >
          Annuler
        </button>
      </div>
    </Fenetre>
  )
}
