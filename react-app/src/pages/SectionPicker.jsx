import { Link } from 'react-router-dom'
import { subjects } from '../subjects.js'
import SubjectIcon from '../components/SubjectIcon.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { ArrowRight, BookIcon, CodeIcon, TrophyIcon } from '../components/icons.jsx'
import { usePageMeta } from '../usePageMeta.js'
import { META as SEO } from '../seoText.js'

const BLURB = {
  python: 'Learn Python fundamentals, programming concepts and practical examples.',
  mysql: 'Understand database concepts, SQL queries and relational database operations.',
  java: 'Explore Java fundamentals, object-oriented programming and core concepts.',
  php: 'Learn PHP syntax, server-side programming and web development concepts.',
  advjava: 'Explore advanced Java concepts and enterprise development topics.',
  html: 'Learn to build web pages with tags, links, images, tables and forms.',
  css: 'Style web pages with colours, layouts, Flexbox, Grid and animations.',
  javascript: 'Learn variables, functions, the DOM and events to make pages interactive.',
}

const META = {
  notes: {
    label: 'Knowledge Library', title: 'Learning', accent: 'Notes', Icon: BookIcon, to: 'theory', cardTitle: 'Notes',
    text: 'Explore structured computer science notes, concepts and examples across all subjects.',
    count: (s) => `${s.theory.topics.length} Topics`, desc: (s) => BLURB[s.slug],
    banner: ['One place.', 'Every concept.'], bannerText: 'From programming fundamentals to advanced concepts, explore everything in an organized learning experience.',
  },
  programs: {
    label: 'Practice Library', title: 'Practice', accent: 'Programs', Icon: CodeIcon, to: 'programs', cardTitle: 'Programs',
    text: 'Solve commonly asked programs with solutions and expected output for every subject.',
    count: (s) => `${s.programs.length} Programs`, desc: (s) => `Practise ${s.name} programs with solutions and output.`,
    banner: ['Learn by doing.', 'Every program.'], bannerText: 'Work through real coding examples and compare your approach with the solution and output.',
  },
  quiz: {
    label: 'Assessment Library', title: 'Subject', accent: 'Quizzes', Icon: TrophyIcon, to: 'quiz', cardTitle: 'Quiz',
    text: 'Test your understanding with timed multiple-choice quizzes for every subject.',
    count: (s) => `${s.quiz.length} Questions`, desc: (s) => `Check how well you know ${s.name} with a timed quiz.`,
    banner: ['Test yourself.', 'Every subject.'], bannerText: 'Answer timed questions, see the correct answers and review your result at the end.',
  },
}

// Desktop layout on a 6-column grid: rows of three cards (2 columns each); the last row is split into two wide cards when it holds two.
const span = (i, n) => (n % 3 === 2 && i >= n - 2 ? 'lg:col-span-3' : 'lg:col-span-2')

function Cap() {
  return (
    <svg viewBox="0 0 240 150" className="h-auto w-full" aria-hidden="true">
      <rect x="40" y="108" width="150" height="26" rx="6" fill="#1769c2" />
      <rect x="48" y="114" width="134" height="12" rx="3" fill="#fff" opacity=".9" />
      <rect x="58" y="84" width="140" height="26" rx="6" fill="#e5ad22" />
      <rect x="66" y="90" width="124" height="12" rx="3" fill="#fff" opacity=".9" />
      <path d="M62 56 118 30l56 26-56 26Z" fill="#124a91" />
      <path d="M86 70v16c0 6 14 11 32 11s32-5 32-11V70l-32 14Z" fill="#1769c2" />
      <path d="M118 56 172 50v26" stroke="#e5ad22" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="172" cy="80" r="4" fill="#e5ad22" />
    </svg>
  )
}

export default function SectionPicker({ kind }) {
  const m = META[kind]
  usePageMeta(SEO[kind]())
  return (
    <main className="bg-gradient-to-b from-brand-50 via-[var(--surface)] to-[var(--surface)] pb-4">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Breadcrumbs items={[{ label: m.cardTitle }]} />

        <section className="relative pb-8 pt-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
            <m.Icon size={16} />{m.label}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-900 sm:text-5xl">
            {m.title} <span className="relative inline-block text-brand-600">{m.accent}<span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gold-500" /></span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{m.text}</p>
          <div className="pointer-events-none absolute right-0 top-0 hidden w-48 lg:block"><Cap /></div>
        </section>

        <section aria-label={`${m.cardTitle} subjects`} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {subjects.map((s, i) => (
            <Link key={s.slug} to={`/${s.slug}/${m.to}`}
              className={`group relative flex items-start gap-5 overflow-hidden rounded-2xl border border-line bg-white p-5 pb-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-pop sm:p-6 sm:pb-7 ${span(i, subjects.length)}`}>
              <SubjectIcon subject={s} size={72} />
              <div className="flex min-w-0 flex-1 flex-col self-stretch">
                <h2 className="text-xl font-extrabold tracking-tight text-ink">{s.name} {m.cardTitle}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{m.desc(s)}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-bold text-brand-700"><m.Icon size={16} />{m.count(s)}</span>
                  <span className="grid size-9 place-items-center rounded-full border border-line text-brand-600 transition group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white"><ArrowRight size={16} className="transition group-hover:translate-x-0.5" /></span>
                </div>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-brand-500 to-brand-200 transition group-hover:from-gold-500 group-hover:to-gold-400" />
            </Link>
          ))}
        </section>

        <section className="mt-8 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-brand-900 via-brand-700 to-brand-600 px-6 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-8">
          <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-white/10 text-white"><m.Icon size={28} /></span>
          <div className="hidden h-12 w-px bg-white/25 sm:block" />
          <div>
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">{m.banner[0]} <span className="text-gold-400">{m.banner[1]}</span></h2>
            <p className="mt-1 max-w-2xl text-sm text-white/85">{m.bannerText}</p>
          </div>
        </section>
      </div>
    </main>
  )
}
