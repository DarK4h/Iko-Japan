// Questionnaire : pseudo ? pourquoi vas-tu au Japon (voyage, PVT, autre visa, j'y vis déjà) ?
// où en es-tu (dossier, visa, Japon) ? date de départ (ou d'arrivée) ? niveau de japonais ?
// Les questions 3 et 4 apparaissent une fois la situation choisie.
// « Avec un autre visa » ajoute la question « Quel visa ? » juste après la situation.
// « J'y vis déjà » saute les questions « où en es-tu » et « date » : les numéros suivent.
// Utilisé par l'écran de bienvenue (première ouverture) et par l'écran Réglages.

import { useState, type FormEvent } from 'react'
import {
  ETAPES,
  ETAPES_AUTRES,
  NIVEAUX,
  PSEUDO_MAX,
  SITUATIONS,
  TYPES_VISA,
  etapeDuProfil,
  joursJusqua,
  situationDuProfil,
  type Etape,
  type Niveau,
  type Profil,
  type Situation,
  type TypeVisa,
} from '../profil'
import { PAQUETS } from '../kana'
import { idsDuPaquet, paquetConnuParDefaut } from '../niveau'
import { dateDuJour } from '../temps'
import { t } from '../langue'
import { IconLicense, IconMapPin, IconPlane } from '@tabler/icons-react'
import ChoixListe from './ChoixListe'

// Réponses courtes, affichées sur la ligne fermée des Réglages (le texte complet est dans la liste)
const ETAPE_COURTE: Record<Etape, [string, string]> = {
  dossier: ['Dossier en cours', 'Applying'],
  visa: ['Avant le départ', 'Before leaving'],
  japon: ['Au Japon', 'In Japan'],
}
const NIVEAU_COURT: Record<Niveau, [string, string]> = {
  aucun: ['Pas du tout', 'Not at all'],
  'quelques-kana': ['Quelques kana', 'A few kana'],
  'lit-kana': ['Je lis les kana', 'I read kana'],
  bases: ['Quelques phrases', 'A few sentences'],
}

type Props = {
  initial: Profil | null
  texteBouton: string
  // kanaConnus : les kana des groupes cochés à « Lesquels connais-tu déjà ? »
  // (seulement avec avecKana ; dans les réglages, c'est l'écran Connaissances).
  onValider: (p: Profil, kanaConnus: string[]) => void
  avecKana?: boolean
  // Réglages : les choix (situation, étape, niveau) en lignes compactes qui ouvrent une liste,
  // sans numéros de question. Le questionnaire de bienvenue garde les grandes cases.
  compact?: boolean
}

