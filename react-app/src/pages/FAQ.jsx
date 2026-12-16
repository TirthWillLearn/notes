import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import ContactCard from '../components/ContactCard.jsx'
import PageHero from '../components/PageHero.jsx'
import { ChevronDown, InfoIcon } from '../components/icons.jsx'
import { faqGroups } from '../faq.js'
import { subjects } from '../subjects.js'
import { META } from '../seoText.js'
import { usePageMeta } from '../usePageMeta.js'

export default function FAQ() {
  const groups = useMemo(() => faqGroups({ subjects: subjects.map((s) => s.name), quizQuestions: subjects[0].quiz.length }), [])
  const jsonLd = useMemo(() => ({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  }), [groups])
  usePageMeta({ ...META.faq(), jsonLd })

  return (
    <main className="bg-gradient-to-b from-brand-50 via-[var(--surface)] to-[var(--surface)] pb-4">
      <div className="mx-auto max-w-[860px] px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'FAQ' }]} />
        <PageHero Icon={InfoIcon} label="FAQ" title="Frequently Asked" accent="Questions" text="Quick answers about the study material, the quizzes and the code playground, and about visiting the academy." />

        {groups.map((g) => (
          <section key={g.title} className="mb-8" aria-label={g.title}>
            <h2 className="mb-3 text-xl font-extrabold tracking-tight text-ink">{g.title}</h2>
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {g.items.map((it) => (
                <details key={it.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink transition hover:bg-brand-50 [&::-webkit-details-marker]:hidden">
                    {it.q}
                    <ChevronDown size={18} className="shrink-0 text-brand-600 transition group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-slate-600">{it.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <h2 className="mb-3 text-xl font-extrabold tracking-tight text-ink">Still have a question?</h2>
        <ContactCard title="Ask us directly" />
        <p className="mt-6 text-center text-sm text-muted">See also <Link to="/classes" className="font-semibold text-brand-700 hover:underline">classes</Link> and <Link to="/about" className="font-semibold text-brand-700 hover:underline">about us</Link>.</p>
      </div>
    </main>
  )
}
