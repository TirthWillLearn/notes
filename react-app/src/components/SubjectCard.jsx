import { Link } from 'react-router-dom'
import SubjectIcon from './SubjectIcon.jsx'

/** The one subject card used on the home page, Notes, Programs and Quiz.
 *  Same size and layout everywhere: icon + name + count, a 3-line description, and a text action pinned to the bottom. */
export default function SubjectCard({ subject, to, count, action }) {
  return (
    <Link to={to} className="card card-link group flex h-full flex-col p-5">
      <div className="flex items-center gap-3.5">
        <SubjectIcon subject={subject} size={44} />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold leading-tight text-ink">{subject.name}</h3>
          <p className="mt-1 text-sm leading-none text-muted">{count}</p>
        </div>
      </div>
      <p className="mt-4 line-clamp-3 sm:min-h-[4.25rem] text-sm leading-relaxed text-slate-600">{subject.description}</p>
      <span className="btn btn-secondary btn-sm card-action mt-4 w-full">{action}</span>
    </Link>
  )
}
