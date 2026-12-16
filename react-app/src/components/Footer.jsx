import { Link } from 'react-router-dom'
import { LogoMark } from './Logo.jsx'
import { CapIcon, ClockIcon, LayersIcon, MailIcon, PhoneIcon, PinIcon } from './icons.jsx'

import { ACADEMY as CONTACT, MAPS_HREF } from '../academy.js'
// Academy details (address, phone, hours...) live in src/academy.js. Edit them there.

const EXPLORE = [
  { label: 'Home', to: '/' },
  { label: 'All Subjects', to: '/', subjects: true },
  { label: 'Notes', to: '/notes' },
  { label: 'Programs', to: '/programs' },
  { label: 'Quizzes', to: '/quiz' },
  { label: 'Playground', to: '/playground' },
]
const ACADEMY = [
  { label: 'About Us', to: '/about' },
  { label: 'Classes', to: '/classes' },
  { label: 'FAQ', to: '/faq' },
]

const goToSubjects = () => setTimeout(() => document.getElementById('explore-subjects')?.scrollIntoView({ behavior: 'smooth' }), 300)
const linkCls = 'inline-block text-[13px] text-white/70 hover:text-white'

function Group({ icon: Icon, title, children, divider = true }) {
  return (
    <div className={divider ? 'lg:border-l lg:border-white/10 lg:pl-10' : ''}>
      <h3 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
        <Icon size={16} className="text-gold-400" />{title}
      </h3>
      {children}
    </div>
  )
}

export default function Footer() {
  const academy = ACADEMY.filter((a) => a.to)
  const cols = 2 + (academy.length ? 1 : 0)
  return (
    <footer className="mt-16 bg-brand-900 text-white">
      <div className="h-[3px] bg-gold-500" />

      <div className="mx-auto max-w-[1200px] px-4 pb-6 pt-12 sm:px-6">
        <div className={`grid gap-8 md:grid-cols-2 lg:gap-10 ${cols === 3 ? 'lg:grid-cols-[1.2fr_0.7fr_0.8fr_1.5fr]' : 'lg:grid-cols-[1.15fr_0.6fr_1.35fr]'}`}>
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3.5">
              <LogoMark size={38} />
              <span className="h-10 w-px bg-white/20" />
              <span className="leading-none">
                <span className="block text-base font-bold tracking-tight">CURSOR COMPUTERS</span>
                <span className="mt-1 block text-[10px] font-medium tracking-[0.5em] text-white/70">ACADEMY</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">Structured computer science learning for everyone — simple, practical and easy to follow.</p>
                      </div>

          <Group icon={LayersIcon} title="Explore">
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.label}><Link to={l.to} onClick={l.subjects ? goToSubjects : undefined} className={linkCls}>{l.label}</Link></li>
              ))}
            </ul>
          </Group>

          {academy.length > 0 && (
            <Group icon={CapIcon} title="Academy">
              <ul className="mt-4 space-y-2.5">{academy.map((l) => <li key={l.label}><Link to={l.to} className={linkCls}>{l.label}</Link></li>)}</ul>
            </Group>
          )}

          <Group icon={PinIcon} title="Contact & Location">
            <ul className="mt-4 space-y-3 text-[13px] text-white/75">
              <li className="grid grid-cols-[18px_1fr] items-start gap-3"><MailIcon size={16} className="mt-0.5 text-gold-400" />
                <a href={`mailto:${CONTACT.email}`} className="inline-block w-fit break-all hover:text-white">{CONTACT.email}</a></li>
              <li className="grid grid-cols-[18px_1fr] items-start gap-3"><PhoneIcon size={16} className="mt-0.5 text-gold-400" />
                <a href={CONTACT.phoneHref} className="inline-block w-fit hover:text-white">{CONTACT.phoneLabel}</a></li>
              <li className="grid grid-cols-[18px_1fr] items-start gap-3"><ClockIcon size={16} className="mt-0.5 text-gold-400" />
                <span className="leading-snug">{CONTACT.hours.map((h) => <span key={h} className="block">{h}</span>)}</span></li>
              <li className="grid grid-cols-[18px_1fr] items-start gap-3"><PinIcon size={16} className="mt-0.5 text-gold-400" />
                <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                  <address className="max-w-[260px] text-xs not-italic leading-snug text-white/65">{CONTACT.address}</address>
                  <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-gold-500/60 px-2.5 py-1 text-xs font-medium text-white/90 hover:border-gold-400 hover:text-white">
                    View on Google Maps
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div></li>
            </ul>
          </Group>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cursor Computers Academy. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-medium text-gold-400 hover:text-gold-400/80 hover:underline self-start sm:self-auto">Back to top</button>
        </div>
      </div>
    </footer>
  )
}
