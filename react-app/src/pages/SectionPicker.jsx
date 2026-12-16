import Breadcrumbs from '../components/Breadcrumbs.jsx'
import SubjectCard from '../components/SubjectCard.jsx'
import { subjects } from '../subjects.js'
import { usePageMeta } from '../usePageMeta.js'
import { META as SEO } from '../seoText.js'

const META = {
  notes: {
    label: 'Knowledge library', title: 'Notes', to: 'theory',
    text: 'Structured notes, concepts and examples for every subject.',
    count: (s) => `${s.theory.topics.length} topics`, action: 'Read notes',
  },
  programs: {
    label: 'Practice library', title: 'Programs', to: 'programs',
    text: 'Solved programs with the expected output for every subject.',
    count: (s) => `${s.programs.length} programs`, action: 'View programs',
  },
  quiz: {
    label: 'Assessment library', title: 'Quizzes', to: 'quiz',
    text: 'Timed multiple-choice quizzes with explanations and a final test for every subject.',
    count: (s) => `${s.quiz.length} questions`, action: 'Start quiz',
  },
}

export default function SectionPicker({ kind }) {
  const m = META[kind]
  usePageMeta(SEO[kind]())
  return (
    <main className="mx-auto max-w-[1200px] px-4 pb-8 sm:px-6">
      <Breadcrumbs items={[{ label: m.title }]} />
      <header className="pb-8 pt-2">
        <p className="eyebrow">{m.label}</p>
        <h1 className="page-title mt-2">{m.title}</h1>
        <p className="page-lead">{m.text}</p>
      </header>
      <section aria-label={`${m.title} by subject`} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {subjects.map((s) => <SubjectCard key={s.slug} subject={s} to={`/${s.slug}/${m.to}`} count={m.count(s)} action={m.action} />)}
      </section>
    </main>
  )
}
