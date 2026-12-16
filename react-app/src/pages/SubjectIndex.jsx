import { Link, Navigate, useParams } from 'react-router-dom'
import { getSubject } from '../subjects.js'
import SubjectHeader from '../components/SubjectHeader.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { useVisited } from '../components/useVisited.js'
import { BookIcon, CheckIcon, CodeIcon, TrophyIcon } from '../components/icons.jsx'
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
            <Link key={to} to={`/${s.slug}/${to}`} className="card card-link flex items-center gap-4 p-5">
              <span className="grid size-10 place-items-center rounded-lg bg-brand-50 text-brand-600"><Icon size={20} /></span>
              <span className="flex-1"><span className="block font-semibold text-ink">{title}</span><span className="block text-sm text-muted">{text}</span></span>
            </Link>
          ))}
        </div>
        <div className="mb-4 mt-10 flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">Topics in {s.name} <span className="font-normal text-muted">({topics.length})</span></h2>
          <div className="flex items-center gap-3 text-sm text-muted"><span>{pct}% viewed</span><span className="h-2 w-32 overflow-hidden rounded-full bg-brand-100"><span className="block h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} /></span></div>
        </div>
        <ul className="grid gap-x-6 gap-y-2 md:grid-cols-2">
          {topics.map((t, i) => (
            <li key={t.id}>
              <Link to={`/${s.slug}/theory/${t.id}`} className="flex items-center gap-4 rounded-lg border border-line bg-white px-4 py-2.5 transition hover:border-brand-500">
                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-muted">{i + 1}</span>
                <span className="flex-1 text-sm font-medium text-ink">{t.label}</span>
                {visited.includes(t.id) && <CheckIcon size={16} className="text-brand-500" />}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
