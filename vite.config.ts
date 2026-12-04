import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// En développement, /api est relayé vers le serveur du classement (node serveur.js, port 8046).
// S'il ne tourne pas, le jeu garde le classement dans le navigateur.
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        // Bibliothèques dans des fichiers séparés, mis en cache d'une version à l'autre.
        codeSplitting: {
          groups: [
            { name: 'mui', test: /node_modules[\\/](@mui|@emotion)/ },
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)/ },
          ],
        },
      },
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8046',
    },
  },
})
