import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from './icons.jsx'

export default function PrevNext({ prev, next, kind = 'topic' }) {
  const base = 'flex min-w-0 flex-1 items-center gap-3 rounded-xl border px-4 py-3 transition'
  return (
    <div className="mt-10 flex gap-3">
      {prev
        ? <Link to={prev.to} className={`${base} border-line bg-white hover:border-brand-200 hover:shadow-card`}><ArrowLeft className="shrink-0 text-muted" /><span className="min-w-0"><span className="block text-xs text-muted">Previous</span><span className="block truncate text-sm font-semibold text-ink">{prev.label}</span></span></Link>
        : <div className={`${base} cursor-not-allowed border-line bg-slate-50 opacity-70`} aria-disabled="true"><ArrowLeft className="shrink-0 text-slate-300" /><span><span className="block text-xs text-muted">Previous</span><span className="block text-sm text-muted">(No previous {kind})</span></span></div>}
      {next
        ? <Link to={next.to} className={`${base} justify-end border-brand-600 bg-brand-600 text-right text-white hover:bg-brand-700`}><span className="min-w-0"><span className="block text-xs text-white/75">Next</span><span className="block truncate text-sm font-semibold">{next.label}</span></span><ArrowRight className="shrink-0" /></Link>
        : <div className={`${base} cursor-not-allowed justify-end border-line bg-slate-50 text-right opacity-70`} aria-disabled="true"><span><span className="block text-xs text-muted">Next</span><span className="block text-sm text-muted">(No next {kind})</span></span><ArrowRight className="shrink-0 text-slate-300" /></div>}
    </div>
  )
}
