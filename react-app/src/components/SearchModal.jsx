import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { search } from '../search.js'
import { SearchIcon } from './icons.jsx'
import { Highlight } from './Highlight.jsx'

export function Results({ items, active, onPick, onHover }) {
  if (!items.length) return null
  return (
    <ul role="listbox" className="max-h-[26rem] overflow-y-auto py-1.5">
      {items.map((r, i) => (
        <li key={r.to} role="option" aria-selected={i === active}>
          <button type="button" onMouseEnter={() => onHover?.(i)} onClick={() => onPick(r)}
            className={`block w-full px-4 py-2.5 text-left ${i === active ? 'bg-brand-50' : ''}`}>
            <span className="flex items-center justify-between gap-3">
              <span className={`truncate text-sm font-semibold ${i === active ? 'text-brand-700' : 'text-ink'}`}><Highlight text={r.title} words={r.words} /></span>
              <span className="shrink-0 text-[11px] text-muted">{r.subject} · {r.type}</span>
            </span>
            {r.snippet && <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-slate-500"><Highlight text={r.snippet} words={r.words} /></span>}
          </button>
        </li>
      ))}
    </ul>
  )
}

export default function SearchModal({ onClose }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const nav = useNavigate()
  const ref = useRef(null)
  const items = search(q, 10)
  const typed = q.trim().length > 0
  useEffect(() => { ref.current?.focus() }, [])
  const go = (r) => { onClose(); nav(r.to) }
  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, items.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && items[active]) go(items[active])
  }
  return (
    <div className="fixed inset-0 z-[2000] flex items-start justify-center bg-ink/40 px-4 pt-[12vh]" onMouseDown={onClose}>
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-white shadow-pop" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Search">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon className="text-muted" />
          <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setActive(0) }} onKeyDown={onKey}
            placeholder="Search topics, programs, quizzes..." className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted" />
          <kbd className="rounded border border-line px-1.5 py-0.5 text-[11px] text-muted">Esc</kbd>
        </div>
        {typed && !items.length && <p className="px-4 py-8 text-center text-sm text-muted">No results for “{q}”.</p>}
        {!typed && <p className="px-4 py-8 text-center text-sm text-muted">Search inside all notes, code examples and programs.</p>}
        <Results items={items} active={active} onPick={go} onHover={setActive} />
      </div>
    </div>
  )
}
