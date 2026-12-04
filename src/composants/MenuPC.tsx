// Menu vertical à gauche, seulement sur grand écran (ordinateur, à partir de 1024 px de large).
// Sur téléphone, il n'est pas affiché du tout : l'appli reste exactement la même.
// Il reprend les modules de l'accueil (ou les étapes du parcours visa avant le visa),
// et met en valeur celui qui est ouvert.

import { IconHome2, IconId, IconLock, IconSettings, IconUserCircle } from '@tabler/icons-react'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { lireDossier } from '../data/dossierPvt'
import { modulesAvantVisa, modulesDuMoment, type Module } from '../modules'
import { lienVers, type Ecran } from '../navigation'
import BoutonTheme from './BoutonTheme'
import Mascotte from './Mascotte'
import {
  avecCarteResident,
  compteARebours,
  estAuJapon,
  etapeDuProfil,
  lireProfil,
  situationDuProfil,
  typeVisaDuProfil,
} from '../profil'
import { t } from '../langue'

// Largeur à partir de laquelle on passe en version ordinateur (même valeur que dans index.css)
const REQUETE_PC = '(min-width: 1024px)'

// Vrai quand l'écran est assez large pour la version ordinateur (suit le redimensionnement)
export function useEcranLarge(): boolean {
  const [large, setLarge] = useState(() => window.matchMedia(REQUETE_PC).matches)
  useEffect(() => {
    const requete = window.matchMedia(REQUETE_PC)
    const quandChange = () => setLarge(requete.matches)
    requete.addEventListener('change', quandChange)
    return () => requete.removeEventListener('change', quandChange)
  }, [])
  return large
}

// Les sous-écrans rangés sous leur module, pour savoir quoi mettre en valeur dans le menu
const PARENT: Partial<Record<Ecran, Ecran>> = {
  kana: 'apprendre',
  tableau: 'apprendre',
  jour: 'apprendre',
  vocabulaire: 'apprendre',
  theme: 'apprendre',
  phrases: 'apprendre',
  situation: 'apprendre',
  flashcards: 'apprendre',
  progression: 'apprendre',
  documents: 'depart',
  assurance: 'depart',
  connaissances: 'reglages',
  rirekisho: 'travail',
  'visa-travail': 'mon-visa',
  'visa-conjoint': 'mon-visa',
}

export default function MenuPC({ ecran }: { ecran: Ecran }) {
  const actif = PARENT[ecran] ?? ecran
  const profil = lireProfil()
  const avantVisa = profil !== null && etapeDuProfil(profil) === 'dossier'
  const modules = avantVisa
    ? modulesAvantVisa(lireDossier())
    : modulesDuMoment(estAuJapon(profil), situationDuProfil(profil), typeVisaDuProfil(profil))
  const compte = compteARebours(profil)

  function lien(vers: Ecran, titre: string, icone: ReactNode, style?: CSSProperties) {
    // « Mon visa » peut ouvrir directement la page d'un visa (visa-travail…) : même module
    const estActif = actif === (PARENT[vers] ?? vers)
    return (
      <a
        className={`menu-pc-lien${estActif ? ' menu-pc-actif' : ''}`}
        href={lienVers(vers)}
        aria-current={estActif ? 'page' : undefined}
        style={style}
      >
        {icone}
        <span>{titre}</span>
      </a>
    )
  }

  function ligneModule(m: Module) {
    const Icone = m.icone
    const c = m.couleur ?? m.id
    const style = {
      '--menu-fond': `var(--m-${c})`,
      '--menu-texte': `var(--m-${c}-texte)`,
    } as CSSProperties
    const icone = <Icone className="menu-pc-icone" size={22} stroke={1.8} aria-hidden="true" />
    if (m.vers && !m.verrou) return <li key={m.id}>{lien(m.vers, m.titre, icone, style)}</li>
    return (
      <li key={m.id}>
        <span className="menu-pc-lien menu-pc-ferme" style={style} aria-disabled="true">
          {icone}
          <span>{m.titre}</span>
          <span className="menu-pc-mention">
            {m.verrou ? (
              <IconLock size={14} stroke={2.2} aria-label={t('Verrouillé', 'Locked')} />
            ) : (
              t('Bientôt', 'Soon')
            )}
          </span>
        </span>
      </li>
    )
  }

  return (
    <aside className="menu-pc" aria-label={t('Menu', 'Menu')}>
      <a className="menu-pc-nom" href={lienVers('accueil')}>
        <Mascotte taille={36} />
        Ikō Japan
      </a>
      <div className="menu-pc-compte">
        <span className="menu-pc-compte-etiquette">{compte.etiquette}</span>
        <span className="menu-pc-compte-titre">{compte.titre}</span>
      </div>

      <nav className="menu-pc-nav">
        <ul>
          <li>
            {lien(
              'accueil',
              t('Accueil', 'Home'),
              <IconHome2 className="menu-pc-icone" size={22} stroke={1.8} aria-hidden="true" />,
            )}
          </li>
          {modules.map(ligneModule)}
        </ul>
      </nav>

      <ul className="menu-pc-bas">
        <li>
          <BoutonTheme className="menu-pc-lien" avecTexte />
        </li>
        {avecCarteResident(profil) && (
          <li>
            {lien(
              'carte',
              t('Carte de résident', 'Residence card'),
              <IconId className="menu-pc-icone" size={22} stroke={1.8} aria-hidden="true" />,
            )}
          </li>
        )}
        <li>
          {lien(
            'compte',
            t('Mon compte', 'My account'),
            <IconUserCircle className="menu-pc-icone" size={22} stroke={1.8} aria-hidden="true" />,
          )}
        </li>
        <li>
          {lien(
            'reglages',
            t('Réglages', 'Settings'),
            <IconSettings className="menu-pc-icone" size={22} stroke={1.8} aria-hidden="true" />,
          )}
        </li>
      </ul>
    </aside>
  )
}
