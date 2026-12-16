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

## Deploying to GitHub Pages
Build with `npm run build` and publish `react-app/dist` (a workflow using `actions/upload-pages-artifact` with `path: react-app/dist` after `npm ci && npm run build` in `react-app/`).
