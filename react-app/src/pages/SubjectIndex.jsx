import { Link, Navigate, useParams } from 'react-router-dom'
import { getSubject } from '../subjects.js'
import SubjectHeader from '../components/SubjectHeader.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { useVisited } from '../components/useVisited.js'
import { ArrowRight, BookIcon, ChevronRight, CheckIcon, CodeIcon, TrophyIcon } from '../components/icons.jsx'
import { usePageMeta, subjectStats } from '../usePageMeta.js'
import { META } from '../seoText.js'

export default function SubjectIndex() {
  const s = getSubject(useParams().slug)
  const [visited] = useVisited(s?.slug ?? '')
  usePageMeta(s ? META.subject(subjectStats(s)) : META.home())
  if (!s) return <Navigate to="/" replace />
  const topics = s.theory.topics
  const pct = Math.round((visited.filter((v) => topics.some((t) => t.id === v)).length / topics.length) * 100)
  const cards = [
    { to: 'theory', Icon: BookIcon, title: 'Theory', text: `${topics.length} topics, step by step` },
    { to: 'programs', Icon: CodeIcon, title: 'Programs', text: `${s.programs.length} programs with output` },
    { to: 'quiz', Icon: TrophyIcon, title: 'Quiz', text: `${s.quiz.length} timed questions` },
  ]
  return (
    <>
      <SubjectHeader subject={s} large />
      <main className="mx-auto max-w-[1400px] px-4 pb-6 sm:px-6">
        <Breadcrumbs items={[{ label: s.name }]} />
        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map(({ to, Icon, title, text }) => (
            <Link key={to} to={`/${s.slug}/${to}`} className="group flex items-center gap-4 rounded-xl border border-line bg-white p-5 shadow-card transition hover:border-brand-200 hover:shadow-pop">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon size={24} /></span>
              <span className="flex-1"><span className="block font-bold text-ink">{title}</span><span className="block text-sm text-muted">{text}</span></span>
              <ArrowRight size={18} className="text-brand-600 transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
        <div className="mb-4 mt-10 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Topics in {s.name} <span className="font-semibold text-muted">({topics.length})</span></h2>
          <div className="flex items-center gap-3 text-sm text-muted"><span>{pct}% viewed</span><span className="h-2 w-32 overflow-hidden rounded-full bg-brand-100"><span className="block h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} /></span></div>
        </div>
        <ul className="grid gap-x-6 gap-y-2 md:grid-cols-2">
          {topics.map((t, i) => (
            <li key={t.id}>
              <Link to={`/${s.slug}/theory/${t.id}`} className="group flex items-center gap-4 rounded-lg border border-line bg-white px-4 py-3 transition hover:border-brand-200 hover:bg-brand-50">
                <span className="grid h-7 min-w-7 place-items-center rounded-md bg-slate-100 px-1 text-xs font-bold text-muted group-hover:bg-brand-600 group-hover:text-white">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-semibold text-ink">{t.label}</span>
                {visited.includes(t.id) && <CheckIcon size={16} className="text-gold-500" />}
                <ChevronRight size={18} className="text-slate-300 group-hover:text-brand-600" />
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
