// Prendre rendez-vous : trouver SON consulat (selon son département), voir ses règles,
// puis noter la date du rendez-vous pour avoir un planning des papiers à « date limitée ».
// Le département et la date sont synchronisés avec le compte (bloc « dossier »).

import { IconMapPin, IconSearch } from '@tabler/icons-react'
import { useState } from 'react'
import CarteConsulats from '../composants/CarteConsulats'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import {
  CONSULATS,
  CONSULATS_VERIFIE_LE,
  LIEUX_HORS_CARTE,
  chercherLieux,
  consulatDe,
  nomDuLieu,
  type Consulat,
} from '../data/consulats'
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
  const consulat = idConsulat ? CONSULATS[idConsulat] : null
  const resultats = chercherLieux(recherche)

  return (
    <>
      <EnTete titre="Prendre rendez-vous" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Ton dossier se dépose au consulat dont dépend <strong>ton département</strong> de
          résidence. Ailleurs, la demande est refusée d'office. Touche ton département sur la carte,
          ou cherche-le.
        </p>

        <CarteConsulats selection={dossier.departement} onChoisir={choisir} />

        <label className="recherche-departement">
          <IconSearch size={20} aria-hidden="true" />
          <input
            className="champ-texte"
            type="search"
            placeholder="Ton département : nom ou numéro"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            aria-label="Chercher ton département"
          />
        </label>
        {resultats.length > 0 && (
          <ul className="resultats-departement">
            {resultats.map((l) => (
              <li key={l.code}>
                <button type="button" className="option" onClick={() => choisir(l.code)}>
                  {/^\d/.test(l.code) && <span className="resultat-code">{l.code}</span>}
                  {l.nom}
                </button>
              </li>
            ))}
          </ul>
        )}

        <details className="hors-carte">
          <summary>Outre-mer, Monaco, Andorre, ou tu vis à l'étranger ?</summary>
          <div className="hors-carte-liste">
            {LIEUX_HORS_CARTE.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`option option-petite ${dossier.departement === l.code ? 'option-active' : ''}`}
                onClick={() => choisir(l.code)}
              >
                {l.nom}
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
          Tu peux déposer ta demande jusqu'à un an avant ton arrivée prévue au Japon.
        </p>
        <p className="verification">
          Consulats et calendriers vérifiés le {CONSULATS_VERIFIE_LE} sur les sites officiels de
          l'ambassade et des consulats. Les calendriers changent souvent : vérifie toujours la page
          de ton consulat. Carte : IGN Admin Express et INSEE (Licence ouverte), via france-geojson.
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
        {nomDuLieu(lieu)}
      </p>
      <h2 id="fiche-consulat-titre" className="fiche-consulat-titre">
        Ton consulat : {consulat.ville}
      </h2>
      <p className="fiche-consulat-adresse">
        {consulat.nom}
        <br />
        {consulat.adresse}
      </p>

      <h3 className="fiche-consulat-sous-titre">
        {consulat.sansRendezVous ? 'Comment déposer' : 'Comment prendre rendez-vous'}
      </h3>
      <ul className="fiche-consulat-liste">
        {consulat.rendezVous.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h3 className="fiche-consulat-sous-titre">Calendrier</h3>
      <p className="alerte">{consulat.calendrier}</p>

      <h3 className="fiche-consulat-sous-titre">Après le dépôt</h3>
      <p>
        <strong>Délai :</strong> {consulat.delai}
        <br />
        <strong>Retrait du passeport :</strong> {consulat.retrait}
      </p>

      <ListeLiens
        liens={[
          {
            nom: `Page officielle : ${consulat.nom}`,
            url: consulat.page,
            description: "La source à jour pour les rendez-vous et l'ouverture des calendriers.",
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
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
}

// « De moins de N mois le jour du dépôt » : à faire au plus tôt le lendemain de (date − N mois).
// Si ce jour est déjà passé : « Dès maintenant ».
function aPartirDu(rdv: Date, mois: number): string {
  const debut = new Date(rdv.getFullYear(), rdv.getMonth() - mois, rdv.getDate() + 1)
  return dateDuJour(debut) <= dateDuJour() ? 'Dès maintenant' : `À partir du ${formater(debut)}`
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
  const libelle = consulat.sansRendezVous ? 'Date prévue de ton dépôt' : 'Date de ton rendez-vous'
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
          Note ta date dès que tu l'as : l'appli te dit quand préparer les papiers « de moins d'un
          mois ».
        </p>
      )}

      {rdv && jours !== null && (
        <>
          <p className="compte-rdv">
            {jours > 1 && `Dans ${jours} jours`}
            {jours === 1 && "C'est demain !"}
            {jours === 0 && "C'est aujourd'hui ! Bon courage 💪"}
            {jours < 0 && 'Cette date est passée.'}
          </p>
          {jours >= 0 && (
            <ol className="planning">
              <li>
                <strong>{aPartirDu(rdv, 6)}</strong>
                <span>Photo d'identité (moins de 6 mois le jour du dépôt).</span>
              </li>
              <li>
                <strong>{aPartirDu(rdv, 1)}</strong>
                <span>
                  Certificat médical et relevé bancaire (moins d'1 mois le jour du dépôt). Prends
                  vite rendez-vous chez le médecin.
                </span>
              </li>
              <li>
                <strong>La veille</strong>
                <span>Vérifie les 8 pièces. Ne les agrafe pas, et ne signe pas le formulaire.</span>
              </li>
              <li>
                <strong>Le {formater(rdv)}</strong>
                <span>
                  Viens en personne au consulat de {consulat.ville} avec ton passeport original.
                </span>
              </li>
            </ol>
          )}
          <a className="bouton bouton-secondaire bouton-large" href={lienVers('preparer-dossier')}>
            Préparer mon dossier
          </a>
          <button type="button" className="bouton-texte" onClick={() => onChanger(null)}>
            Effacer la date
          </button>
        </>
      )}
    </section>
  )
}
