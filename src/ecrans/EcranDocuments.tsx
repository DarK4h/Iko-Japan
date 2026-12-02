// Sous-menu « Visa et documents » : les fiches visa et carte de résident.
// Tout est gardé uniquement sur ce téléphone.

import { IconLock } from '@tabler/icons-react'
import EnTete from '../composants/EnTete'
import FicheDocument from '../composants/FicheDocument'
import { TYPES_DOCUMENTS, lireDocuments } from '../documents'

export default function EcranDocuments() {
  const documents = lireDocuments()

  return (
    <>
      <EnTete titre="Visa et documents" retour="depart" />
      <main className="contenu">
        <div className="info-securite">
          <IconLock size={24} stroke={2} aria-hidden="true" />
          <div>
            <p>
              <strong>Gardé uniquement sur ce téléphone.</strong> Rien n'est envoyé sur internet,
              même plus tard avec les comptes.
            </p>
            <p>
              Ça ne remplace pas les originaux : au Japon, garde toujours ta vraie carte de
              résident sur toi.
            </p>
            <p>
              Sur iPhone, ajoute l'appli à l'écran d'accueil : sinon Safari peut effacer ces infos
              si tu n'ouvres pas le site pendant 7 jours.
            </p>
          </div>
        </div>

        {TYPES_DOCUMENTS.map((type) => (
          <FicheDocument key={type.id} type={type} infosDepart={documents[type.id]} />
        ))}

        <p className="verification">
          La lecture automatique des infos depuis la photo arrivera plus tard.
        </p>
      </main>
    </>
  )
}
