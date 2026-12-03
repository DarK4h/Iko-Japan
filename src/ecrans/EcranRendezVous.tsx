// Prendre rendez-vous : trouver SON consulat (selon son département), voir ses règles,
// puis noter la date du rendez-vous pour avoir un planning des papiers à « date limitée ».
// Le département et la date sont synchronisés avec le compte (bloc « dossier »).

import { IconMapPin, IconSearch } from '@tabler/icons-react'
import { useState } from 'react'
import CarteConsulats from '../composants/CarteConsulats'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  CONSULATS_VERIFIE_LE,
  CONSULATS_VERIFIE_LE_EN,
  LIEUX_HORS_CARTE,
  chercherLieux,
  consulatDe,
  consulatTraduit,
  nomDuLieuTraduit,
  type Consulat,
} from '../data/consulats'
import { langue, localeDates, t } from '../langue'
import { enregistrerDossier, lireDossier, type ProgressionDossier } from '../data/dossierPvt'
import { lienVers } from '../navigation'
import { joursJusqua } from '../profil'
import { dateDuJour } from '../temps'

export default function EcranRendezVous() {
  const [dossier, setDossier] = useState<ProgressionDossier>(lireDossier)
  const [recherche, setRecherche] = useState('')

  function modifier(changement: Partial<ProgressionDossier>) {
    const suite = { ...dossier, ...changement }
    setDossier(suite)
    enregistrerDossier(suite)
  }

  function choisir(code: string) {
    modifier({ departement: code })
    setRecherche('')
  }

  const idConsulat = dossier.departement ? consulatDe(dossier.departement) : null
  const consulat = idConsulat ? consulatTraduit(idConsulat, langue() === 'en') : null
  const resultats = chercherLieux(recherche)

  return (
    <>
      <EnTete titre={t('Prendre rendez-vous', 'Book an appointment')} retour="accueil" />
      <main className="contenu">
        <p className="intro">
          {langue() === 'en' ? (
            <>
              You submit your application at the consulate that covers{' '}
              <strong>your département</strong> of residence in France. Anywhere else, it is
              automatically refused. Tap your département on the map, or search for it.
            </>
          ) : (
            <>
              Ton dossier se dépose au consulat dont dépend <strong>ton département</strong> de
              résidence. Ailleurs, la demande est refusée d'office. Touche ton département sur la
              carte, ou cherche-le.
            </>
          )}
        </p>

        <CarteConsulats selection={dossier.departement} onChoisir={choisir} />

        <label className="recherche-departement">
          <IconSearch size={20} aria-hidden="true" />
          <input
            className="champ-texte"
            type="search"
            placeholder={t('Ton département : nom ou numéro', 'Your département: name or number')}
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            aria-label={t('Chercher ton département', 'Search for your département')}
          />
        </label>
        {resultats.length > 0 && (
          <ul className="resultats-departement">
            {resultats.map((l) => (
              <li key={l.code}>
                <button type="button" className="option" onClick={() => choisir(l.code)}>
                  {/^\d/.test(l.code) && <span className="resultat-code">{l.code}</span>}
                  {nomDuLieuTraduit(l.code, langue() === 'en')}
                </button>
              </li>
            ))}
          </ul>
        )}

        <details className="hors-carte">
          <summary>
            {t(
              "Outre-mer, Monaco, Andorre, ou tu vis à l'étranger ?",
              'Overseas France, Monaco, Andorra, or living abroad?',
            )}
          </summary>
          <div className="hors-carte-liste">
            {LIEUX_HORS_CARTE.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`option option-petite ${dossier.departement === l.code ? 'option-active' : ''}`}
                onClick={() => choisir(l.code)}
              >
                {nomDuLieuTraduit(l.code, langue() === 'en')}
              </button>
            ))}
          </div>
        </details>

        {consulat && dossier.departement && (
          <FicheConsulat consulat={consulat} lieu={dossier.departement} />
        )}

        {consulat && (
          <DateRendezVous
            consulat={consulat}
            date={dossier.dateRdv}
            onChanger={(d) => modifier({ dateRdv: d })}
          />
        )}

        <p className="astuce">
          {t(
            "Tu peux déposer ta demande jusqu'à un an avant ton arrivée prévue au Japon.",
            'You can apply up to one year before your planned arrival in Japan.',
          )}
        </p>
        <p className="verification">
          {t(
            `Consulats et calendriers vérifiés le ${CONSULATS_VERIFIE_LE} sur les sites officiels de l'ambassade et des consulats. Les calendriers changent souvent : vérifie toujours la page de ton consulat. Carte : IGN Admin Express et INSEE (Licence ouverte), via france-geojson.`,
            `Consulates and calendars checked on ${CONSULATS_VERIFIE_LE_EN} on the official sites of the embassy and consulates. Calendars change often: always check your consulate's page. Map: IGN Admin Express and INSEE (Licence ouverte), via france-geojson.`,
          )}
        </p>
      </main>
    </>
  )
}

