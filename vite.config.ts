import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static SPA. Deployable to Vercel / Netlify / GitHub Pages.
// Deployed to GitHub Pages project site: https://jcoleman304.github.io/the-first-30/
// `base` prefixes all built asset URLs. For a custom domain served at the root, change
// this to '/'.
export default defineConfig({
  base: '/the-first-30/',
  plugins: [react()],
  server: { port: 5173 },
})
