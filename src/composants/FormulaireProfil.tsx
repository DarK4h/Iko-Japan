// Questionnaire : pseudo ? déjà au Japon ? date de départ (ou d'arrivée) ? niveau de japonais ?
// Utilisé par l'écran de bienvenue (première ouverture) et par l'écran Réglages.

import { useState, type FormEvent } from 'react'
import { NIVEAUX, PSEUDO_MAX, joursJusqua, type Niveau, type Profil } from '../profil'
import { dateDuJour } from '../temps'

type Props = {
  initial: Profil | null
  texteBouton: string
  onValider: (p: Profil) => void
}

export default function FormulaireProfil({ initial, texteBouton, onValider }: Props) {
  const [pseudo, setPseudo] = useState(initial?.pseudo ?? '')
  const [auJapon, setAuJapon] = useState(initial?.auJapon ?? false)
  const [date, setDate] = useState(initial?.date ?? '')
  const [dateInconnue, setDateInconnue] = useState(initial ? initial.date === null : false)
  const [niveau, setNiveau] = useState<Niveau>(initial?.niveau ?? 'aucun')
  const [erreur, setErreur] = useState('')

  const aujourdhui = dateDuJour()

  function choisirAuJapon(valeur: boolean) {
    setAuJapon(valeur)
    if (valeur) setDateInconnue(false)
    setErreur('')
  }

  function valider(e: FormEvent) {
    e.preventDefault()
    const sansDate = !auJapon && dateInconnue

    if (!sansDate) {
      if (!date) {
        setErreur(
          auJapon
            ? "Indique ton jour d'arrivée au Japon."
            : 'Indique ta date de départ, ou coche « Je ne sais pas encore ».',
        )
        return
      }
      const jours = joursJusqua(date)
      if (auJapon && jours > 0) {
        setErreur('Cette date est dans le futur : choisis le jour de ton arrivée au Japon.')
        return
      }
      if (!auJapon && jours < 0) {
        setErreur("Cette date est passée. Si tu es déjà au Japon, réponds « Oui, j'y suis ».")
        return
      }
    }

    // Espaces en trop retirés ; un pseudo vide n'est pas enregistré.
    const pseudoPropre = pseudo.trim().replace(/\s+/g, ' ')
    onValider({
      version: 1,
      ...(pseudoPropre ? { pseudo: pseudoPropre } : {}),
      auJapon,
      date: sansDate ? null : date,
      niveau,
    })
  }

  return (
    <form className="formulaire" onSubmit={valider} noValidate>
      <fieldset className="question">
        <legend className="question-titre">1. Comment veux-tu qu'on t'appelle ?</legend>
        <input
          className="champ-texte"
          type="text"
          value={pseudo}
          maxLength={PSEUDO_MAX}
          autoComplete="nickname"
          placeholder="Ton pseudo (facultatif)"
          onChange={(e) => setPseudo(e.target.value)}
          aria-label="Pseudo"
        />
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">2. Es-tu déjà au Japon ?</legend>
        <div className="choix-segment choix-segment-large">
          <button
            type="button"
            className={`segment ${!auJapon ? 'segment-actif' : ''}`}
            aria-pressed={!auJapon}
            onClick={() => choisirAuJapon(false)}
          >
            Pas encore
          </button>
          <button
            type="button"
            className={`segment ${auJapon ? 'segment-actif' : ''}`}
            aria-pressed={auJapon}
            onClick={() => choisirAuJapon(true)}
          >
            Oui, j'y suis
          </button>
        </div>
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">
          3. {auJapon ? "Ton jour d'arrivée au Japon" : 'Ta date de départ'}
        </legend>
        <input
          className="champ-date"
          type="date"
          value={date}
          min={auJapon ? undefined : aujourdhui}
          max={auJapon ? aujourdhui : undefined}
          disabled={!auJapon && dateInconnue}
          onChange={(e) => {
            setDate(e.target.value)
            setErreur('')
          }}
          aria-label={auJapon ? "Date d'arrivée" : 'Date de départ'}
        />
        {!auJapon && (
          <label className="case-a-cocher">
            <input
              type="checkbox"
              checked={dateInconnue}
              onChange={(e) => {
                setDateInconnue(e.target.checked)
                setErreur('')
              }}
            />
            Je ne sais pas encore
          </label>
        )}
        {erreur && (
          <p className="erreur" role="alert">
            {erreur}
          </p>
        )}
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">4. As-tu déjà commencé le japonais ?</legend>
        <div className="options">
          {NIVEAUX.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`option ${niveau === n.id ? 'option-active' : ''}`}
              aria-pressed={niveau === n.id}
              onClick={() => setNiveau(n.id)}
            >
              {n.texte}
            </button>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="bouton bouton-large">
        {texteBouton}
      </button>
      <p className="astuce">
        Tes réponses restent sur ce téléphone. Tu pourras les changer dans les réglages (⚙ sur
        l'accueil), et y créer un compte pour les retrouver sur tes autres appareils.
      </p>
    </form>
  )
}
