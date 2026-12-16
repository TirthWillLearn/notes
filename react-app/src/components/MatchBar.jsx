import { CloseIcon, SearchIcon } from './icons.jsx'

// Shown above a page opened from search results: which words are highlighted + a way to clear them.
export default function MatchBar({ words, onClear }) {
  if (!words.length) return null
  return (
    <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-brand-100 bg-brand-50 px-3.5 py-2 text-sm text-ink">
      <span className="flex min-w-0 items-center gap-2"><SearchIcon size={16} className="shrink-0 text-gold-500" /><span className="truncate">Highlighting <strong>“{words.join(' ')}”</strong></span></span>
      <button type="button" onClick={onClear} className="btn btn-text btn-sm shrink-0"><CloseIcon size={14} />Clear</button>
    </div>
  )
}
