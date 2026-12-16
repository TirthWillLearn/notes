import { useMemo, useState } from 'react'
import { highlight } from '../highlight.js'
import { CheckIcon, CopyIcon } from './icons.jsx'
import { Highlight } from './Highlight.jsx'

const COLORS = { keyword: '#7db8ff', string: '#f2c75c', number: '#ffb86b', comment: '#6b7a90', function: '#8fd3c8', variable: '#cfe2fa' }

export default function CodeBlock({ code, lang, words }) {
  const [copied, setCopied] = useState(false)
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
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 font-medium text-[#dbe6f7] transition hover:bg-white/20">
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}{copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="overflow-x-auto py-3.5">
        <pre className="m-0 min-w-max font-mono text-[13px] leading-[1.75] text-[#e6edf8] sm:text-sm">
          {lines.map((ln, i) => (
            <div key={i} className="flex px-4">
              <span className="mr-4 w-6 shrink-0 select-none text-right text-[#51627f]">{i + 1}</span>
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
