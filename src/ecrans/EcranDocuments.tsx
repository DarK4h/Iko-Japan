// Écran de documents : affiche les fiches demandées (visa, carte de résident…).
// Utilisé pour « Visa et documents » (avant le départ) et « Carte de résident » (sur place).
// Tout est gardé uniquement sur ce téléphone.

import { IconLock } from '@tabler/icons-react'
import CompteSejour from '../composants/CompteSejour'
import EnTete from '../composants/EnTete'
import FicheDocument from '../composants/FicheDocument'
import { TYPES_DOCUMENTS, TYPES_DOCUMENTS_EN, lireDocuments, type TypeDocument } from '../documents'
import { langue, t } from '../langue'
import type { Ecran } from '../navigation'
import { estAuJapon, lireProfil } from '../profil'

type Props = {
  titre: string
  retour: Ecran
  ids: TypeDocument['id'][] // les fiches à afficher
}

export default function EcranDocuments({ titre, retour, ids }: Props) {
  const documents = lireDocuments()
  const types = TYPES_DOCUMENTS.filter((d) => ids.includes(d.id)).map((d) => {
    // En anglais : mêmes champs (mêmes clés), textes traduits
    const en = TYPES_DOCUMENTS_EN[d.id]
    if (langue() !== 'en') return d
    return {
      ...d,
      titre: en.titre,
      sousTitre: en.sousTitre,
      champs: d.champs.map((c) => ({ ...c, ...en.champs[c.cle] })),
    }
  })

  return (
    <>
      <EnTete titre={titre} retour={retour} />
      <main className="contenu">
        {/* Carte de résident, une fois au Japon : combien de temps il reste */}
        {ids.includes('zairyu') && estAuJapon(lireProfil()) && <CompteSejour />}

        <div className="info-securite">
          <IconLock size={24} stroke={2} aria-hidden="true" />
          <div>
            <p>
              <strong>{t('Gardé uniquement sur ce téléphone.', 'Kept only on this phone.')}</strong>{' '}
              {t(
                "Rien n'est envoyé sur internet, même plus tard avec les comptes.",
                'Nothing is sent over the internet, not even with accounts.',
              )}
            </p>
            <p>
              {t(
                'Ça ne remplace pas les originaux : garde toujours tes vrais documents sur toi.',
                "This doesn't replace the originals: always carry your real documents.",
              )}
            </p>
            <p>
              {t(
                "Sur iPhone, ajoute l'appli à l'écran d'accueil : sinon Safari peut effacer ces infos si tu n'ouvres pas le site pendant 7 jours.",
                "On iPhone, add the app to your home screen: otherwise Safari may erase this information if you don't open the site for 7 days.",
              )}
            </p>
          </div>
        </div>

        {types.map((type) => (
          <FicheDocument key={type.id} type={type} infosDepart={documents[type.id]} />
        ))}

        <p className="verification">
          {t(
            'La lecture automatique des infos depuis la photo arrivera plus tard.',
            'Reading the details automatically from the photo will come later.',
          )}
        </p>
      </main>
    </>
  )
}
