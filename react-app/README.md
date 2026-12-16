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
3. Add the language name to `LANG` in `src/pages/Programs.jsx` and an icon in `src/components/SubjectIcon.jsx`

A program's `output` is `{"type":"text","text":"..."}`, `{"type":"table",...}` (SQL) or `{"type":"preview"}`. With `preview` the website shows the solution's HTML live in a sandboxed frame; this is used for the HTML and CSS subjects. Code examples written as `HTML`, plain `JavaScript` or `Python` get a **Try it** editor.

## Deploying to Vercel
1. Import the GitHub repository at vercel.com (Add New -> Project).
2. Set **Root Directory** to `react-app` (Framework Preset: Vite, build `npm run build`, output `dist`).
3. Deploy. Every push to the connected branch redeploys automatically.

`vite.config.js` serves the site from `/` on Vercel (it sets `VERCEL=1`) and from `/notes/` elsewhere.
`vercel.json` rewrites every path to `index.html` so deep links such as `/python/theory/loops` work on reload.

## Quiz data format
Each question in `src/data/<subject>/quiz.json`:
```json
{ "question": "...", "options": ["A", "B", "C", "D"], "answer": 0, "explanation": "Why the answer is correct (shown after answering and in the review).", "level": "easy" }
```
`answer` is the index of the correct option. `explanation` is optional; the quiz works without it. `level` is `easy`, `medium` or `hard` and drives the practice levels; the Final Test uses every question (shuffled, no hints until the end, pass mark 60%, set by `PASS` in `src/pages/Quiz.jsx`).

## Dark mode
The site opens in light mode. The toggle in the navbar switches to dark; the choice is saved in `localStorage` (`cca-theme`). Colours come from the tokens in `src/index.css` (`:root` and `.dark`).
