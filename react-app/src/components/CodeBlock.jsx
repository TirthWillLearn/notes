import { useMemo, useState } from 'react'
import { highlight } from '../highlight.js'
import { CheckIcon, CopyIcon, PlayIcon } from './icons.jsx'
import Runner from './Runner.jsx'
import HtmlRunner from './HtmlRunner.jsx'
import { Highlight } from './Highlight.jsx'

const COLORS = { keyword: '#7db8ff', string: '#f2c75c', number: '#ffb86b', comment: '#8392ab', function: '#8fd3c8', variable: '#cfe2fa' }

// Which "Try it" editor fits this example: Python and plain JavaScript run in a worker, HTML shows a live result.
const BROWSER_ONLY = /\b(document|window|alert|prompt|confirm|localStorage|sessionStorage|navigator|location|XMLHttpRequest|addEventListener|requestAnimationFrame)\b|^\s*(import|export)\s|\brequire\s*\(/m
const tryKind = (code, lang) => lang === 'Python' ? 'python' : lang === 'HTML' ? 'html' : lang === 'JavaScript' && !BROWSER_ONLY.test(code) ? 'javascript' : null

export default function CodeBlock({ code, lang, words }) {
  const [copied, setCopied] = useState(false)
  const [trying, setTrying] = useState(false)
  const [draft, setDraft] = useState(code)
  const kind = tryKind(code, lang)
  const runnable = !!kind
  const lines = useMemo(() => highlight(code, lang), [code, lang])
  const copy = async () => {
    try { await navigator.clipboard.writeText(code) } catch { /* clipboard unavailable */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#1b2a44] bg-[#0f1b2e] shadow-card">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-[#9db0cc]">
        <span className="font-semibold tracking-wide">{lang}</span>
        <span className="flex items-center gap-2">
          {runnable && <button type="button" onClick={() => { setDraft(code); setTrying(!trying) }} aria-pressed={trying} className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-semibold transition ${trying ? 'bg-gold-400 text-ink' : 'bg-gold-400/90 text-ink hover:bg-gold-400'}`}><PlayIcon size={12} />{trying ? 'Close' : 'Try it'}</button>}
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 font-medium text-[#dbe6f7] transition hover:bg-white/20">
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}{copied ? 'Copied' : 'Copy'}
        </button>
        </span>
      </div>
      {trying && (
        <div className="p-3">
          {kind === 'html'
            ? <HtmlRunner code={draft} onChange={setDraft} initial={code} minRows={Math.min(Math.max(code.split('\n').length + 1, 3), 14)} embedded />
            : <Runner lang={kind} code={draft} onChange={setDraft} initial={code} minRows={Math.min(Math.max(code.split('\n').length + 1, 3), 14)} embedded />}
        </div>
      )}
      <div className={`overflow-x-auto py-3.5 ${trying ? 'hidden' : ''}`}>
        <pre className="m-0 min-w-max font-mono text-[13px] leading-[1.75] text-[#e6edf8] sm:text-sm">
          {lines.map((ln, i) => (
            <div key={i} className="flex px-4">
              <span className="mr-4 w-6 shrink-0 select-none text-right text-[#7589ab]">{i + 1}</span>
              <code className="whitespace-pre !border-0 !bg-transparent !p-0 !text-inherit">
                {ln.length ? ln.map((tk, j) => <span key={j} style={tk.c ? { color: COLORS[tk.c], fontStyle: tk.c === 'comment' ? 'italic' : undefined } : undefined}><Highlight text={tk.t} words={words} /></span>) : ' '}
              </code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}
