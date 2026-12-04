// Bas des pages « Mon visa » : les démarches une fois au Japon (renouvellement, changement de
// statut, réentrée) et les mots du visa, avec l'audio. Partagé par Mon visa, Travail et Mariage :
// avec la question « Quel visa ? », la tuile peut ouvrir directement l'une de ces pages.

import { IconId } from '@tabler/icons-react'
import { useVoixJaponaise } from '../audio'
import { AU_JAPON_VISA, AU_JAPON_VISA_EN, MOTS_VISA } from '../data/visas'
import { selonLangue, t } from '../langue'
import AlerteVoix from './AlerteVoix'
import Encadre from './Encadre'
import MotsDeroulants from './MotsDeroulants'

export default function VisaAuJapon() {
  const etatVoix = useVoixJaponaise()
  return (
    <>
      <Encadre
        icone={<IconId size={24} stroke={2} />}
        titre={t('Déjà au Japon ?', 'Already in Japan?')}
      >
        <ul>
          {selonLangue(AU_JAPON_VISA, AU_JAPON_VISA_EN).map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Encadre>

      <MotsDeroulants titre={t('Les mots du visa', 'Visa words')} mots={MOTS_VISA}>
        <p className="astuce">
          {t(
            'Tu les verras sur ta carte de résident et à l’immigration. Touche un mot pour l’écouter.',
            'You will see them on your residence card and at immigration. Tap a word to hear it.',
          )}
        </p>
        <AlerteVoix etat={etatVoix} />
      </MotsDeroulants>
    </>
  )
}
