// Fiche d'un document (visa ou carte de résident) : affichage, modification et photo.
// Tout reste sur le téléphone (voir src/documents.ts).

import { IconCamera, IconCopy, IconPencil, IconTrash, IconX } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import {
  enregistrerDocument,
  enregistrerPhoto,
  lirePhoto,
  reduirePhoto,
  supprimerPhoto,
  type InfosDocument,
  type TypeDocument,
} from '../documents'
import { joursJusqua } from '../profil'
import { t } from '../langue'

// « 2027-01-16 » -> « 16/01/2027 »
function dateFr(iso: string): string {
  const [a, m, j] = iso.split('-')
  return `${j}/${m}/${a}`
}

// Petite pastille sous le titre : combien de jours avant la date importante
function pastilleDate(type: TypeDocument, infos: InfosDocument) {
  const date = infos[type.dateSuivie]
  if (!date) return null
  const jours = joursJusqua(date)
  const urgent = jours <= 30

  let texte: string
  if (type.id === 'visa') {
    texte =
      jours < 0
        ? t(
            `Date limite d'entrée passée (${dateFr(date)})`,
            `Entry deadline passed (${dateFr(date)})`,
          )
        : t(
            `Entrée au Japon avant le ${dateFr(date)} : encore ${jours} jour${jours > 1 ? 's' : ''}`,
            `Enter Japan before ${dateFr(date)}: ${jours} day${jours > 1 ? 's' : ''} left`,
          )
  } else {
    texte =
      jours < 0
        ? t(`Carte expirée depuis le ${dateFr(date)}`, `Card expired on ${dateFr(date)}`)
        : t(
            `Expire le ${dateFr(date)} : dans ${jours} jour${jours > 1 ? 's' : ''}`,
            `Expires on ${dateFr(date)}: in ${jours} day${jours > 1 ? 's' : ''}`,
          )
  }
  return <p className={`pastille-date ${urgent ? 'pastille-urgente' : ''}`}>{texte}</p>
}

