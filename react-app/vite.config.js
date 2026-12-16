import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base must match the GitHub Pages repo path: https://<user>.github.io/notes/
export default defineConfig({
  base: '/notes/',
  plugins: [react(), tailwindcss()],
})
