import { Link } from 'react-router-dom'

export default function PrevNext({ prev, next, kind = 'topic' }) {
  const base = 'btn h-auto min-h-[56px] min-w-0 flex-1 flex-col !items-start !justify-center gap-0.5 whitespace-normal px-4 py-2.5 text-left'
  const label = 'text-xs font-normal'
  const title = 'block w-full truncate text-sm font-semibold'
  return (
    <nav aria-label={`Previous and next ${kind}`} className="mt-10 flex gap-3">
      {prev
        ? <Link to={prev.to} className={`${base} btn-secondary`}><span className={`${label} text-muted`}>Previous</span><span className={title}>{prev.label}</span></Link>
        : <span className={`${base} btn-secondary`} aria-disabled="true"><span className={label}>Previous</span><span className={title}>No previous {kind}</span></span>}
      {next
        ? <Link to={next.to} className={`${base} btn-primary !items-end text-right`}><span className={`${label} text-white`}>Next</span><span className={title}>{next.label}</span></Link>
        : <span className={`${base} btn-secondary !items-end text-right`} aria-disabled="true"><span className={label}>Next</span><span className={title}>No next {kind}</span></span>}
    </nav>
  )
}
