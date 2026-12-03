// En haut de l'accueil : la mascotte qui dit « Salut <pseudo> ! », avec le bonjour japonais
// qui change selon l'heure (おはよう le matin, こんにちは la journée, こんばんは le soir).

import { t } from '../langue'
import Mascotte from './Mascotte'

// Le bonjour japonais du moment (heure du téléphone)
export function bonjourJaponais(maintenant: Date): { jp: string; romaji: string; sens: string } {
  const h = maintenant.getHours()
  if (h >= 5 && h < 11)
    return { jp: 'おはよう', romaji: 'ohayō', sens: t('bonjour', 'good morning') }
  if (h >= 11 && h < 18)
    return { jp: 'こんにちは', romaji: 'konnichiwa', sens: t('bonjour', 'hello') }
  return { jp: 'こんばんは', romaji: 'konbanwa', sens: t('bonsoir', 'good evening') }
}

export default function Salut({ pseudo, maintenant }: { pseudo?: string; maintenant: Date }) {
  const bonjour = bonjourJaponais(maintenant)
  return (
    <section className="salut">
      <Mascotte taille={76} className="salut-mascotte" />
      <div className="salut-textes">
        <h2 className="salut-titre">
          {pseudo ? t(`Salut ${pseudo} !`, `Hi ${pseudo}!`) : t('Salut !', 'Hi!')}
        </h2>
        <p className="salut-jp">
          <span lang="ja">{bonjour.jp}</span> ({bonjour.romaji}){t(' : ', ': ')}
          {bonjour.sens}
        </p>
      </div>
    </section>
  )
}
