import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // En ligne, l'appli vit à https://dark4h.github.io/Iko-Japan/ :
  // la version construite (et npm run apercu) cherche donc ses fichiers sous /Iko-Japan/.
  // (Ce nom doit être celui du dépôt GitHub.)
  // En développement (npm run dev), on garde l'adresse simple http://localhost:5173/
  base: command === 'build' || isPreview ? '/Iko-Japan/' : '/',

  plugins: [
    react(),

    // Transforme le site en appli installable qui marche hors ligne (PWA).
    // Le « service worker » garde une copie de l'appli sur le téléphone.
    // Il n'est actif que dans la version construite (npm run build), pas avec npm run dev.
    VitePWA({
      registerType: 'autoUpdate', // une nouvelle version s'installe toute seule
      includeAssets: ['favicon.ico', 'icone.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Ikō Japan',
        short_name: 'Ikō Japan',
        description:
          'Ton compagnon pour aller au Japon : apprendre le japonais, préparer le départ, s’installer.',
        lang: 'fr',
        start_url: '.',
        scope: '.',
        display: 'standalone', // plein écran, sans la barre du navigateur
        orientation: 'portrait',
        theme_color: '#ffffff',
        background_color: '#f3f4f7',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Tout ce qui est gardé pour le hors ligne
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        // Sauf la carte d'« À proximité » (lourde, et inutile hors ligne : elle a besoin d'internet)
        globIgnores: ['**/CarteProximite-*'],
      },
    }),
  ],
}))
