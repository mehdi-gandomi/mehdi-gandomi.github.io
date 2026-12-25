import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The frontend builds straight into docs/assets with fixed file names; the
// static generator (scripts/site.mjs) then rewrites docs/**/*.html and adds
// a content-hash query string for cache busting. emptyOutDir stays off
// because docs/ also holds the committed static files GitHub Pages serves
// (CNAME, avatar, fonts, project images, ...).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/app[extname]',
      },
    },
  },
})
