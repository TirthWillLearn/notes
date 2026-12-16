import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import ContactCard from '../components/ContactCard.jsx'
import PageHero from '../components/PageHero.jsx'
import { BookIcon, CapIcon, CodeIcon, TrophyIcon } from '../components/icons.jsx'
import { subjects } from '../subjects.js'
import { META } from '../seoText.js'
import { usePageMeta } from '../usePageMeta.js'

const sum = (f) => subjects.reduce((n, s) => n + f(s), 0)

const STEPS = [
  { Icon: BookIcon, title: 'Read the notes', text: 'Short topics in simple English, each with examples you can copy.', to: '/notes' },
  { Icon: CodeIcon, title: 'Run the programs', text: 'Solved programs with their output. Change the code and run it in your browser.', to: '/programs' },
  { Icon: TrophyIcon, title: 'Take the quiz', text: 'Timed questions with an explanation for every answer, and a final test.', to: '/quiz' },
]

const POINTS = [
  'Free for everyone, with no account or sign-up',
  'Written in simple English for beginners',
  'Python, JavaScript, HTML and CSS run right in your browser',
  'Search across all notes, programs and quizzes',
  'Works on phones, tablets and computers, in light or dark mode',
]

export default function About() {
  usePageMeta(META.about())
  const stats = [
    [subjects.length, 'Subjects'],
    [sum((s) => s.theory.topics.length), 'Topics'],
    [sum((s) => s.programs.length), 'Solved programs'],
    [sum((s) => s.quiz.length), 'Quiz questions'],
  ]
  return (
    <main className="bg-gradient-to-b from-brand-50 via-[var(--surface)] to-[var(--surface)] pb-4">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'About' }]} />
        <PageHero Icon={CapIcon} label="About us" title="About" accent="Cursor Computers Academy"
          text="A computer academy in Bhayandar West, Mira Bhayandar. This website is where we share our study material with students, free of cost." />

        <section className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">What you will find here</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
            Learning computer subjects works best when you read a concept, try it yourself and then check what you learned.
            That is how this site is organised: every subject has notes, solved programs and a quiz, so you can move from reading to practice to testing yourself in one place.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(([n, label]) => (
              <div key={label} className="rounded-xl bg-brand-50 p-4 text-center">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-extrabold text-brand-700">{n}</dd>
                <dd className="mt-0.5 text-sm font-medium text-slate-600">{label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-slate-600">Subjects: {subjects.map((s, i) => (
            <span key={s.slug}>{i > 0 && ', '}<Link to={`/${s.slug}`} className="font-semibold text-brand-700 hover:underline">{s.name}</Link></span>
          ))}.</p>
        </section>

        <section className="mt-8" aria-label="How to learn">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">How to learn with us</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ Icon, title, text, to }, i) => (
              <Link key={title} to={to} className="group relative flex items-start gap-4 overflow-hidden rounded-xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-pop">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><Icon size={24} /></span>
                <span><span className="block text-xs font-bold uppercase tracking-wider text-gold-500">Step {i + 1}</span><span className="block text-lg font-bold text-ink">{title}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8" aria-label="Why students like it">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Made for students</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-slate-600 md:grid-cols-2">
            {POINTS.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-2 size-2 shrink-0 rounded-full bg-gold-500" />{p}</li>)}
          </ul>
        </section>

        <div className="mt-8"><ContactCard title="Visit or contact us" /></div>
        <p className="mt-6 text-center text-sm text-muted">Questions? Read the <Link to="/faq" className="font-semibold text-brand-700 hover:underline">FAQ</Link> or see our <Link to="/classes" className="font-semibold text-brand-700 hover:underline">classes</Link>.</p>
      </div>
    </main>
  )
}
