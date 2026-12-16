import { useEffect, useRef, useState } from 'react'
import { useRunner } from '../runner/useRunner.js'
import { PlayIcon, ResetIcon, StopIcon } from './icons.jsx'

const usesInput = (code, lang) => lang === 'python' && /\binput\s*\(/.test(code)

/** Editable code + Run / Stop / Reset + output, running fully in the browser (no server). */
export default function Runner({ lang, code, onChange, initial, minRows = 8, embedded = false }) {
  const { running, status, out, ms, failed, run, stop, clear } = useRunner(lang)
  const [stdin, setStdin] = useState('')
  const area = useRef(null)
  const needsInput = usesInput(code, lang)
  const reset = () => { onChange(initial); clear() }
  const go = () => !running && run(code, stdin)

  // grow the editor with its content
  useEffect(() => {
    const el = area.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, embedded ? 420 : 560)}px`
  }, [code, embedded])

  const onKeyDown = (e) => {
    const el = e.target
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); go(); return }
    if (e.key === 'Tab') {
      e.preventDefault()
      const { selectionStart: a, selectionEnd: b } = el
      onChange(code.slice(0, a) + '    ' + code.slice(b))
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + 4 })
    } else if (e.key === 'Enter') { // keep the indentation of the current line (and add one level after ':' or '{')
      e.preventDefault()
      const a = el.selectionStart, b = el.selectionEnd
      const line = code.slice(code.lastIndexOf('\n', a - 1) + 1, a)
      const indent = line.match(/^\s*/)[0] + (/[:{(\[]\s*$/.test(line) ? '    ' : '')
      onChange(code.slice(0, a) + '\n' + indent + code.slice(b))
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = a + 1 + indent.length })
    }
  }

  const lines = code.split('\n').length
  return (
    <div className="overflow-hidden rounded-xl border border-[#1b2a44] bg-[#0f1b2e] shadow-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2">
        {running
          ? <button type="button" onClick={stop} className="inline-flex items-center gap-1.5 rounded-md bg-red-500 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-red-600"><StopIcon size={14} />Stop</button>
          : <button type="button" onClick={go} className="inline-flex items-center gap-1.5 rounded-md bg-gold-400 px-3.5 py-1.5 text-sm font-semibold text-ink hover:bg-gold-500"><PlayIcon size={14} />Run</button>}
        <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 text-xs font-medium text-[#dbe6f7] hover:bg-white/20"><ResetIcon size={14} />Reset</button>
        <span className="ml-auto hidden text-[11px] text-[#7f93b2] sm:inline">⌘/Ctrl + Enter to run</span>
      </div>

      <div className="flex">
        <div aria-hidden className="select-none border-r border-white/5 px-3 py-3 text-right font-mono text-[13px] leading-[1.75] text-[#7589ab] sm:text-sm">
          {Array.from({ length: Math.max(lines, minRows) }, (_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <textarea ref={area} value={code} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label={`${lang} code editor`} rows={minRows}
          className="block min-w-0 flex-1 resize-none overflow-auto whitespace-pre bg-transparent px-4 py-3 font-mono text-[13px] leading-[1.75] text-[#e6edf8] outline-none sm:text-sm" />
      </div>

      {needsInput && (
        <div className="border-t border-white/10 px-4 py-3">
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#9db0cc]">Input <span className="font-normal normal-case tracking-normal text-[#7f93b2]">(one value per line, used by input())</span></label>
          <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={2} spellCheck={false} placeholder="e.g. 25"
            className="w-full resize-y rounded-md border border-white/10 bg-[#0b1626] px-3 py-2 font-mono text-sm text-[#e6edf8] outline-none placeholder:text-[#7589ab] focus:border-gold-400/60" />
        </div>
      )}

      <div className="border-t border-white/10 bg-[#0b1626] px-4 py-3">
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#9db0cc]">
          <span>Output</span>
          {!running && ms != null && <span className={`font-normal normal-case tracking-normal ${failed ? 'text-red-300' : 'text-emerald-300'}`}>{failed ? 'Finished with errors' : 'Finished'} · {ms} ms</span>}
        </div>
        <pre aria-live="polite" className="m-0 max-h-80 min-h-[3.25rem] overflow-auto whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed sm:text-sm">
          {status && <span className="text-[#9db0cc]">{status}{'\n'}</span>}
          {out.map((o, i) => <span key={i} className={o.type === 'err' ? 'text-red-300' : 'text-[#e6edf8]'}>{o.text}</span>)}
          {!out.length && !status && <span className="text-[#7589ab]">{running ? 'Running…' : 'Click Run to see the output here.'}</span>}
        </pre>
      </div>
    </div>
  )
}
