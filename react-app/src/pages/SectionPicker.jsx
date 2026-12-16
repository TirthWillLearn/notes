import { Link } from 'react-router-dom'
import { subjects } from '../subjects.js'
import SubjectIcon from '../components/SubjectIcon.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { ArrowRight } from '../components/icons.jsx'

const META = {
  notes: { title: 'Notes', to: 'theory', text: 'Pick a subject to read its theory notes.', count: (s) => `${s.theory.topics.length} topics` },
  programs: { title: 'Programs', to: 'programs', text: 'Pick a subject to practise its programs.', count: (s) => `${s.programs.length} programs` },
  quiz: { title: 'Quiz', to: 'quiz', text: 'Pick a subject to test yourself.', count: (s) => `${s.quiz.length} questions` },
}

export default function SectionPicker({ kind }) {
  const m = META[kind]
  return (
    <main className="mx-auto max-w-[900px] px-4 pb-6 sm:px-6">
      <Breadcrumbs items={[{ label: m.title }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">{m.title}</h1>
      <p className="mt-1.5 text-slate-600">{m.text}</p>
      <div className="mt-7 flex flex-col gap-3">
        {subjects.map((s) => (
          <Link key={s.slug} to={`/${s.slug}/${m.to}`} className="group flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-card transition hover:border-brand-200 hover:shadow-pop">
            <SubjectIcon subject={s} size={48} />
            <div className="flex-1"><div className="font-bold text-ink">{s.name} {m.title}</div><div className="text-sm text-muted">{m.count(s)}</div></div>
            <ArrowRight className="text-brand-600 transition group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </main>
  )
}
