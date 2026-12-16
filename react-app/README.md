# Cursor Computers Academy — React version

React 19 + Vite + Tailwind CSS 4 + React Router (hash routing, works on GitHub Pages).

## Run
```bash
npm install
npm run dev      # http://localhost:5173/notes/
npm run build    # outputs dist/
```

## Structure
- `src/subjects.js` — list of subjects (single place to register a new one)
- `src/data/<subject>/{theory,programs,quiz}.json` — all content (extracted from the original HTML pages)
- `src/pages/` — Home, SubjectIndex, Theory, Programs, Quiz
- `src/components/` — Navbar, CodeBlock (copy button), SqlTable, PageHeader, Footer

## Adding a subject
1. Create `src/data/<slug>/theory.json`, `programs.json`, `quiz.json`
2. Import them and add one entry in `src/subjects.js`

## Deploying to Vercel
1. Import the GitHub repository at vercel.com (Add New -> Project).
2. Set **Root Directory** to `react-app` (Framework Preset: Vite, build `npm run build`, output `dist`).
3. Deploy. Every push to the connected branch redeploys automatically.

`vite.config.js` serves the site from `/` on Vercel (it sets `VERCEL=1`) and from `/notes/` elsewhere.
`vercel.json` rewrites every path to `index.html` so deep links such as `/python/theory/loops` work on reload.
