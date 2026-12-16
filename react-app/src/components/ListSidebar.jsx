import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckIcon, ChevronDown } from './icons.jsx'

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
          <Fragment key={it.key}>
            {it.group && <li className={`px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted ${i ? 'mt-3 border-t border-line pt-3' : 'pt-1'}`}>{it.group}</li>}
            <SidebarItem it={it} i={i} onNavigate={onNavigate} />
          </Fragment>
        ))}
      </ul>
    </div>
  )
}

/** One row. A row that has `sub` links (lesson / challenge) gets a dropdown arrow. */
function SidebarItem({ it, i, onNavigate }) {
  const [opened, setOpened] = useState(false)
  const open = !!it.sub && (opened || it.active)
  const row = `flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2.5 py-1.5 text-sm transition ${it.active ? 'bg-brand-50 font-medium text-brand-700' : 'text-slate-700 hover:bg-slate-50'}`
  return (
    <li>
      <div className="flex items-center gap-0.5">
        <Link to={it.to} onClick={onNavigate} aria-current={it.active && !it.sub?.some((x) => x.active && x.challenge) ? 'page' : undefined}
          ref={(el) => { if (el && it.active && !el.dataset.seen) { el.dataset.seen = '1'; el.scrollIntoView({ block: 'nearest' }) } }}
          className={row}>
          <span className={`w-6 shrink-0 text-right text-xs tabular-nums ${it.active ? 'font-semibold text-brand-700' : 'text-muted'}`}>{i + 1}</span>
          <span className="flex-1 leading-snug">{it.label}</span>
          {it.visited && !it.active && !it.sub && <CheckIcon size={14} className="text-brand-500" />}
        </Link>
        {it.sub && (
          <button type="button" aria-expanded={open} aria-label={`${open ? 'Hide' : 'Show'} challenge for ${it.label}`} onClick={() => setOpened(!open)}
            className="grid size-8 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-slate-50 hover:text-ink">
            <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      {open && (
        <ul className="ml-[2.1rem] mt-0.5 space-y-0.5 border-l border-line pl-2">
          {it.sub.map((x) => (
            <li key={x.to}>
              <Link to={x.to} onClick={onNavigate} aria-current={x.active ? 'page' : undefined}
                className={`block rounded-md px-2.5 py-1 text-[13px] transition ${x.active ? 'bg-brand-50 font-medium text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-ink'}`}>{x.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
