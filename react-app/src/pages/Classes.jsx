import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import ContactCard from '../components/ContactCard.jsx'
import PageHero from '../components/PageHero.jsx'
import SubjectIcon from '../components/SubjectIcon.jsx'
import { subjects } from '../subjects.js'
import { META } from '../seoText.js'
import { usePageMeta } from '../usePageMeta.js'

const SHOW = 6 // topics listed per subject card

export default function Classes() {
  usePageMeta(META.classes())
  const pill = 'btn btn-secondary btn-sm'
  return (
    <main className="bg-gradient-to-b from-brand-50 via-[var(--surface)] to-[var(--surface)] pb-4">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Classes' }]} />
        <PageHero label="Classes" title="Classes and" accent="Subjects"
          text="These are the subjects we cover. You can start learning any of them for free on this website, and you can call or visit us to ask about joining a class." />

        <section aria-label="Subjects" className="grid gap-5 md:grid-cols-2">
          {subjects.map((s) => {
            const topics = s.theory.topics
            return (
              <article key={s.slug} className="flex flex-col rounded-xl border border-line bg-white p-5 shadow-card sm:p-6">
                <div className="flex items-start gap-4">
                  <SubjectIcon subject={s} size={56} />
                  <div className="min-w-0">
                    <h2 className="section-title">{s.name}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">What you will learn</div>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {topics.slice(0, SHOW).map((t) => <li key={t.id} className="rounded-md bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700">{t.label.trim()}</li>)}
                    {topics.length > SHOW && <li className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">+ {topics.length - SHOW} more</li>}
                  </ul>
                </div>
                <p className="mt-4 text-sm text-muted">{topics.length} topics · {s.programs.length} programs · {s.quiz.length} quiz questions</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <Link to={`/${s.slug}/theory`} className={pill}>Notes</Link>
                  <Link to={`/${s.slug}/programs`} className={pill}>Programs</Link>
                  <Link to={`/${s.slug}/quiz`} className={pill}>Quiz</Link>
                </div>
              </article>
            )
          })}
        </section>

        <section className="mt-8 rounded-xl bg-brand-700 px-6 py-6 sm:px-8">
          <h2 className="text-xl font-semibold text-white">Want to join a class?</h2>
          <p className="mt-1 max-w-2xl text-sm text-white/80">Batches, timings and fees can change, so please ask us for the current details. Call, email or visit the academy during opening hours.</p>
        </section>

        <div className="mt-6"><ContactCard title="Ask about batches and fees" /></div>
        <p className="mt-6 text-center text-sm text-muted">More questions? Read the <Link to="/faq" className="font-semibold text-brand-700 hover:underline">FAQ</Link> or learn <Link to="/about" className="font-semibold text-brand-700 hover:underline">about us</Link>.</p>
      </div>
    </main>
  )
}
