import { CloseIcon, SearchIcon } from './icons.jsx'

// Shown above a page opened from search results: which words are highlighted + a way to clear them.
export default function MatchBar({ words, onClear }) {
  if (!words.length) return null
  return (
    <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-gold-400/50 bg-gold-100/60 px-3.5 py-2 text-sm text-brand-900">
      <span className="flex min-w-0 items-center gap-2"><SearchIcon size={16} className="shrink-0 text-gold-500" /><span className="truncate">Highlighting <strong>“{words.join(' ')}”</strong></span></span>
      <button type="button" onClick={onClear} className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-semibold text-brand-700 hover:bg-white"><CloseIcon size={14} />Clear</button>
    </div>
  )
}
