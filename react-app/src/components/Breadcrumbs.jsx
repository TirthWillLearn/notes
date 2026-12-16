import { Link } from 'react-router-dom'
import { ChevronRight, HomeIcon } from './icons.jsx'

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 py-4 text-sm text-muted">
      <Link to="/" className="inline-flex items-center gap-1.5 hover:text-brand-600"><HomeIcon size={16} />Home</Link>
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          <ChevronRight size={14} />
          {it.to ? <Link to={it.to} className="hover:text-brand-600">{it.label}</Link> : <span className="font-medium text-ink">{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}
