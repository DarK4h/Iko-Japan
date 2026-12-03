// Champ « mot de passe » avec un bouton « Voir » pour afficher ce qu'on vient de taper.
// Le mot de passe se recache tout seul quand on quitte l'écran.

import { IconEye, IconEyeOff } from '@tabler/icons-react'
import { useState } from 'react'
import { t } from '../langue'

type Props = {
  value: string
  onChange: (valeur: string) => void
  autoComplete: 'new-password' | 'current-password'
  describedBy?: string
}

export default function ChampMotDePasse({ value, onChange, autoComplete, describedBy }: Props) {
  const [visible, setVisible] = useState(false)
  return (
    <span className="champ-mdp">
      <input
        className="champ-texte"
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={describedBy}
      />
      <button
        type="button"
        className="champ-mdp-voir"
        aria-pressed={visible}
        aria-label={t('Afficher le mot de passe', 'Show the password')}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? (
          <IconEyeOff size={20} stroke={1.8} aria-hidden="true" />
        ) : (
          <IconEye size={20} stroke={1.8} aria-hidden="true" />
        )}
        <span aria-hidden="true">{visible ? t('Cacher', 'Hide') : t('Voir', 'Show')}</span>
      </button>
    </span>
  )
}
