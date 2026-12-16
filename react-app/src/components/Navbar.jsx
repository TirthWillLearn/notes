import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { subjects } from '../subjects.js'
import ThemeToggle from './ThemeToggle.jsx'
import Logo from './Logo.jsx'
import SubjectIcon from './SubjectIcon.jsx'
import SearchModal from './SearchModal.jsx'
import { ChevronDown, ChevronRight, CloseIcon, MenuIcon, SearchIcon } from './icons.jsx'

const RESERVED = ['notes', 'programs', 'quiz', 'playground']
const tab = (active) => `rounded-lg px-3.5 py-2 text-[15px] font-semibold transition ${active ? 'bg-brand-100 text-brand-700' : 'text-ink hover:bg-brand-50 hover:text-brand-600'}`

function SubjectsDropdown({ active }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  return (
    <div ref={wrap} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!wrap.current.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false) }}>
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${tab(active)} inline-flex items-center gap-1`}>
        Subjects <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div role="menu" className="absolute left-0 top-full z-50 w-60 pt-2">
          <div className="overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-pop">
            {subjects.map((s) => (
              <Link key={s.slug} role="menuitem" to={`/${s.slug}`} className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-ink transition hover:bg-brand-50 hover:text-brand-700">
                <SubjectIcon subject={s} size={30} />
                <span className="flex-1">{s.name}</span>
                <ChevronRight size={16} className="text-muted group-hover:text-gold-500" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [mobile, setMobile] = useState(false)
  const [searching, setSearching] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const first = pathname.split('/')[1]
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
      <header className={`sticky top-0 z-[1000] border-b bg-white/90 backdrop-blur-md transition-shadow ${scrolled ? 'border-line shadow-[0_6px_24px_rgba(18,74,145,0.08)]' : 'border-transparent'}`}>
        <div className="h-[3px] bg-gradient-to-r from-brand-700 via-brand-500 to-gold-500" />
        <div className="mx-auto flex h-[61px] max-w-[1400px] items-center gap-4 px-4 sm:px-6">
          <Logo />
          <span className="mx-2 hidden h-9 w-px bg-line lg:block" />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => tab(isActive)}>Home</NavLink>
            <SubjectsDropdown active={subjectActive} />
            {RESERVED.map((r) => <NavLink key={r} to={`/${r}`} className={({ isActive }) => tab(isActive)}>{r[0].toUpperCase() + r.slice(1)}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={() => setSearching(true)} className="hidden h-10 w-64 items-center gap-2.5 whitespace-nowrap rounded-xl border border-line bg-white px-3 text-sm text-muted transition hover:border-brand-200 hover:shadow-card md:flex xl:w-80 2xl:w-96">
              <SearchIcon size={18} /><span className="flex-1 truncate text-left">Search topics, programs, quizzes...</span>
              <kbd className="rounded border border-line bg-slate-50 px-1.5 py-0.5 text-[11px]">⌘ K</kbd>
            </button>
            <ThemeToggle />
            <button type="button" aria-label="Search" onClick={() => setSearching(true)} className="grid size-10 place-items-center rounded-lg text-ink hover:bg-brand-50 md:hidden"><SearchIcon /></button>
            <button type="button" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)} className="grid size-10 place-items-center rounded-lg text-ink hover:bg-brand-50 lg:hidden">{mobile ? <CloseIcon /> : <MenuIcon />}</button>
          </div>
        </div>
        {mobile && (
          <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line bg-white px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile">
            {[['/', 'Home'], ['/notes', 'Notes'], ['/programs', 'Programs'], ['/quiz', 'Quiz'], ['/playground', 'Playground'], ['/classes', 'Classes'], ['/about', 'About'], ['/faq', 'FAQ']].map(([to, l]) => (
              <Link key={to} to={to} className="block rounded-lg px-3 py-3 font-semibold text-ink hover:bg-brand-50">{l}</Link>
            ))}
            <div className="mt-2 px-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted">Subjects</div>
            {subjects.map((s) => (
              <Link key={s.slug} to={`/${s.slug}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium text-ink hover:bg-brand-50"><SubjectIcon subject={s} size={30} />{s.name}</Link>
            ))}
          </nav>
        )}
      </header>
      {searching && <SearchModal onClose={() => setSearching(false)} />}
    </>
  )
}
