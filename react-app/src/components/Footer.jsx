import { Link } from 'react-router-dom'
import { LogoMark } from './Logo.jsx'
import { CapIcon, ClockIcon, LayersIcon, MailIcon, PhoneIcon, PinIcon } from './icons.jsx'

/* ------------------------------------------------------------------
   Academy details. Edit here only.
   - mapsUrl: paste the verified Google Maps share link of the academy.
              While null, the link opens a Google Maps search for the address.
   - ACADEMY: add { label, to } once the page exists. Items without a route are
              not shown, and the whole column hides until at least one is added.
------------------------------------------------------------------- */
const CONTACT = {
  email: 'info@cursorcomputersacademy.in',
  phoneLabel: '+91 91379 31761',
  phoneHref: 'tel:+919137931761',
  hours: ['Mon – Sat: 9:00 AM – 9:00 PM', 'Sun: 9:00 AM – 1:00 PM'],
  address: 'Shop No 16, Arihant Darshan CHS Ltd, 90 Feet Rd, above IDBI Bank, Venkatesh Park, Bhayandar West, Mira Bhayandar, Maharashtra 401101',
  mapsUrl: null,
}
const MAPS_HREF = CONTACT.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Cursor Computers Academy, ${CONTACT.address}`)}`

const EXPLORE = [
  { label: 'Home', to: '/' },
  { label: 'All Subjects', to: '/', subjects: true },
  { label: 'Notes', to: '/notes' },
  { label: 'Programs', to: '/programs' },
  { label: 'Quizzes', to: '/quiz' },
  { label: 'Playground', to: '/playground' },
]
// About / Classes / Learning Resources: no pages exist yet, so nothing is shown.
const ACADEMY = [] // e.g. { label: 'Classes', to: '/classes' }

const goToSubjects = () => setTimeout(() => document.getElementById('explore-subjects')?.scrollIntoView({ behavior: 'smooth' }), 300)
const linkCls = 'inline-block text-[13px] text-white/70 hover:text-white'

function Group({ icon: Icon, title, children, divider = true }) {
  return (
    <div className={divider ? 'lg:border-l lg:border-white/10 lg:pl-10' : ''}>
      <h3 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
        <Icon size={18} className="text-gold-400" />{title}
      </h3>
      {children}
    </div>
  )
}

function Waves() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wBlue" x1="0" x2="1"><stop offset="0" stopColor="#2589e8" stopOpacity=".5" /><stop offset=".6" stopColor="#2589e8" stopOpacity=".1" /><stop offset="1" stopColor="#2589e8" stopOpacity="0" /></linearGradient>
        <linearGradient id="wGold" x1="0" x2="1"><stop offset=".55" stopColor="#e5ad22" stopOpacity="0" /><stop offset="1" stopColor="#f2c75c" stopOpacity=".85" /></linearGradient>
      </defs>
      <path d="M0 80C240 40 460 70 700 90S1140 100 1440 60" fill="none" stroke="url(#wBlue)" strokeWidth="2" />
      <path d="M0 100C300 60 520 88 760 100S1180 104 1440 50" fill="none" stroke="url(#wGold)" strokeWidth="1.800" />
    </svg>
  )
}

export default function Footer() {
  const academy = ACADEMY.filter((a) => a.to)
  const cols = 2 + (academy.length ? 1 : 0)
  return (
    <footer className="relative isolate mt-16 overflow-hidden text-white" style={{ background: 'radial-gradient(520px 300px at 0% 30%, rgba(23,105,194,.30), transparent 70%), radial-gradient(460px 260px at 100% 0%, rgba(37,137,232,.22), transparent 70%), radial-gradient(700px 180px at 50% 100%, rgba(23,105,194,.22), transparent 70%), #04122b' }}>
      <div className="h-[3px] bg-gradient-to-r from-gold-500 via-brand-500 to-gold-500 shadow-[0_0_12px_rgba(37,137,232,0.6)]" />
      <Waves />

      <div className="relative mx-auto max-w-[1200px] px-4 pb-6 pt-10 sm:px-6">
        <div className={`grid gap-8 md:grid-cols-2 lg:gap-10 ${cols === 3 ? 'lg:grid-cols-[1.2fr_0.7fr_0.8fr_1.5fr]' : 'lg:grid-cols-[1.15fr_0.6fr_1.35fr]'}`}>
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3.5">
              <LogoMark size={38} />
              <span className="h-10 w-px bg-white/20" />
              <span className="leading-none">
                <span className="block text-base font-extrabold tracking-tight">CURSOR COMPUTERS</span>
                <span className="mt-1 block text-[10px] font-medium tracking-[0.5em] text-white/70">ACADEMY</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">Structured computer science learning for everyone — simple, practical and easy to follow.</p>
            <svg width="120" height="10" viewBox="0 0 190 14" className="mt-2" aria-hidden="true"><path d="M2 10C50 2 120 2 188 8" stroke="#e5ad22" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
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
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1 self-start font-medium text-gold-400 hover:text-gold-400/80 sm:self-auto">
            Back to Top <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
