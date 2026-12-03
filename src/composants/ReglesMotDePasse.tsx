// Sous le champ « mot de passe » (création de compte, nouveau mot de passe) :
// la liste des règles, qui se cochent au fur et à mesure qu'on tape.

import { IconCircle, IconCircleCheckFilled } from '@tabler/icons-react'
import { REGLES_MOT_DE_PASSE } from '../compte/motDePasse'
import { t } from '../langue'

export default function ReglesMotDePasse({ motDePasse, id }: { motDePasse: string; id: string }) {
  return (
    <ul className="regles-mdp" id={id}>
      {REGLES_MOT_DE_PASSE.map((r) => {
        const ok = r.respectee(motDePasse)
        return (
          <li key={r.id} className={ok ? 'regle-ok' : undefined}>
            {ok ? (
              <IconCircleCheckFilled size={18} aria-hidden="true" />
            ) : (
              <IconCircle size={18} stroke={2} aria-hidden="true" />
            )}
            <span>
              {t(r.fr, r.en)}
              <span className="sr-only">
                {ok ? t(' : fait', ': done') : t(' : à faire', ': to do')}
              </span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
