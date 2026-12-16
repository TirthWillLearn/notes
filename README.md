# Cursor Computers Academy

Free computer science learning for students: structured **theory notes**, **programs with output** and **quizzes with explanations** for Python, MySQL, Core Java, PHP, Advanced Java, HTML, CSS and JavaScript, plus an in-browser code playground (Python, JavaScript and HTML/CSS).

The site is a React app in [`react-app/`](react-app/) and is hosted on Vercel.

## Run it locally

```bash
cd react-app
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173/notes/).

## Where things are

- `react-app/src/data/<subject>/theory.json`, `programs.json`, `quiz.json`: all the content. To add or fix a topic, program or quiz question, edit these files.
- `react-app/src/`: pages, components, search, dark mode and the code runner.
- `react-app/README.md`: developer notes (project structure, adding a subject, quiz data format, deploying to Vercel).

## History

This site started as plain HTML, CSS and JavaScript pages. They were replaced by the React app; the old pages are still available in the git history.
