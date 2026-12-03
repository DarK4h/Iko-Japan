// Réglage compact : une ligne « Nom du réglage … choix actuel ⌄ ». Un appui ouvre la liste
// des choix juste en dessous ; choisir referme la liste. Utilisé dans les Réglages
// (langue, affichage, situation, étape, niveau) pour un écran plus aéré.

import { IconCheck, IconChevronDown } from '@tabler/icons-react'
import { useId, useState, type ReactNode } from 'react'
import { couleursModule } from '../modules'

export type OptionListe<T extends string> = {
  id: T
  texte: string
  detail?: string // petite ligne d'explication sous le choix
  court?: string // texte plus court affiché sur la ligne fermée (ex. « Auto »)
  lang?: string // langue du texte, si elle diffère de celle de l'appli (ex. « English »)
}

type Props<T extends string> = {
  titre: string
  options: OptionListe<T>[]
  valeur: T | null
  onChoisir: (id: T) => void
  icone?: ReactNode // petite icône colorée à gauche du nom
  couleur?: string // couleur d'un module pour l'icône (ex. « pratique »)
}

export default function ChoixListe<T extends string>({
  titre,
  options,
  valeur,
  onChoisir,
  icone,
  couleur,
}: Props<T>) {
  const [ouvert, setOuvert] = useState(false)
  const idListe = useId()
  const actuelle = options.find((o) => o.id === valeur)

  return (
    <div className={`choix-liste${ouvert ? ' choix-liste-ouvert' : ''}`}>
      <button
        type="button"
        className="choix-liste-ligne"
        aria-expanded={ouvert}
        aria-controls={idListe}
        onClick={() => setOuvert((o) => !o)}
      >
        {icone && (
          <span
            className="choix-liste-icone"
            style={couleur ? couleursModule(couleur) : undefined}
            aria-hidden="true"
          >
            {icone}
          </span>
        )}
        <span className="choix-liste-titre">{titre}</span>
        <span className="choix-liste-valeur" lang={actuelle?.lang}>
          {actuelle ? (actuelle.court ?? actuelle.texte) : '—'}
        </span>
        <IconChevronDown className="choix-liste-fleche" size={20} stroke={2} aria-hidden="true" />
      </button>
      {ouvert && (
        <ul className="choix-liste-options" id={idListe}>
          {options.map((o) => {
            const choisi = o.id === valeur
            return (
              <li key={o.id}>
                <button
                  type="button"
                  className={`choix-liste-option${choisi ? ' choix-liste-choisi' : ''}`}
                  aria-pressed={choisi}
                  lang={o.lang}
                  onClick={() => {
                    onChoisir(o.id)
                    setOuvert(false)
                  }}
                >
                  <span className="choix-liste-texte">
                    <span>{o.texte}</span>
                    {o.detail && <span className="option-sous-texte">{o.detail}</span>}
                  </span>
                  {choisi && <IconCheck size={20} stroke={2.4} aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