export default function FicheDocument({
  type,
  infosDepart,
}: {
  type: TypeDocument
  infosDepart: InfosDocument | undefined
}) {
  const [infos, setInfos] = useState<InfosDocument | undefined>(infosDepart)
  const [enModification, setEnModification] = useState(false)
  const [brouillon, setBrouillon] = useState<InfosDocument>({})
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [photoEnGrand, setPhotoEnGrand] = useState(false)
  const [copie, setCopie] = useState('')
  const [erreurPhoto, setErreurPhoto] = useState('')

  // Charge la photo enregistrée (s'il y en a une)
  async function chargerPhoto() {
    const blob = await lirePhoto(type.id)
    setPhotoUrl((ancienne) => {
      if (ancienne) URL.revokeObjectURL(ancienne) // libère la mémoire de l'ancienne image
      return blob ? URL.createObjectURL(blob) : null
    })
  }

  useEffect(() => {
    let annule = false
    lirePhoto(type.id).then((blob) => {
      if (!annule && blob) setPhotoUrl(URL.createObjectURL(blob))
    })
    return () => {
      annule = true
    }
  }, [type.id])

  const champsRemplis = type.champs.filter((c) => infos?.[c.cle])

  function commencerModification() {
    setBrouillon({ ...infos })
    setEnModification(true)
  }

  function enregistrer() {
    // On garde seulement les champs remplis
    const propre: InfosDocument = {}
    for (const c of type.champs) {
      const v = brouillon[c.cle]?.trim()
      if (v) propre[c.cle] = v
    }
    const vide = Object.keys(propre).length === 0
    enregistrerDocument(type.id, vide ? null : propre)
    setInfos(vide ? undefined : propre)
    setEnModification(false)
  }

  async function quandPhotoChoisie(fichier: File | undefined) {
    if (!fichier) return
    setErreurPhoto('')
    try {
      await enregistrerPhoto(type.id, await reduirePhoto(fichier))
      await chargerPhoto()
    } catch {
      setErreurPhoto(
        t(
          "La photo n'a pas pu être enregistrée sur ce téléphone.",
          "The photo couldn't be saved on this phone.",
        ),
      )
    }
  }

  async function effacerPhoto() {
    if (!confirm(t('Supprimer la photo de ce document ?', 'Delete the photo of this document?')))
      return
    await supprimerPhoto(type.id)
    await chargerPhoto()
  }

  async function toutEffacer() {
    if (
      !confirm(
        t(
          `Effacer toutes les infos et la photo « ${type.titre} » de ce téléphone ?`,
          `Erase all the details and the photo of “${type.titre}” from this phone?`,
        ),
      )
    )
      return
    enregistrerDocument(type.id, null)
    await supprimerPhoto(type.id)
    await chargerPhoto()
    setInfos(undefined)
    setEnModification(false)
  }

  async function copier(texte: string) {
    try {
      await navigator.clipboard.writeText(texte)
      setCopie(texte)
      setTimeout(() => setCopie(''), 1500)
    } catch {
      // copie impossible (navigateur trop ancien) : rien de grave
    }
  }

  return (
    <section className="fiche-doc">
      <h2 className="fiche-doc-titre">{type.titre}</h2>
      <p className="fiche-doc-sous-titre">{type.sousTitre}</p>
      {infos && !enModification && pastilleDate(type, infos)}

      {/* ---- Affichage ---- */}
      {!enModification && (
        <>
          {champsRemplis.length > 0 ? (
            <dl className="infos-doc">
              {champsRemplis.map((c) => (
                <div key={c.cle} className="info-doc">
                  <dt>{c.libelle}</dt>
                  <dd>
                    <span className={c.copiable ? 'valeur-numero' : undefined}>
                      {c.type === 'date' ? dateFr(infos![c.cle]) : infos![c.cle]}
                    </span>
                    {c.copiable && (
                      <button
                        type="button"
                        className="bouton-copier"
                        onClick={() => copier(infos![c.cle])}
                      >
                        <IconCopy size={18} stroke={1.8} aria-hidden="true" />
                        {copie === infos![c.cle] ? t('Copié !', 'Copied!') : t('Copier', 'Copy')}
                      </button>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="astuce">{t("Rien d'enregistré pour l'instant.", 'Nothing saved yet.')}</p>
          )}

          {photoUrl && (
            <button type="button" className="miniature" onClick={() => setPhotoEnGrand(true)}>
              <img src={photoUrl} alt={t(`Photo : ${type.titre}`, `Photo: ${type.titre}`)} />
              <span>{t('Voir la photo en grand', 'See the photo full size')}</span>
            </button>
          )}

          <button type="button" className="bouton bouton-large" onClick={commencerModification}>
            <IconPencil size={20} stroke={2} aria-hidden="true" />
            {infos ? t('Modifier', 'Edit') : t('Remplir', 'Fill in')}
          </button>
        </>
      )}

      {/* ---- Modification ---- */}
      {enModification && (
        <form
          className="formulaire-doc"
          onSubmit={(e) => {
            e.preventDefault()
            enregistrer()
          }}
        >
          {type.champs.map((c) => (
            <label key={c.cle} className="champ-doc">
              <span className="champ-doc-libelle">{c.libelle}</span>
              <input
                className={c.type === 'date' ? 'champ-date' : 'champ-texte'}
                type={c.type === 'date' ? 'date' : 'text'}
                value={brouillon[c.cle] ?? ''}
                placeholder={c.exemple}
                autoCapitalize={c.copiable ? 'characters' : 'sentences'}
                onChange={(e) => setBrouillon({ ...brouillon, [c.cle]: e.target.value })}
              />
              {c.aide && <span className="champ-doc-aide">{c.aide}</span>}
            </label>
          ))}

          {/* Photo : sur téléphone, propose l'appareil photo ou la galerie */}
          <div className="photo-doc">
            <label className="bouton bouton-secondaire bouton-large">
              <IconCamera size={22} stroke={1.8} aria-hidden="true" />
              {photoUrl
                ? t('Changer la photo', 'Change the photo')
                : t('Ajouter une photo', 'Add a photo')}
              <input
                type="file"
                accept="image/*"
                className="cache"
                onChange={(e) => {
                  quandPhotoChoisie(e.target.files?.[0])
                  e.target.value = '' // permet de rechoisir la même photo
                }}
              />
            </label>
            {photoUrl && (
              <div className="photo-doc-apercu">
                <img src={photoUrl} alt={t(`Photo : ${type.titre}`, `Photo: ${type.titre}`)} />
                <button type="button" className="bouton-texte" onClick={effacerPhoto}>
                  {t('Supprimer la photo', 'Delete the photo')}
                </button>
              </div>
            )}
            {erreurPhoto && <p className="erreur">{erreurPhoto}</p>}
          </div>

          <div className="rangee-boutons">
            <button
              type="button"
              className="bouton bouton-secondaire"
              onClick={() => setEnModification(false)}
            >
              {t('Annuler', 'Cancel')}
            </button>
            <button type="submit" className="bouton">
              {t('Enregistrer', 'Save')}
            </button>
          </div>

          {(infos || photoUrl) && (
            <button type="button" className="bouton-texte bouton-danger" onClick={toutEffacer}>
              <IconTrash size={18} stroke={1.8} aria-hidden="true" />
              {t('Tout effacer pour ce document', 'Erase everything for this document')}
            </button>
          )}
        </form>
      )}

      {/* ---- Photo en plein écran ---- */}
      {photoEnGrand && photoUrl && (
        <div
          className="plein-ecran"
          role="dialog"
          aria-label={t(`Photo : ${type.titre}`, `Photo: ${type.titre}`)}
        >
          <button
            type="button"
            className="plein-ecran-fermer"
            onClick={() => setPhotoEnGrand(false)}
            aria-label={t('Fermer', 'Close')}
          >
            <IconX size={28} stroke={2} />
          </button>
          <img src={photoUrl} alt={t(`Photo : ${type.titre}`, `Photo: ${type.titre}`)} />
        </div>
      )}
    </section>
  )
}
