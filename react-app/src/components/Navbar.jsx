import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { subjects } from '../subjects.js'
import ThemeToggle from './ThemeToggle.jsx'
import Logo from './Logo.jsx'
import SubjectIcon from './SubjectIcon.jsx'
import SearchModal from './SearchModal.jsx'
import { ChevronDown, CloseIcon, MenuIcon, SearchIcon } from './icons.jsx'

const RESERVED = ['notes', 'programs', 'quiz', 'playground']
const tab = (active) => `relative inline-flex h-16 items-center px-3 text-sm font-medium transition ${active ? 'text-brand-700 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-brand-600' : 'text-slate-600 hover:text-ink'}`

/** The "Subjects" tab only toggles the bar of subjects shown under the main navbar. */
function SubjectsToggle({ active, open, onToggle }) {
  return (
    <button type="button" aria-expanded={open} aria-controls="subject-bar" onClick={onToggle} className={`${tab(active || open)} gap-1`}>
      Subjects <ChevronDown size={14} className={`transition ${open ? 'rotate-180' : ''}`} />
    </button>
  )
}

function SubjectBar({ onClose }) {
  const { pathname } = useLocation()
  const current = pathname.split('/')[1]
  return (
    <div id="subject-bar" className="hidden border-t border-line bg-brand-50 lg:block" onKeyDown={(e) => { if (e.key === 'Escape') onClose() }}>
      <nav aria-label="Subjects" className="mx-auto flex h-12 max-w-[1400px] items-center gap-1 overflow-x-auto px-4 sm:px-6">
        {subjects.map((s) => {
          const on = s.slug === current
          return (
            <Link key={s.slug} to={`/${s.slug}`} aria-current={on ? 'page' : undefined}
              className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium transition ${on ? 'bg-white text-brand-700 shadow-card ring-1 ring-line' : 'text-slate-700 hover:bg-white hover:text-brand-700'}`}>
              <SubjectIcon subject={s} size={22} />{s.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export default function Navbar() {
  const [mobile, setMobile] = useState(false)
  const [searching, setSearching] = useState(false)
  const [bar, setBar] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const first = pathname.split('/')[1]
  const isHome = pathname === '/'
  const subjectActive = subjects.some((s) => s.slug === first)

  useEffect(() => { setMobile(false) }, [pathname])
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 6)
    h(); window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  useEffect(() => {
    const h = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearching(true) } }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <>
      <header className={`sticky top-0 z-[1000] border-b border-line bg-white transition-shadow ${scrolled ? 'shadow-card' : ''}`}>
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => tab(isActive)}>Home</NavLink>
            <SubjectsToggle active={subjectActive} open={bar} onToggle={() => setBar((o) => !o)} />
            {RESERVED.map((r) => <NavLink key={r} to={`/${r}`} className={({ isActive }) => tab(isActive)}>{r[0].toUpperCase() + r.slice(1)}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={() => setSearching(true)} className={`${isHome ? 'hidden' : 'hidden md:flex'} h-9 w-40 items-center gap-2.5 whitespace-nowrap rounded-lg border border-line-strong bg-white px-3 text-sm text-muted transition hover:border-brand-500 lg:w-44 xl:w-80`}>
              <SearchIcon size={16} /><span className="flex-1 truncate text-left">Search topics, programs, quizzes...</span>
              <kbd className="hidden rounded border border-line bg-slate-50 px-1.5 py-0.5 text-[11px] font-sans xl:inline">⌘ K</kbd>
            </button>
            <ThemeToggle />
            <button type="button" aria-label="Search" onClick={() => setSearching(true)} className={`btn-icon ${isHome ? '' : 'md:hidden'}`}><SearchIcon /></button>
            <button type="button" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)} className="btn-icon lg:hidden">{mobile ? <CloseIcon /> : <MenuIcon />}</button>
          </div>
        </div>
        {bar && <SubjectBar onClose={() => setBar(false)} />}
        {mobile && (
          <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line bg-white px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile">
            {[['/', 'Home'], ['/notes', 'Notes'], ['/programs', 'Programs'], ['/quiz', 'Quiz'], ['/playground', 'Playground'], ['/classes', 'Classes'], ['/about', 'About'], ['/faq', 'FAQ']].map(([to, l]) => (
              <Link key={to} to={to} className="block rounded-lg px-3 py-3 text-sm font-medium text-ink hover:bg-brand-50">{l}</Link>
            ))}
            <div className="eyebrow mt-3 px-3 pb-1 !text-muted">Subjects</div>
            {subjects.map((s) => (
              <Link key={s.slug} to={`/${s.slug}`} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-brand-50"><SubjectIcon subject={s} size={28} />{s.name}</Link>
            ))}
          </nav>
        )}
      </header>
      {searching && <SearchModal onClose={() => setSearching(false)} />}
    </>
  )
}
