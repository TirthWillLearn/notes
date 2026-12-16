import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { subjects } from '../subjects.js'
import { search } from '../search.js'
import SubjectCard from '../components/SubjectCard.jsx'
import { Results } from '../components/SearchModal.jsx'
import { BookIcon, CodeIcon, SearchIcon, TrophyIcon } from '../components/icons.jsx'
import { usePageMeta } from '../usePageMeta.js'
import { META } from '../seoText.js'

function HeroSearch() {
  const [q, setQ] = useState('')
  const [focus, setFocus] = useState(false)
  const [active, setActive] = useState(0)
  const nav = useNavigate()
  const items = search(q, 6)
  const go = (r) => r && nav(r.to)
  return (
    <div className="relative max-w-xl">
      <form onSubmit={(e) => { e.preventDefault(); go(items[active]) }} className="flex items-center gap-2 rounded-lg border border-line-strong bg-white p-1 pl-3.5 focus-within:border-brand-500">
        <SearchIcon size={18} className="text-muted" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setActive(0) }} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, items.length - 1)) } if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) } }}
          placeholder="Search any topic (e.g., Python, MySQL, Loops...)" aria-label="Search topics" className="h-10 w-full bg-transparent text-[15px] outline-none placeholder:text-muted" />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>
      {focus && q.trim() && (
        <div className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-xl border border-line bg-white shadow-pop">
          {items.length ? <Results items={items} active={active} onPick={go} onHover={setActive} /> : <p className="px-4 py-5 text-sm text-muted">No results for “{q}”.</p>}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="text-muted">Popular:</span>
        {['Python', 'MySQL', 'Java', 'PHP', 'Inheritance', 'JDBC'].map((c) => (
          <button key={c} type="button" onClick={() => { setQ(c); setFocus(true) }} className="font-medium text-brand-600 hover:text-brand-700 hover:underline">{c}</button>
        ))}
      </div>
    </div>
  )
}

const FLOW = [
  { Icon: BookIcon, title: 'Notes', text: 'Clear explanations with examples, in simple English.', to: '/notes' },
  { Icon: CodeIcon, title: 'Programs', text: 'Solved programs with their output. Edit and run them in your browser.', to: '/programs' },
  { Icon: TrophyIcon, title: 'Quizzes', text: 'Timed questions with an explanation for every answer.', to: '/quiz' },
]

export default function Home() {
  usePageMeta(META.home())
  const total = (f) => subjects.reduce((n, s) => n + f(s), 0)
  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20">
          <p className="eyebrow">Free learning for everyone</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">Learn. Practice. Build.</h1>
          <p className="page-lead">Structured computer science notes, solved programs and quizzes for students. Simple, practical and easy to follow.</p>
          <div className="mt-8"><HeroSearch /></div>
          <p className="mt-8 text-sm text-muted">{subjects.length} subjects · {total((s) => s.theory.topics.length)} topics · {total((s) => s.programs.length)} programs · {total((s) => s.quiz.length)} quiz questions</p>
        </div>
      </section>

      <section id="explore-subjects" className="mx-auto max-w-[1200px] scroll-mt-24 px-4 pt-14 sm:px-6">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="section-title">Explore subjects</h2>
          <Link to="/notes" className="btn btn-text btn-sm">View all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.slice(0, 12).map((s) => <SubjectCard key={s.slug} subject={s} to={`/${s.slug}`} count={`${s.theory.topics.length} topics`} action="Open subject" />)}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6">
        <h2 className="section-title">How it works</h2>
        <p className="mt-1 text-sm text-muted">Every subject has the same three parts.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {FLOW.map(({ Icon, title, text, to }) => (
            <Link key={title} to={to} className="card card-link flex items-start gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><Icon size={20} /></span>
              <span><span className="block font-semibold text-ink">{title}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-4 pt-14 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl bg-brand-700 px-6 py-7 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-xl font-semibold text-white">Want to learn in a class?</h2>
            <p className="mt-1 text-sm text-white/80">See the subjects we cover and how to reach the academy.</p>
          </div>
          <Link to="/classes" className="btn btn-secondary shrink-0">View classes</Link>
        </div>
      </section>
    </main>
  )
}
