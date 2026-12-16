import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Runner from '../components/Runner.jsx'
import HtmlRunner from '../components/HtmlRunner.jsx'
import { TerminalIcon } from '../components/icons.jsx'
import { usePageMeta } from '../usePageMeta.js'
import { META } from '../seoText.js'

const LANGS = {
  python: { label: 'Python', code: `# Edit this code and press Run\nname = input("Your name: ")\nprint("Hello,", name + "!")\n\nfor i in range(1, 6):\n    print(i, "x 7 =", i * 7)\n` , input: 'Asha' },
  javascript: { label: 'JavaScript', code: `// Edit this code and press Run\nconst names = ["Asha", "Ravi", "Meera"];\n\nfor (const n of names) {\n  console.log("Hello, " + n + "!");\n}\n\nconsole.log(names.map((n) => n.length));\n` },
  html: { label: 'HTML + CSS', code: `<style>\n  .card { max-width: 260px; padding: 16px; border-radius: 12px; background: #eaf3ff; text-align: center; }\n  button { padding: 8px 16px; border: 0; border-radius: 8px; background: #1769c2; color: white; cursor: pointer; }\n</style>\n\n<div class="card">\n  <h2>Hello!</h2>\n  <p>Edit this code and press Run.</p>\n  <button onclick="this.textContent = 'Clicked'">Click me</button>\n</div>\n` },
}
const KEY = (l) => `cca-playground-${l}`

export default function Playground() {
  usePageMeta(META.playground())
  const [params, setParams] = useSearchParams()
  const lang = LANGS[params.get('lang')] ? params.get('lang') : 'python'
  const [code, setCode] = useState(() => localStorage.getItem(KEY(lang)) ?? LANGS[lang].code)

  useEffect(() => { setCode(localStorage.getItem(KEY(lang)) ?? LANGS[lang].code) }, [lang])
  useEffect(() => { document.title = 'Code Playground – Cursor Computers Academy' }, [])
  const change = (v) => { setCode(v); try { localStorage.setItem(KEY(lang), v) } catch { /* storage unavailable */ } }

  return (
    <main className="mx-auto max-w-[1100px] px-4 pb-14 pt-8 sm:px-6">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><TerminalIcon size={24} /></span>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Code Playground</h1>
          <p className="mt-1 text-muted">Write and run Python, JavaScript or HTML and CSS right here in your browser. Nothing is installed and nothing is sent to a server.</p>
        </div>
      </div>

      <div role="tablist" aria-label="Language" className="mt-6 inline-flex rounded-lg border border-line bg-brand-50/50 p-1">
        {Object.entries(LANGS).map(([k, v]) => (
          <button key={k} role="tab" aria-selected={k === lang} onClick={() => setParams({ lang: k }, { replace: true })}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${k === lang ? 'bg-white text-brand-700 shadow-card' : 'text-muted hover:text-ink'}`}>{v.label}</button>
        ))}
      </div>

      <div className="mt-4">
        {lang === 'html'
          ? <HtmlRunner key={lang} code={code} onChange={change} initial={LANGS[lang].code} minRows={14} />
          : <Runner key={lang} lang={lang} code={code} onChange={change} initial={LANGS[lang].code} minRows={14} />}
      </div>

      <div className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
        <p className="rounded-lg border border-line bg-white p-4"><strong className="text-ink">Saved for you.</strong> Your code is kept in this browser, so it's still here next time.</p>
        <p className="rounded-lg border border-line bg-white p-4"><strong className="text-ink">Safe to experiment.</strong> Stuck in a loop? Press Stop. Programs also stop on their own after 20 seconds.</p>
        <p className="rounded-lg border border-line bg-white p-4"><strong className="text-ink">Try the examples.</strong> Every Python, JavaScript and HTML example in the <Link to="/python/theory" className="font-semibold text-brand-700 hover:underline">notes</Link> has a Try it button.</p>
      </div>
      <p className="mt-4 text-xs text-muted">Java, PHP and SQL can't run in a browser without a server, so those examples are read-only.</p>
    </main>
  )
}