function FicheConsulat({ consulat, lieu }: { consulat: Consulat; lieu: string }) {
  const code = /^\d/.test(lieu) ? `${lieu} · ` : ''
  return (
    <section
      className="fiche-consulat"
      style={{ borderColor: `var(--m-${consulat.couleur}-texte)` }}
      aria-labelledby="fiche-consulat-titre"
    >
      <p className="fiche-consulat-lieu">
        <IconMapPin size={18} aria-hidden="true" /> {code}
        {nomDuLieuTraduit(lieu, langue() === 'en')}
      </p>
      <h2 id="fiche-consulat-titre" className="fiche-consulat-titre">
        {t('Ton consulat :', 'Your consulate:')} {consulat.ville}
      </h2>
      <p className="fiche-consulat-adresse">
        {consulat.nom}
        <br />
        {consulat.adresse}
      </p>

      <h3 className="fiche-consulat-sous-titre">
        {consulat.sansRendezVous
          ? t('Comment déposer', 'How to apply')
          : t('Comment prendre rendez-vous', 'How to book an appointment')}
      </h3>
      <ul className="fiche-consulat-liste">
        {consulat.rendezVous.map((tx) => (
          <li key={tx}>{tx}</li>
        ))}
      </ul>

      <h3 className="fiche-consulat-sous-titre">{t('Calendrier', 'Calendar')}</h3>
      <p className="alerte">{consulat.calendrier}</p>

      <h3 className="fiche-consulat-sous-titre">{t('Après le dépôt', 'After applying')}</h3>
      <p>
        <strong>{t('Délai :', 'Processing time:')}</strong> {consulat.delai}
        <br />
        <strong>{t('Retrait du passeport :', 'Collecting your passport:')}</strong>{' '}
        {consulat.retrait}
      </p>

      <ListeLiens
        liens={[
          {
            nom: t(
              `Page officielle : ${consulat.nom}`,
              `Official page: ${consulat.nom} (in French)`,
            ),
            url: consulat.page,
            description: t(
              "La source à jour pour les rendez-vous et l'ouverture des calendriers.",
              'The up-to-date source for appointments and calendar openings.',
            ),
          },
        ]}
      />
    </section>
  )
}

// ---------- Date du rendez-vous et planning ----------

function lireDateLocale(texte: string): Date {
  const [a, m, j] = texte.split('-').map(Number)
  return new Date(a, m - 1, j)
}

function formater(d: Date): string {
  return d.toLocaleDateString(localeDates(), { weekday: 'long', day: 'numeric', month: 'long' })
}

// « De moins de N mois le jour du dépôt » : à faire au plus tôt le lendemain de (date − N mois).
// Si ce jour est déjà passé : « Dès maintenant ».
function aPartirDu(rdv: Date, mois: number): string {
  const debut = new Date(rdv.getFullYear(), rdv.getMonth() - mois, rdv.getDate() + 1)
  return dateDuJour(debut) <= dateDuJour()
    ? t('Dès maintenant', 'Starting now')
    : t(`À partir du ${formater(debut)}`, `From ${formater(debut)}`)
}

function DateRendezVous({
  consulat,
  date,
  onChanger,
}: {
  consulat: Consulat
  date: string | null
  onChanger: (d: string | null) => void
}) {
  const libelle = consulat.sansRendezVous
    ? t('Date prévue de ton dépôt', 'Planned date of your application')
    : t('Date de ton rendez-vous', 'Date of your appointment')
  const jours = date ? joursJusqua(date) : null
  const rdv = date ? lireDateLocale(date) : null

  return (
    <section className="bloc-date-rdv" aria-labelledby="date-rdv-titre">
      <h2 id="date-rdv-titre" className="titre-section">
        {libelle}
      </h2>
      <input
        className="champ-date"
        type="date"
        value={date ?? ''}
        min={dateDuJour()}
        onChange={(e) => onChanger(e.target.value || null)}
        aria-label={libelle}
      />
      {!date && (
        <p className="astuce">
          {t(
            "Note ta date dès que tu l'as : l'appli te dit quand préparer les papiers « de moins d'un mois ».",
            'Enter your date as soon as you have it: the app tells you when to get the “less than one month old” documents.',
          )}
        </p>
      )}

      {rdv && jours !== null && (
        <>
          <p className="compte-rdv">
            {jours > 1 && t(`Dans ${jours} jours`, `In ${jours} days`)}
            {jours === 1 && t("C'est demain !", "It's tomorrow!")}
            {jours === 0 && t("C'est aujourd'hui ! Bon courage 💪", "It's today! Good luck 💪")}
            {jours < 0 && t('Cette date est passée.', 'This date has passed.')}
          </p>
          {jours >= 0 && (
            <ol className="planning">
              <li>
                <strong>{aPartirDu(rdv, 6)}</strong>
                <span>
                  {t(
                    "Photo d'identité (moins de 6 mois le jour du dépôt).",
                    'ID photo (less than 6 months old on the day you apply).',
                  )}
                </span>
              </li>
              <li>
                <strong>{aPartirDu(rdv, 1)}</strong>
                <span>
                  {t(
                    "Certificat médical et relevé bancaire (moins d'1 mois le jour du dépôt). Prends vite rendez-vous chez le médecin.",
                    'Medical certificate and bank statement (less than 1 month old on the day you apply). Book the doctor quickly.',
                  )}
                </span>
              </li>
              <li>
                <strong>{t('La veille', 'The day before')}</strong>
                <span>
                  {t(
                    'Vérifie les 8 pièces. Ne les agrafe pas, et ne signe pas le formulaire.',
                    "Check the 8 documents. Don't staple them, and don't sign the form.",
                  )}
                </span>
              </li>
              <li>
                <strong>{t(`Le ${formater(rdv)}`, `On ${formater(rdv)}`)}</strong>
                <span>
                  {t(
                    `Viens en personne au consulat de ${consulat.ville} avec ton passeport original.`,
                    `Go in person to the ${consulat.ville} consulate with your original passport.`,
                  )}
                </span>
              </li>
            </ol>
          )}
          <a className="bouton bouton-secondaire bouton-large" href={lienVers('preparer-dossier')}>
            {t('Préparer mon dossier', 'Prepare my application')}
          </a>
          <button type="button" className="bouton-texte" onClick={() => onChanger(null)}>
            {t('Effacer la date', 'Clear the date')}
          </button>
        </>
      )}
    </section>
  )
}
