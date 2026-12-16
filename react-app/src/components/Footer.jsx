import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { subjects } from '../subjects.js'
import { LogoMark } from './Logo.jsx'
import { ClockIcon, PhoneIcon, PinIcon } from './icons.jsx'

// Academy contact details (from the academy's Google listing)
const CONTACT = {
  address: ['Shop No 16, Arihant Darshan CHS Ltd,', '90 Feet Rd, above IDBI Bank, Venkatesh Park,', 'Bhayandar West, Mira Bhayandar,', 'Maharashtra 401101'],
  phoneLabel: '+91 91379 31761',
  phoneHref: 'tel:+919137931761',
  hours: ['Mon–Sat: 9:00 AM – 9:00 PM', 'Sun: 9:00 AM – 1:00 PM'],
}
const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Cursor Computers Academy, ' + CONTACT.address.join(' '))}`

const totals = {
  topics: subjects.reduce((n, s) => n + s.theory.topics.length, 0),
  programs: subjects.reduce((n, s) => n + s.programs.length, 0),
  questions: subjects.reduce((n, s) => n + s.quiz.length, 0),
}

function Col({ title, children }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  )
}
const A = ({ to, children }) => (
  <li><Link to={to} className="text-white/70 transition hover:text-white hover:underline hover:decoration-gold-500 hover:underline-offset-4">{children}</Link></li>
)

export default function Footer() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const h = () => setShowTop(window.scrollY > 600)
    h(); window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <>
      <footer className="relative mt-20 overflow-hidden bg-brand-900 text-white">
        <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-brand-500" />
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-10 size-72 rounded-full bg-gold-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1400px] px-4 pb-8 pt-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.4fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-white/95"><LogoMark size={30} /></span>
                <span className="leading-none">
                  <span className="block text-base font-extrabold tracking-tight">CURSOR COMPUTERS</span>
                  <span className="mt-1 block text-[10px] font-medium tracking-[0.42em] text-white/60">ACADEMY</span>
                </span>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">Structured computer science notes, programs and quizzes — free for every student, simple, practical and easy to follow.</p>
              <dl className="mt-6 flex gap-8">
                {[[subjects.length, 'Subjects'], [totals.topics, 'Topics'], [totals.programs, 'Programs'], [totals.questions, 'Quiz Questions']].map(([n, l]) => (
                  <div key={l}><dt className="sr-only">{l}</dt><dd className="text-2xl font-extrabold text-gold-400">{n}</dd><dd className="text-xs text-white/60">{l}</dd></div>
                ))}
              </dl>
            </div>

            <Col title="Subjects">{subjects.map((s) => <A key={s.slug} to={`/${s.slug}`}>{s.name}</A>)}</Col>
            <Col title="Learn">
              <A to="/notes">Notes</A><A to="/programs">Programs</A><A to="/quiz">Quizzes</A><A to="/">Home</A>
            </Col>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-400">Contact Us</h3>
              <ul className="mt-4 space-y-4 text-sm text-white/75">
                <li className="flex gap-3"><PinIcon size={18} className="mt-0.5 shrink-0 text-gold-400" />
                  <address className="not-italic leading-relaxed">{CONTACT.address.map((l) => <span key={l} className="block">{l}</span>)}
                    <a href={MAPS} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block font-semibold text-gold-400 hover:underline hover:underline-offset-4">Get directions &rarr;</a>
                  </address>
                </li>
                <li className="flex items-center gap-3"><PhoneIcon size={18} className="shrink-0 text-gold-400" />
                  <a href={CONTACT.phoneHref} className="font-semibold text-white hover:underline hover:decoration-gold-500 hover:underline-offset-4">{CONTACT.phoneLabel}</a>
                </li>
                <li className="flex gap-3"><ClockIcon size={18} className="mt-0.5 shrink-0 text-gold-400" />
                  <span className="leading-relaxed">{CONTACT.hours.map((l) => <span key={l} className="block">{l}</span>)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between pr-14">
            <p>© 2026 Cursor Computers Academy. All rights reserved.</p>
            <p className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-gold-500" />Learn. Practice. Build.</p>
          </div>
        </div>
      </footer>

      {showTop && (
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-[900] grid size-11 place-items-center rounded-full border border-line bg-white text-brand-600 shadow-pop transition hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 15 6-6 6 6" /></svg>
        </button>
      )}
    </>
  )
}
