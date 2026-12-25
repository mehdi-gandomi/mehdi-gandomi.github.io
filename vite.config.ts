import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The frontend builds straight into docs/assets. The entry keeps the fixed
// name app.js/app.css (the static generator adds a content-hash query string
// for cache busting); lazy chunks get hashed names so browsers never serve a
// stale chunk next to a fresh entry. emptyOutDir stays off because docs/
// also holds the committed static files GitHub Pages serves (CNAME, avatar,
// fonts, project images, ...); scripts/clean-assets.mjs removes the previous
// build's hashed chunks before each build.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app.js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: assetInfo =>
          assetInfo.names?.includes('index.css')
            ? 'assets/app.css'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
})
