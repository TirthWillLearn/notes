import { Link } from 'react-router-dom'
import { LogoMark } from './Logo.jsx'
import { ArrowRight, ClockIcon, PhoneIcon, PinIcon } from './icons.jsx'

/* ------------------------------------------------------------------
   Academy details. Edit here only.
   - email:  leave null until the official address is confirmed.
   - mapsUrl: paste the verified Google Maps share link of the academy.
             While null, the button opens a Google Maps search for the address.
   - ACADEMY links: set `to` when the page exists (null = not available yet).
------------------------------------------------------------------- */
const CONTACT = {
  email: null,
  phoneLabel: '+91 91379 31761',
  phoneHref: 'tel:+919137931761',
  hours: ['Mon – Sat: 9:00 AM – 9:00 PM', 'Sun: 9:00 AM – 1:00 PM'],
  address: ['Shop No 16, Arihant Darshan CHS Ltd,', '90 Feet Rd, above IDBI Bank, Venkatesh Park,', 'Bhayandar West, Mira Bhayandar,', 'Maharashtra 401101'],
  mapsUrl: null,
}
const MAPS_HREF = CONTACT.mapsUrl
  || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Cursor Computers Academy, ${CONTACT.address.join(' ')}`)}`

const ACADEMY = [
  { label: 'About', to: null },
  { label: 'Classes', to: null },
  { label: 'Learning Resources', to: null },
]

const goToSubjects = () => setTimeout(() => document.getElementById('explore-subjects')?.scrollIntoView({ behavior: 'smooth' }), 300)

function GroupTitle({ children }) {
  return (
    <h3 className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-white">
      <span className="h-[3px] w-6 rounded-full bg-gold-500" />{children}
    </h3>
  )
}

const linkCls = 'text-[15px] text-white/75 transition hover:text-white'

function MapsPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z" fill="#EA4335" />
      <path d="M12 2a7 7 0 0 0-5.600 2.800L12 11Z" fill="#4285F4" />
      <path d="M5 9c0 1.400.4 2.800 1 4.100L12 11 6.400 4.800A7 7 0 0 0 5 9Z" fill="#FBBC04" />
      <path d="M12 2a7 7 0 0 1 5.600 2.800L12 11Z" fill="#34A853" />
      <circle cx="12" cy="9" r="2.600" fill="#fff" />
    </svg>
  )
}

function Waves() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wBlue" x1="0" x2="1"><stop offset="0" stopColor="#2589e8" stopOpacity=".55" /><stop offset="1" stopColor="#2589e8" stopOpacity="0" /></linearGradient>
        <linearGradient id="wGold" x1="0" x2="1"><stop offset="0" stopColor="#e5ad22" stopOpacity="0" /><stop offset="1" stopColor="#f2c75c" stopOpacity=".9" /></linearGradient>
      </defs>
      <path d="M0 120C220 70 420 100 640 128S1040 150 1440 110" fill="none" stroke="url(#wBlue)" strokeWidth="2.500" />
      <path d="M0 140C260 90 480 120 720 135S1160 140 1440 70" fill="none" stroke="url(#wGold)" strokeWidth="2" />
      <path d="M0 160V122C220 72 420 102 640 130S1040 152 1440 112V160Z" fill="#0a2a66" opacity=".35" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#04122b] text-white">
      {/* thin glossy gold → blue top border */}
      <div className="relative h-[3px] bg-gradient-to-r from-gold-500 via-gold-400 via-40% to-brand-500 shadow-[0_0_14px_rgba(37,137,232,0.7)]" />
      {/* royal-blue illumination */}
      <div className="pointer-events-none absolute -left-32 top-10 size-[420px] rounded-full bg-brand-600/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 top-0 size-[360px] rounded-full bg-brand-500/25 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-[520px] rounded-full bg-brand-600/20 blur-[90px]" />
      <Waves />

      <div className="relative mx-auto max-w-[1400px] px-4 pb-8 pt-14 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_0.85fr_1.7fr] lg:gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4">
              <LogoMark size={46} />
              <span className="h-12 w-px bg-white/20" />
              <span className="leading-none">
                <span className="block text-lg font-extrabold tracking-tight">CURSOR COMPUTERS</span>
                <span className="mt-1.5 block text-[11px] font-medium tracking-[0.5em] text-white/70">ACADEMY</span>
              </span>
            </div>
            <p className="mt-6 max-w-xs text-[17px] leading-relaxed text-white/85">Structured computer science learning for everyone — simple, practical and easy to follow.</p>
            <svg width="190" height="14" viewBox="0 0 190 14" className="mt-3" aria-hidden="true"><path d="M2 10C50 2 120 2 188 8" stroke="#e5ad22" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <GroupTitle>Explore</GroupTitle>
            <ul className="mt-6 space-y-3.5">
              <li><Link to="/" className={linkCls}>Home</Link></li>
              <li><Link to="/" onClick={goToSubjects} className="inline-flex items-center gap-2 text-[15px] font-semibold text-gold-400 transition hover:text-gold-400/80">All Subjects <ArrowRight size={16} /></Link></li>
              <li><Link to="/notes" className={linkCls}>Notes</Link></li>
              <li><Link to="/programs" className={linkCls}>Programs</Link></li>
              <li><Link to="/quiz" className={linkCls}>Quizzes</Link></li>
            </ul>
          </nav>

          {/* Academy */}
          <nav aria-label="Academy">
            <GroupTitle>Academy</GroupTitle>
            <ul className="mt-6 space-y-3.5">
              {ACADEMY.map((a) => (
                <li key={a.label}>
                  {a.to
                    ? <Link to={a.to} className={linkCls}>{a.label}</Link>
                    : <span className="inline-flex items-center gap-2 text-[15px] text-white/55" title="Coming soon">{a.label}<span className="rounded-full border border-gold-500/40 px-2 py-px text-[10px] font-semibold uppercase tracking-wider text-gold-400">Soon</span></span>}
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & Location */}
          <div>
            <GroupTitle>Contact &amp; Location</GroupTitle>
            <ul className="mt-6 space-y-4 text-[15px] text-white/80">
              {CONTACT.email && (
                <li className="flex items-center gap-4"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-gold-400" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-white hover:underline hover:decoration-gold-500 hover:underline-offset-4">{CONTACT.email}</a></li>
              )}
              <li className="flex items-center gap-4"><PhoneIcon size={22} className="shrink-0 text-gold-400" />
                <a href={CONTACT.phoneHref} className="hover:text-white hover:underline hover:decoration-gold-500 hover:underline-offset-4">{CONTACT.phoneLabel}</a></li>
              <li className="flex items-start gap-4"><ClockIcon size={22} className="shrink-0 text-gold-400" />
                <span className="leading-relaxed">{CONTACT.hours.map((l) => <span key={l} className="block">{l}</span>)}</span></li>
              <li className="flex items-start gap-4"><PinIcon size={22} className="mt-0.5 shrink-0 text-gold-400" />
                <address className="not-italic leading-relaxed">{CONTACT.address.map((l) => <span key={l} className="block">{l}</span>)}</address></li>
            </ul>
            <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-gold-500 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(229,173,34,0.15),0_6px_20px_rgba(0,0,0,0.25)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10">
              <MapsPin />View on Google Maps
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cursor Computers Academy. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1.5 self-start font-semibold text-gold-400 transition hover:text-gold-400/80 sm:self-auto">
            Back to Top <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
