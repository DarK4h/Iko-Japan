// Règles d'un mot de passe solide, pour créer un compte ou choisir un nouveau mot de passe.
// Tous les caractères sont permis (accents, espaces, emoji…) : on vérifie seulement qu'il y a
// assez de variété. La connexion à un compte existant, elle, n'est pas concernée.

export type RegleMotDePasse = {
  id: string
  fr: string
  en: string
  respectee: (motDePasse: string) => boolean
}

export const LONGUEUR_MIN = 8

export const REGLES_MOT_DE_PASSE: RegleMotDePasse[] = [
  {
    id: 'longueur',
    fr: `${LONGUEUR_MIN} caractères minimum`,
    en: `At least ${LONGUEUR_MIN} characters`,
    // [...m] compte un emoji comme un seul caractère
    respectee: (m) => [...m].length >= LONGUEUR_MIN,
  },
  {
    id: 'majuscule',
    fr: 'Une lettre majuscule',
    en: 'An uppercase letter',
    respectee: (m) => /\p{Lu}/u.test(m),
  },
  {
    id: 'minuscule',
    fr: 'Une lettre minuscule',
    en: 'A lowercase letter',
    respectee: (m) => /\p{Ll}/u.test(m),
  },
  {
    id: 'chiffre',
    fr: 'Un chiffre',
    en: 'A number',
    respectee: (m) => /\p{Nd}/u.test(m),
  },
  {
    id: 'special',
    fr: 'Un caractère spécial (! ? @ # € % & * - _ …)',
    en: 'A special character (! ? @ # € % & * - _ …)',
    // tout ce qui n'est ni une lettre, ni un chiffre, ni un espace
    respectee: (m) => /[^\p{L}\p{N}\s]/u.test(m),
  },
]

export function motDePasseValide(motDePasse: string): boolean {
  return REGLES_MOT_DE_PASSE.every((r) => r.respectee(motDePasse))
}
