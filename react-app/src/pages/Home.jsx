import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { subjects } from '../subjects.js'
import { search } from '../search.js'
import SubjectIcon from '../components/SubjectIcon.jsx'
import { Results } from '../components/SearchModal.jsx'
import { ArrowRight, BookIcon, CodeIcon, SearchIcon, TrophyIcon } from '../components/icons.jsx'
import { usePageMeta } from '../usePageMeta.js'
import { META } from '../seoText.js'

function HeroArt() {
  return (
    <svg viewBox="0 0 520 340" className="h-auto w-full max-w-[520px]" aria-hidden="true">
      <ellipse cx="270" cy="300" rx="230" ry="14" style={{ fill: 'var(--art-1)' }} opacity=".6" />
      <path d="M70 120c10-70 120-100 200-80 90 20 170 20 190 90s-40 130-120 150-190 10-240-30S60 170 70 120Z" style={{ fill: 'var(--art-2)' }} />
      <rect x="120" y="70" width="290" height="185" rx="14" fill="#0f1b2e" />
      <rect x="132" y="82" width="266" height="161" rx="6" fill="#16253d" />
      <rect x="132" y="82" width="50" height="161" rx="6" fill="#12203a" />
      {[[196, 100, 80, '#7db8ff'], [196, 118, 120, '#2589e8'], [214, 136, 100, '#8fd3c8'], [214, 154, 140, '#f2c75c'], [196, 172, 70, '#7db8ff'], [214, 190, 110, '#2589e8'], [196, 208, 60, '#8fd3c8']].map(([x, y, w, c], i) => <rect key={i} x={x} y={y} width={w} height="7" rx="3.5" fill={c} />)}
      {[100, 118, 136, 154].map((y) => <rect key={y} x="142" y={y} width="28" height="6" rx="3" fill="#2b3f61" />)}
      <path d="M96 262h338l-14 16H110Z" fill="#9db0cc" />
      <rect x="360" y="48" width="64" height="52" rx="14" fill="#1769c2" transform="rotate(8 392 74)" />
      <path d="m380 66-12 10 12 10M404 66l12 10-12 10M396 62l-8 28" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="rotate(8 392 74)" />
      <rect x="360" y="262" width="110" height="20" rx="4" fill="#124a91" />
      <rect x="352" y="244" width="124" height="20" rx="4" fill="#e5ad22" />
      <path d="M440 244c-20-40 0-70 14-86 4 34 26 44 26 72 0 8-4 14-12 14Z" fill="#2589e8" opacity=".25" />
      <path d="M470 232c8-30-6-52-26-72 20 8 52 28 46 72Z" fill="#1769c2" opacity=".18" />
    </svg>
  )
}

function HeroSearch() {
  const [q, setQ] = useState('')
  const [focus, setFocus] = useState(false)
  const [active, setActive] = useState(0)
  const nav = useNavigate()
  const items = search(q, 6)
  const go = (r) => r && nav(r.to)
  return (
    <div className="relative max-w-xl">
      <form onSubmit={(e) => { e.preventDefault(); go(items[active]) }} className="flex items-center gap-2 rounded-xl border border-line bg-white p-1.5 pl-4 shadow-card focus-within:border-brand-400">
        <SearchIcon className="text-muted" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setActive(0) }} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, items.length - 1)) } if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) } }}
          placeholder="Search any topic (e.g., Python, MySQL, Loops...)" aria-label="Search topics" className="h-11 w-full bg-transparent text-[15px] outline-none placeholder:text-muted" />
        <button type="submit" aria-label="Search" className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-600 text-white transition hover:bg-brand-700"><ArrowRight /></button>
      </form>
      {focus && q.trim() && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-line bg-white shadow-pop">
          {items.length ? <Results items={items} active={active} onPick={go} onHover={setActive} /> : <p className="px-4 py-5 text-sm text-muted">No results for “{q}”.</p>}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Popular:</span>
        {['Python', 'MySQL', 'Java', 'PHP', 'Inheritance', 'JDBC'].map((c) => (
          <button key={c} type="button" onClick={() => { setQ(c); setFocus(true) }} className="rounded-full border border-line bg-brand-50 px-3 py-1 font-medium text-ink transition hover:border-brand-200 hover:text-brand-600">{c}</button>
        ))}
      </div>
    </div>
  )
}

const FLOW = [
  { Icon: BookIcon, title: 'Theory', text: 'Learn concepts with clear, concise explanations and examples.', to: 'theory' },
  { Icon: CodeIcon, title: 'Programs', text: 'Practice with real and commonly asked coding programs.', to: 'programs' },
  { Icon: TrophyIcon, title: 'Quiz', text: 'Test your understanding with topic-wise quizzes.', to: 'quiz' },
]

export default function Home() {
  usePageMeta(META.home())
  return (
    <main>
      <section className="hero-bg relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-14">
          <div className="rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-white px-3 py-1.5 text-sm font-medium text-ink shadow-card"><span className="size-2 rounded-full bg-gold-500" />Free Learning for Everyone</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-900 sm:text-5xl lg:text-[56px]">Learn. Practice. <span className="bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">Build.</span></h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-600">Structured computer science notes, programs and quizzes for students — simple, practical and easy to follow.</p>
            <div className="mt-7"><HeroSearch /></div>
          </div>
          <div className="rise hidden justify-center lg:flex" style={{ animationDelay: '.15s' }}><HeroArt /></div>
        </div>
      </section>

      <section id="explore-subjects" className="mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-14 sm:px-6">
        <div className="mb-5 flex items-end justify-between">
          <div><span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-500">Library</span><h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">Explore Subjects</h2></div>
          <Link to="/notes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">View All Subjects <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((s, i) => (
            <Link key={s.slug} to={`/${s.slug}`} style={{ animationDelay: `${i * 70}ms` }} className="rise group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-pop">
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-gold-500 transition-transform duration-300 group-hover:scale-x-100" />
              <div className="flex items-center gap-3.5">
                <SubjectIcon subject={s} size={48} />
                <div><div className="font-bold text-ink">{s.name}</div><div className="text-sm text-muted">{s.theory.topics.length} Topics</div></div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">Start learning <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pt-16 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-500">How it works</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">A Complete Learning Flow</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-600">Each subject is organized into three sections to help you learn, practice and test your knowledge.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {FLOW.map(({ Icon, title, text, to }, i) => (
            <Link key={title} to={`/${to === 'theory' ? 'notes' : to}`} className="group relative flex items-start gap-4 overflow-hidden rounded-xl border border-line bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-pop">
              <span className="absolute right-4 top-3 text-5xl font-black text-brand-50 transition group-hover:text-gold-100">0{i + 1}</span>
              <span className="relative grid size-14 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><Icon size={26} /></span>
              <span className="relative"><span className="block text-lg font-bold text-ink">{title}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-14 sm:px-6">
        <div className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-900 via-brand-700 to-brand-600 px-7 py-8 sm:flex-row sm:items-center">
          <div className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-gold-500/20 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <span className="hidden size-14 place-items-center rounded-xl bg-white/10 text-gold-400 sm:grid"><CodeIcon size={28} /></span>
            <div><h2 className="text-xl font-bold text-white sm:text-2xl">Start Learning Now</h2><p className="mt-1 text-sm text-white/80">Choose a subject and explore theory, programs and quizzes — all in one place.</p></div>
          </div>
          <Link to="/notes" className="relative inline-flex shrink-0 items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 font-bold text-brand-900 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-gold-400">Browse Subjects <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  )
}
