import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from /<repo-name>/, dev stays at /
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/mission-control-portfolio/' : '/',
  plugins: [react(), tailwindcss()],
}))
