// Questionnaire : pseudo ? où en es-tu (dossier, visa, Japon) ? date de départ (ou d'arrivée) ?
// niveau de japonais ?
// Utilisé par l'écran de bienvenue (première ouverture) et par l'écran Réglages.

import { useState, type FormEvent } from 'react'
import {
  ETAPES,
  NIVEAUX,
  PSEUDO_MAX,
  etapeDuProfil,
  joursJusqua,
  type Etape,
  type Niveau,
  type Profil,
} from '../profil'
import { PAQUETS } from '../kana'
import { idsDuPaquet, paquetConnuParDefaut } from '../niveau'
import { dateDuJour } from '../temps'

type Props = {
  initial: Profil | null
  texteBouton: string
  // kanaConnus : les kana des groupes cochés à « Lesquels connais-tu déjà ? »
  // (seulement avec avecKana ; dans les réglages, c'est l'écran Connaissances).
  onValider: (p: Profil, kanaConnus: string[]) => void
  avecKana?: boolean
}

export default function FormulaireProfil({
  initial,
  texteBouton,
  onValider,
  avecKana = false,
}: Props) {
  const [pseudo, setPseudo] = useState(initial?.pseudo ?? '')
  // Pas de réponse par défaut au premier lancement : chacun choisit sa situation.
  const [etape, setEtape] = useState<Etape | null>(initial ? etapeDuProfil(initial) : null)
  const auJapon = etape === 'japon'
  const [date, setDate] = useState(initial?.date ?? '')
  const [dateInconnue, setDateInconnue] = useState(initial ? initial.date === null : false)
  const [niveau, setNiveau] = useState<Niveau>(initial?.niveau ?? 'aucun')
  // Titres des groupes de kana cochés (pré-cochés selon le niveau)
  const [connus, setConnus] = useState<Set<string>>(new Set())
  const [erreur, setErreur] = useState('')

  function choisirNiveau(n: Niveau) {
    setNiveau(n)
    setConnus(new Set(PAQUETS.filter((p) => paquetConnuParDefaut(p, n)).map((p) => p.titre)))
  }

  function basculer(titre: string) {
    const suite = new Set(connus)
    if (suite.has(titre)) suite.delete(titre)
    else suite.add(titre)
    setConnus(suite)
  }

  const aujourdhui = dateDuJour()

  function choisirEtape(valeur: Etape) {
    setEtape(valeur)
    if (valeur === 'japon') setDateInconnue(false)
    setErreur('')
  }

  function valider(e: FormEvent) {
    e.preventDefault()
    if (!etape) {
      setErreur('Dis-nous où tu en es (question 2).')
      return
    }
    const sansDate = !auJapon && dateInconnue

    if (!sansDate) {
      if (!date) {
        setErreur(
          auJapon
            ? "Indique ton jour d'arrivée au Japon."
            : etape === 'dossier'
              ? 'Indique une date approximative, ou coche « Je ne sais pas encore ».'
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
        setErreur(
          'Cette date est passée. Si tu es déjà au Japon, réponds « Je suis déjà au Japon ».',
        )
        return
      }
    }

    // Espaces en trop retirés ; un pseudo vide n'est pas enregistré.
    const pseudoPropre = pseudo.trim().replace(/\s+/g, ' ')
    const kanaConnus =
      avecKana && niveau !== 'aucun'
        ? PAQUETS.filter((p) => connus.has(p.titre)).flatMap(idsDuPaquet)
        : []
    onValider(
      {
        version: 1,
        ...(pseudoPropre ? { pseudo: pseudoPropre } : {}),
        etape,
        auJapon,
        date: sansDate ? null : date,
        niveau,
      },
      kanaConnus,
    )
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
        <legend className="question-titre">2. Où en es-tu ?</legend>
        <div className="options">
          {ETAPES.map((et) => (
            <button
              key={et.id}
              type="button"
              className={`option option-detail ${etape === et.id ? 'option-active' : ''}`}
              aria-pressed={etape === et.id}
              onClick={() => choisirEtape(et.id)}
            >
              <span>{et.texte}</span>
              <span className="option-sous-texte">{et.detail}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">
          3.{' '}
          {auJapon
            ? "Ton jour d'arrivée au Japon"
            : etape === 'dossier'
              ? 'Quand aimerais-tu partir ? (à peu près)'
              : 'Ta date de départ'}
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
              onClick={() => choisirNiveau(n.id)}
            >
              {n.texte}
            </button>
          ))}
        </div>
        <p className="astuce">
          L'appli est pensée pour les <strong>débutants</strong> : pas encore de cours plus poussés
          (kanji, grammaire).
        </p>

        {avecKana && niveau !== 'aucun' && (
          <div className="kana-connus">
            <p className="kana-connus-titre">Lesquels connais-tu déjà ?</p>
            <div className="kana-connus-grille">
              {PAQUETS.map((p) => (
                <button
                  key={p.titre}
                  type="button"
                  className={`option option-petite ${connus.has(p.titre) ? 'option-active' : ''}`}
                  aria-pressed={connus.has(p.titre)}
                  onClick={() => basculer(p.titre)}
                >
                  {connus.has(p.titre) && <span aria-hidden="true">✓ </span>}
                  {p.titre}
                </button>
              ))}
            </div>
          </div>
        )}
      </fieldset>

      <button type="submit" className="bouton bouton-large">
        {texteBouton}
      </button>
      <p className="astuce">
        Tu pourras changer tes réponses à tout moment dans les réglages (⚙ sur l'accueil).
      </p>
    </form>
  )
}
