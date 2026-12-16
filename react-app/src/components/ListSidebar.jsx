import { Link } from 'react-router-dom'
import { CheckIcon } from './icons.jsx'

// Numbered, scrollable list used as the left sidebar of theory and program pages.
export default function ListSidebar({ title, subtitle, items, onNavigate }) {
  return (
    <div className="card flex max-h-[inherit] flex-col">
      <div className="border-b border-line px-4 py-3.5">
        <div className="text-base font-semibold text-ink">{title}</div>
        {subtitle && <div className="mt-0.5 text-xs text-muted">{subtitle}</div>}
      </div>
      <ul className="overflow-y-auto p-2">
        {items.map((it, i) => (
          <li key={it.key}>
            <Link to={it.to} onClick={onNavigate} aria-current={it.active ? 'page' : undefined}
              ref={(el) => { if (el && it.active && !el.dataset.seen) { el.dataset.seen = '1'; el.scrollIntoView({ block: 'nearest' }) } }}
              className={`flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-sm transition ${it.active ? 'bg-brand-50 font-medium text-brand-700' : 'text-slate-700 hover:bg-slate-50'}`}>
              <span className={`w-6 shrink-0 text-right text-xs tabular-nums ${it.active ? 'font-semibold text-brand-700' : 'text-muted'}`}>{i + 1}</span>
              <span className="flex-1 leading-snug">{it.label}</span>
              {it.visited && !it.active && <CheckIcon size={14} className="text-brand-500" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
