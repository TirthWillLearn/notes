import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Vercel serves the site from the domain root ('/'); GitHub Pages serves it from '/notes/'.
// Vercel sets VERCEL=1 during its builds, so the right base is picked automatically.
export default defineConfig({
  base: process.env.VERCEL ? '/' : '/notes/',
  plugins: [react(), tailwindcss()],
})
