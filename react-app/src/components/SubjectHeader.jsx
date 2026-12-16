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
    <div className="border-b border-line bg-white">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className={`flex items-center gap-4 ${large ? 'py-6 sm:py-8' : 'py-4'}`}>
          <SubjectIcon subject={subject} size={large ? 56 : 44} />
          <div>
            <h1 className={`font-bold tracking-tight text-ink ${large ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{subject.card}</h1>
            <p className={`text-muted ${large ? 'mt-1 text-base' : 'mt-0.5 text-sm'}`}>{subject.description}</p>
          </div>
        </div>
        <nav className="-mb-px flex gap-1 overflow-x-auto" aria-label={`${subject.name} sections`}>
          {TABS.map(({ to, label, Icon }) => (
            <NavLink key={to} to={`/${subject.slug}/${to}`}
              className={({ isActive }) => `relative flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${isActive ? 'border-brand-600 text-brand-700' : 'border-transparent text-muted hover:text-ink'}`}>
              <Icon size={16} />{label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
