import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /roll-call/, so all asset URLs must be
  // prefixed accordingly.
  base: '/roll-call/',
  plugins: [react(), tailwindcss()],
})
