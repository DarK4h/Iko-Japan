// « Mes documents » : infos du visa et de la carte de résident.
//
// ⚠ CES DONNÉES RESTENT SUR LE TÉLÉPHONE. Elles ne doivent JAMAIS être envoyées
// sur internet, ni synchronisées avec les comptes (Firebase) : ce sont des
// documents d'identité, donc des données sensibles.
//
// - Les textes (numéros, dates) sont dans le localStorage (clé « pvt.documents »).
// - Les photos sont dans IndexedDB (base « pvt-documents »), prévue pour les images.

export type ChampDocument = {
  cle: string
  libelle: string
  type: 'texte' | 'date'
  exemple?: string // texte gris d'exemple dans le champ
  aide?: string // petite explication sous le champ
  copiable?: boolean // affiche un bouton « Copier » (numéros)
}

export type TypeDocument = {
  id: 'visa' | 'zairyu'
  titre: string
  sousTitre: string
  champs: ChampDocument[]
  dateSuivie: string // le champ date pour lequel on affiche un compte à rebours
}

export const TYPES_DOCUMENTS: TypeDocument[] = [
  {
    id: 'visa',
    titre: 'Visa vacances-travail',
    sousTitre: "L'autocollant collé dans ton passeport",
    dateSuivie: 'dateLimiteEntree',
    champs: [
      { cle: 'numero', libelle: 'Numéro du visa', type: 'texte', copiable: true },
      { cle: 'type', libelle: 'Type de visa', type: 'texte', exemple: 'Working Holiday' },
      { cle: 'dateDelivrance', libelle: 'Date de délivrance', type: 'date' },
      {
        cle: 'dateLimiteEntree',
        libelle: 'Date limite pour entrer au Japon',
        type: 'date',
        aide: 'Tu dois arriver au Japon avant cette date. Elle est écrite sur le visa.',
      },
      { cle: 'dureeSejour', libelle: 'Durée de séjour', type: 'texte', exemple: '1 an' },
      { cle: 'notes', libelle: 'Notes', type: 'texte' },
    ],
  },
  {
    id: 'zairyu',
    titre: 'Carte de résident',
    sousTitre: '在留カード (zairyū kādo), remise à ton arrivée au Japon',
    dateSuivie: 'dateExpiration',
    champs: [
      {
        cle: 'numero',
        libelle: 'Numéro de carte',
        type: 'texte',
        exemple: 'AB12345678CD',
        aide: '12 caractères : 2 lettres, 8 chiffres, 2 lettres.',
        copiable: true,
      },
      {
        cle: 'statut',
        libelle: 'Statut de séjour',
        type: 'texte',
        exemple: 'Designated Activities (特定活動)',
      },
      { cle: 'dateExpiration', libelle: "Date d'expiration", type: 'date' },
      { cle: 'adresse', libelle: 'Adresse enregistrée', type: 'texte' },
      { cle: 'notes', libelle: 'Notes', type: 'texte' },
    ],
  },
]

// Version anglaise des fiches (appli en anglais) : mêmes champs, textes traduits.
export const TYPES_DOCUMENTS_EN: Record<
  TypeDocument['id'],
  {
    titre: string
    sousTitre: string
    champs: Record<string, Partial<Pick<ChampDocument, 'libelle' | 'exemple' | 'aide'>>>
  }
> = {
  visa: {
    titre: 'Working Holiday visa',
    sousTitre: 'The sticker in your passport',
    champs: {
      numero: { libelle: 'Visa number' },
      type: { libelle: 'Type of visa' },
      dateDelivrance: { libelle: 'Date of issue' },
      dateLimiteEntree: {
        libelle: 'Deadline to enter Japan',
        aide: 'You must arrive in Japan before this date. It is written on the visa.',
      },
      dureeSejour: { libelle: 'Length of stay', exemple: '1 year' },
      notes: { libelle: 'Notes' },
    },
  },
  zairyu: {
    titre: 'Residence card',
    sousTitre: '在留カード (zairyū kādo), given to you when you arrive in Japan',
    champs: {
      numero: {
        libelle: 'Card number',
        aide: '12 characters: 2 letters, 8 digits, 2 letters.',
      },
      statut: { libelle: 'Status of residence' },
      dateExpiration: { libelle: 'Expiry date' },
      adresse: { libelle: 'Registered address' },
      notes: { libelle: 'Notes' },
    },
  },
}

export type InfosDocument = Record<string, string>
export type TousLesDocuments = Partial<Record<TypeDocument['id'], InfosDocument>>

const CLE = 'pvt.documents'

export function lireDocuments(): TousLesDocuments {
  try {
    const brut = localStorage.getItem(CLE)
    return brut ? (JSON.parse(brut) as TousLesDocuments) : {}
  } catch {
    return {}
  }
}

export function enregistrerDocument(id: TypeDocument['id'], infos: InfosDocument | null): void {
  const tous = lireDocuments()
  if (infos) tous[id] = infos
  else delete tous[id]
  try {
    localStorage.setItem(CLE, JSON.stringify(tous))
  } catch {
    // stockage indisponible (navigation privée…)
  }
}

// ---------- Photos (IndexedDB) ----------

function ouvrirBase(): Promise<IDBDatabase> {
  return new Promise((resoudre, rejeter) => {
    const demande = indexedDB.open('pvt-documents', 1)
    demande.onupgradeneeded = () => demande.result.createObjectStore('photos')
    demande.onsuccess = () => resoudre(demande.result)
    demande.onerror = () => rejeter(demande.error)
  })
}

async function transaction<T>(
  mode: IDBTransactionMode,
  action: (magasin: IDBObjectStore) => IDBRequest,
): Promise<T> {
  const base = await ouvrirBase()
  return new Promise((resoudre, rejeter) => {
    const demande = action(base.transaction('photos', mode).objectStore('photos'))
    demande.onsuccess = () => resoudre(demande.result as T)
    demande.onerror = () => rejeter(demande.error)
  })
}

export async function lirePhoto(id: string): Promise<Blob | null> {
  try {
    return (await transaction<Blob | undefined>('readonly', (m) => m.get(id))) ?? null
  } catch {
    return null
  }
}

export function enregistrerPhoto(id: string, photo: Blob): Promise<unknown> {
  return transaction('readwrite', (m) => m.put(photo, id))
}

export function supprimerPhoto(id: string): Promise<unknown> {
  return transaction('readwrite', (m) => m.delete(id))
}

// Efface toutes les photos (« Tout effacer de ce téléphone », case « documents » cochée).
export function supprimerToutesLesPhotos(): Promise<unknown> {
  return transaction('readwrite', (m) => m.clear())
}

// Réduit une photo du téléphone (souvent 4 000 px, plusieurs Mo) à 1 600 px de large maximum :
// elle reste lisible et prend beaucoup moins de place.
export async function reduirePhoto(fichier: File, tailleMax = 1600): Promise<Blob> {
  const image = await createImageBitmap(fichier)
  const echelle = Math.min(1, tailleMax / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * echelle)
  canvas.height = Math.round(image.height * echelle)
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()
  return new Promise((resoudre) =>
    canvas.toBlob((blob) => resoudre(blob ?? fichier), 'image/jpeg', 0.85),
  )
}
