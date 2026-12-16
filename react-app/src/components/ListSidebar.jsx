import { Link } from 'react-router-dom'
import { CheckIcon, ChevronRight } from './icons.jsx'

// Numbered, scrollable list used as the left sidebar of theory and program pages.
export default function ListSidebar({ title, subtitle, items, onNavigate }) {
  return (
    <div className="flex max-h-[inherit] flex-col rounded-xl border border-line bg-white shadow-card">
      <div className="border-b border-line px-4 py-3.5">
        <div className="text-[17px] font-extrabold tracking-tight text-ink">{title}</div>
        {subtitle && <div className="mt-0.5 text-xs text-muted">{subtitle}</div>}
      </div>
      <ul className="overflow-y-auto p-2">
        {items.map((it, i) => (
          <li key={it.key}>
            <Link to={it.to} onClick={onNavigate} aria-current={it.active ? 'page' : undefined}
              ref={(el) => { if (el && it.active && !el.dataset.seen) { el.dataset.seen = '1'; el.scrollIntoView({ block: 'nearest' }) } }}
              className={`group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition ${it.active ? 'bg-brand-50 font-semibold text-brand-700' : 'text-slate-700 hover:bg-slate-50'}`}>
              <span className={`grid h-6 min-w-6 place-items-center rounded-md px-1 text-[11px] font-bold ${it.active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 leading-snug">{it.label}</span>
              {it.visited && !it.active && <CheckIcon size={14} className="text-gold-500" />}
              <ChevronRight size={15} className={it.active ? 'text-brand-600' : 'text-slate-300 group-hover:text-slate-400'} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
