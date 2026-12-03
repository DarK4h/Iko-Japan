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
import { t } from '../langue'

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
      setErreur(t('Dis-nous où tu en es (question 2).', 'Tell us where you are (question 2).'))
      return
    }
    const sansDate = !auJapon && dateInconnue

    if (!sansDate) {
      if (!date) {
        setErreur(
          auJapon
            ? t("Indique ton jour d'arrivée au Japon.", 'Enter the day you arrived in Japan.')
            : etape === 'dossier'
              ? t(
                  'Indique une date approximative, ou coche « Je ne sais pas encore ».',
                  'Enter an approximate date, or tick “I don’t know yet”.',
                )
              : t(
                  'Indique ta date de départ, ou coche « Je ne sais pas encore ».',
                  'Enter your departure date, or tick “I don’t know yet”.',
                ),
        )
        return
      }
      const jours = joursJusqua(date)
      if (auJapon && jours > 0) {
        setErreur(
          t(
            'Cette date est dans le futur : choisis le jour de ton arrivée au Japon.',
            'This date is in the future: choose the day you arrived in Japan.',
          ),
        )
        return
      }
      if (!auJapon && jours < 0) {
        setErreur(
          t(
            'Cette date est passée. Si tu es déjà au Japon, réponds « Je suis déjà au Japon ».',
            'This date has passed. If you are already in Japan, answer “I’m already in Japan”.',
          ),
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
        <legend className="question-titre">
          1. {t("Comment veux-tu qu'on t'appelle ?", 'What should we call you?')}
        </legend>
        <input
          className="champ-texte"
          type="text"
          value={pseudo}
          maxLength={PSEUDO_MAX}
          autoComplete="nickname"
          placeholder={t('Ton pseudo (facultatif)', 'Your nickname (optional)')}
          onChange={(e) => setPseudo(e.target.value)}
          aria-label={t('Pseudo', 'Nickname')}
        />
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">2. {t('Où en es-tu ?', 'Where are you at?')}</legend>
        <div className="options">
          {ETAPES.map((et) => (
            <button
              key={et.id}
              type="button"
              className={`option option-detail ${etape === et.id ? 'option-active' : ''}`}
              aria-pressed={etape === et.id}
              onClick={() => choisirEtape(et.id)}
            >
              <span>{t(et.texte, et.texteEn)}</span>
              <span className="option-sous-texte">{t(et.detail, et.detailEn)}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">
          3.{' '}
          {auJapon
            ? t("Ton jour d'arrivée au Japon", 'The day you arrived in Japan')
            : etape === 'dossier'
              ? t(
                  'Quand aimerais-tu partir ? (à peu près)',
                  'When would you like to leave? (roughly)',
                )
              : t('Ta date de départ', 'Your departure date')}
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
          aria-label={
            auJapon ? t("Date d'arrivée", 'Arrival date') : t('Date de départ', 'Departure date')
          }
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
            {t('Je ne sais pas encore', 'I don’t know yet')}
          </label>
        )}
        {erreur && (
          <p className="erreur" role="alert">
            {erreur}
          </p>
        )}
      </fieldset>

      <fieldset className="question">
        <legend className="question-titre">
          4. {t('As-tu déjà commencé le japonais ?', 'Have you started learning Japanese?')}
        </legend>
        <div className="options">
          {NIVEAUX.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`option ${niveau === n.id ? 'option-active' : ''}`}
              aria-pressed={niveau === n.id}
              onClick={() => choisirNiveau(n.id)}
            >
              {t(n.texte, n.texteEn)}
            </button>
          ))}
        </div>
        <p className="astuce">
          {t(
            "L'appli est pensée pour les débutants : pas encore de cours plus poussés (kanji, grammaire).",
            'The app is made for beginners: no advanced lessons yet (kanji, grammar).',
          )}
        </p>

        {avecKana && niveau !== 'aucun' && (
          <div className="kana-connus">
            <p className="kana-connus-titre">
              {t('Lesquels connais-tu déjà ?', 'Which ones do you already know?')}
            </p>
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
                  {t(p.titre, p.titreEn)}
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
        {t(
          "Tu pourras changer tes réponses à tout moment dans les réglages (⚙ sur l'accueil).",
          'You can change your answers anytime in the settings (⚙ on the home screen).',
        )}
      </p>
    </form>
  )
}
