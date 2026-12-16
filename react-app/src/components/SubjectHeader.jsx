import { NavLink } from 'react-router-dom'
import SubjectIcon from './SubjectIcon.jsx'
import { BookIcon, CodeIcon, TrophyIcon } from './icons.jsx'

const TABS = [
  { to: 'theory', label: 'Theory', Icon: BookIcon },
  { to: 'programs', label: 'Programs', Icon: CodeIcon },
  { to: 'quiz', label: 'Quiz', Icon: TrophyIcon },
]

// Subject banner + Theory / Programs / Quiz sub-navigation (shared by every subject page).
export default function SubjectHeader({ subject, large = false }) {
  return (
    <div className="border-b border-line bg-gradient-to-b from-brand-50 to-[var(--surface)]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className={`flex items-center gap-4 ${large ? 'py-8 sm:py-10' : 'py-4 sm:py-5'}`}>
          <SubjectIcon subject={subject} size={large ? 64 : 48} />
          <div>
            <h1 className={`font-extrabold tracking-tight text-ink ${large ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>{subject.card}</h1>
            <p className={`text-muted ${large ? 'mt-1.5 text-base' : 'mt-0.5 text-sm'}`}>{subject.description}</p>
          </div>
        </div>
        <nav className="-mb-px flex gap-1 overflow-x-auto" aria-label={`${subject.name} sections`}>
          {TABS.map(({ to, label, Icon }) => (
            <NavLink key={to} to={`/${subject.slug}/${to}`}
              className={({ isActive }) => `relative flex items-center gap-2 whitespace-nowrap border-b-[3px] px-5 py-3 text-[15px] font-semibold transition ${isActive ? 'border-brand-600 text-brand-600' : 'border-transparent text-muted hover:text-ink'}`}>
              {({ isActive }) => (<><Icon size={18} />{label}{isActive && <span className="size-1.5 rounded-full bg-gold-500" />}</>)}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
