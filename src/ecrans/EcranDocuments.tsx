// Écran de documents : affiche les fiches demandées (visa, carte de résident…).
// Utilisé pour « Visa et documents » (avant le départ) et « Carte de résident » (sur place).
// Tout est gardé uniquement sur ce téléphone.

import { IconLock } from '@tabler/icons-react'
import CompteSejour from '../composants/CompteSejour'
import EnTete from '../composants/EnTete'
import FicheDocument from '../composants/FicheDocument'
import { TYPES_DOCUMENTS, lireDocuments, type TypeDocument } from '../documents'
import type { Ecran } from '../navigation'
import { estAuJapon, lireProfil } from '../profil'

type Props = {
  titre: string
  retour: Ecran
  ids: TypeDocument['id'][] // les fiches à afficher
}

export default function EcranDocuments({ titre, retour, ids }: Props) {
  const documents = lireDocuments()
  const types = TYPES_DOCUMENTS.filter((t) => ids.includes(t.id))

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
              <strong>Gardé uniquement sur ce téléphone.</strong> Rien n'est envoyé sur internet,
              même plus tard avec les comptes.
            </p>
            <p>Ça ne remplace pas les originaux : garde toujours tes vrais documents sur toi.</p>
            <p>
              Sur iPhone, ajoute l'appli à l'écran d'accueil : sinon Safari peut effacer ces infos
              si tu n'ouvres pas le site pendant 7 jours.
            </p>
          </div>
        </div>

        {types.map((type) => (
          <FicheDocument key={type.id} type={type} infosDepart={documents[type.id]} />
        ))}

        <p className="verification">
          La lecture automatique des infos depuis la photo arrivera plus tard.
        </p>
      </main>
    </>
  )
}
