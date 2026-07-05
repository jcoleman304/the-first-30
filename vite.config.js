import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Static SPA. Deployable to Vercel / Netlify / GitHub Pages.
// If deploying to a GitHub Pages project path, set base to '/<repo>/'.
export default defineConfig({
    plugins: [react()],
    server: { port: 5173 },
});
