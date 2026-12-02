// Génération des icônes de l'appli à partir de public/icone.svg.
// Après avoir modifié l'icône : npm run icones

import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

const FOND = '#14161c' // même couleur que le fond de l'appli

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    // Icône iPhone : pas de cadre blanc, on garde le fond sombre
    apple: { sizes: [180], padding: 0, resizeOptions: { background: FOND } },
    // Icône Android « masquable » : le rond rose est déjà dans la zone de sécurité
    maskable: { sizes: [512], padding: 0, resizeOptions: { background: FOND } },
  },
  images: ['public/icone.svg'],
})
