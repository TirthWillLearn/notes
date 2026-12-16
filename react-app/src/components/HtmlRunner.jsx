import { useRef, useState } from 'react'
import Preview from './Preview.jsx'
import { PlayIcon, ResetIcon } from './icons.jsx'

/** Editable HTML + Run / Reset with the result shown underneath. */
export default function HtmlRunner({ code, onChange, initial, minRows = 8, embedded = false }) {
  const [shown, setShown] = useState(code) // what the preview currently displays; changes when Run is pressed
  const [version, setVersion] = useState(0)
  const area = useRef(null)
  const go = () => { setShown(code); setVersion((v) => v + 1) }
  const reset = () => { onChange(initial); setShown(initial); setVersion((v) => v + 1) }

  const onKeyDown = (e) => {
    const el = e.target
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); go(); return }
    if (e.key === 'Tab') {
      e.preventDefault()
      const { selectionStart: a, selectionEnd: b } = el
      onChange(code.slice(0, a) + '  ' + code.slice(b))
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + 2 })
    } else if (e.key === 'Enter') { // keep the indentation of the current line
      e.preventDefault()
      const a = el.selectionStart, b = el.selectionEnd
      const line = code.slice(code.lastIndexOf('\n', a - 1) + 1, a)
      const indent = line.match(/^\s*/)[0] + (/[>{]\s*$/.test(line) && !/<\/\w+>\s*$/.test(line) ? '  ' : '')
      onChange(code.slice(0, a) + '\n' + indent + code.slice(b))
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + 1 + indent.length })
    }
  }

  const lines = code.split('\n').length
  return (
    <div className="overflow-hidden rounded-xl border border-[#1b2a44] bg-[#0f1b2e] shadow-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2">
        <button type="button" onClick={go} className="inline-flex items-center gap-1.5 rounded-md bg-gold-400 px-3.5 py-1.5 text-sm font-semibold text-ink hover:bg-gold-500"><PlayIcon size={14} />Run</button>
        <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 text-xs font-medium text-[#dbe6f7] hover:bg-white/20"><ResetIcon size={14} />Reset</button>
        <span className="ml-auto hidden text-[11px] text-[#7f93b2] sm:inline">⌘/Ctrl + Enter to run</span>
      </div>
      <div className="flex">
        <div aria-hidden className="select-none border-r border-white/5 px-3 py-3 text-right font-mono text-[13px] leading-[1.75] text-[#7589ab] sm:text-sm">
          {Array.from({ length: Math.max(lines, minRows) }, (_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <textarea ref={area} value={code} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label="HTML code editor" rows={Math.max(lines, minRows)}
          style={{ maxHeight: embedded ? 420 : 560 }}
          className="block min-w-0 flex-1 resize-none overflow-auto whitespace-pre bg-transparent px-4 py-3 font-mono text-[13px] leading-[1.75] text-[#e6edf8] outline-none sm:text-sm" />
      </div>
      <div className="border-t border-white/10 bg-[#0b1626] px-4 py-3">
        <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#9db0cc]">Result</div>
        <Preview key={version} code={shown} />
      </div>
    </div>
  )
}