export default function FormulaireProfil({
  initial,
  texteBouton,
  onValider,
  avecKana = false,
  compact = false,
}: Props) {
  const [pseudo, setPseudo] = useState(initial?.pseudo ?? '')
  // Pas de réponse par défaut au premier lancement : chacun choisit sa situation.
  const [situation, setSituation] = useState<Situation | null>(
    initial ? situationDuProfil(initial) : null,
  )
  const [etape, setEtape] = useState<Etape | null>(initial ? etapeDuProfil(initial) : null)
  const [typeVisa, setTypeVisa] = useState<TypeVisa | null>(initial?.typeVisa ?? null)
  const autreVisa = situation === 'visa'
  const resident = situation === 'resident'
  const auJapon = etape === 'japon' || resident
  // Le dossier PVT n'existe que pour le PVT
  const etapes = situation === 'pvt' ? ETAPES : ETAPES_AUTRES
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

  function choisirSituation(valeur: Situation) {
    setSituation(valeur)
    if (valeur !== 'pvt' && etape === 'dossier') setEtape('visa')
    setErreur('')
  }

  // Numéros des questions (sans situation, ou « J'y vis déjà » : ni « où en es-tu » ni date)
  // « Avec un autre visa » : la question « Quel visa ? » (3) décale les suivantes
  const decalage = autreVisa ? 1 : 0
  const numVisa = 3
  const numEtape = 3 + decalage
  const numDate = 4 + decalage
  const numNiveau = situation && !resident ? 5 + decalage : 3
  const num = (n: number) => (compact ? '' : `${n}. `)

  function choisirEtape(valeur: Etape) {
    setEtape(valeur)
    if (valeur === 'japon') setDateInconnue(false)
    setErreur('')
  }

  function valider(e: FormEvent) {
    e.preventDefault()
    if (!situation) {
      setErreur(
        t(
          'Dis-nous pourquoi tu vas au Japon (question 2).',
          'Tell us why you are going to Japan (question 2).',
        ),
      )
      return
    }
    if (!etape && !resident) {
      setErreur(
        t(
          `Dis-nous où tu en es (question ${numEtape}).`,
          `Tell us where you are (question ${numEtape}).`,
        ),
      )
      return
    }
    const etapeFinale: Etape = resident ? 'japon' : etape!
    // « J'y vis déjà » : pas de date (pas de compte à rebours ni de « Jour 1 »)
    const sansDate = resident || (!auJapon && dateInconnue)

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
        situation,
        // Pas de réponse à « Quel visa ? » : on montre tous les visas (pas de clé « undefined »)
        ...(autreVisa && typeVisa ? { typeVisa } : {}),
        etape: etapeFinale,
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
          {compact
            ? t('Mon pseudo', 'My nickname')
            : `${num(1)}${t("Comment veux-tu qu'on t'appelle ?", 'What should we call you?')}`}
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

      {compact ? (
        <ChoixListe
          titre={t('Ma situation', 'My situation')}
          icone={<IconPlane size={20} stroke={2} />}
          couleur="logement"
          valeur={situation}
          onChoisir={choisirSituation}
          options={SITUATIONS.map((si) => ({
            id: si.id,
            texte: t(si.texte, si.texteEn),
            detail: t(si.detail, si.detailEn),
          }))}
        />
      ) : (
        <fieldset className="question">
          <legend className="question-titre">
            2. {t('Pourquoi vas-tu au Japon ?', 'Why are you going to Japan?')}
          </legend>
          <div className="options">
            {SITUATIONS.map((si) => (
              <button
                key={si.id}
                type="button"
                className={`option option-detail ${situation === si.id ? 'option-active' : ''}`}
                aria-pressed={situation === si.id}
                onClick={() => choisirSituation(si.id)}
              >
                <span>{t(si.texte, si.texteEn)}</span>
                <span className="option-sous-texte">{t(si.detail, si.detailEn)}</span>
              </button>
            ))}
          </div>
          {!situation && erreur && (
            <p className="erreur" role="alert">
              {erreur}
            </p>
          )}
        </fieldset>
      )}

      {autreVisa &&
        (compact ? (
          <ChoixListe
            titre={t('Mon visa', 'My visa')}
            icone={<IconLicense size={20} stroke={2} />}
            couleur="depart"
            valeur={typeVisa}
            onChoisir={setTypeVisa}
            options={TYPES_VISA.map((v) => ({
              id: v.id,
              texte: t(v.texte, v.texteEn),
              detail: t(v.detail, v.detailEn),
            }))}
          />
        ) : (
          <fieldset className="question">
            <legend className="question-titre">
              {num(numVisa)}
              {t('Quel visa as-tu (ou demandes-tu) ?', 'Which visa do you have (or want)?')}
            </legend>
            <div className="options">
              {TYPES_VISA.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className={`option option-detail ${typeVisa === v.id ? 'option-active' : ''}`}
                  aria-pressed={typeVisa === v.id}
                  onClick={() => setTypeVisa(v.id)}
                >
                  <span>{t(v.texte, v.texteEn)}</span>
                  <span className="option-sous-texte">{t(v.detail, v.detailEn)}</span>
                </button>
              ))}
            </div>
          </fieldset>
        ))}

      {situation &&
        !resident &&
        (compact ? (
          <ChoixListe
            titre={t("Où j'en suis", "Where I'm at")}
            icone={<IconMapPin size={20} stroke={2} />}
            couleur="arrivee"
            valeur={etape}
            onChoisir={choisirEtape}
            options={etapes.map((et) => ({
              id: et.id,
              texte: t(et.texte, et.texteEn),
              detail: t(et.detail, et.detailEn),
              court: t(...ETAPE_COURTE[et.id]),
            }))}
          />
        ) : (
          <fieldset className="question">
            <legend className="question-titre">
              {num(numEtape)}
              {t('Où en es-tu ?', 'Where are you at?')}
            </legend>
            <div className="options">
              {etapes.map((et) => (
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
        ))}

      {situation && !resident && (
        <fieldset className="question">
          <legend className="question-titre">
            {num(numDate)}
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
      )}

      {compact ? (
        <ChoixListe
          titre={t('Mon japonais', 'My Japanese')}
          icone={<span lang="ja">あ</span>}
          couleur="urgences"
          valeur={niveau}
          onChoisir={choisirNiveau}
          options={NIVEAUX.map((n) => ({
            id: n.id,
            texte: t(n.texte, n.texteEn),
            court: t(...NIVEAU_COURT[n.id]),
          }))}
        />
      ) : (
        <fieldset className="question">
          <legend className="question-titre">
            {num(numNiveau)}
            {t('As-tu déjà commencé le japonais ?', 'Have you started learning Japanese?')}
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
      )}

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
