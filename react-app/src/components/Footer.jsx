import { Link } from 'react-router-dom'
import { subjects } from '../subjects.js'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-brand-50/60">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 Cursor Computers Academy. Free learning for everyone.</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {subjects.map((s) => <Link key={s.slug} to={`/${s.slug}`} className="hover:text-brand-600">{s.name}</Link>)}
        </nav>
      </div>
    </footer>
  )
}
