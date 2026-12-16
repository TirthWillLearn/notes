import { ACADEMY, MAPS_HREF } from '../academy.js'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from './icons.jsx'

const row = 'grid grid-cols-[22px_1fr] items-start gap-3'

/** Phone, email, opening hours and address with call / email / map buttons. */
export default function ContactCard({ title = 'Visit or call us' }) {
  return (
    <section aria-label={title} className="card p-6 sm:p-8">
      <h2 className="section-title">{title}</h2>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <ul className="space-y-4 text-sm text-slate-600">
          <li className={row}><PhoneIcon size={20} className="mt-0.5 text-brand-600" /><a href={ACADEMY.phoneHref} className="font-semibold text-ink hover:text-brand-600">{ACADEMY.phoneLabel}</a></li>
          <li className={row}><MailIcon size={20} className="mt-0.5 text-brand-600" /><a href={`mailto:${ACADEMY.email}`} className="break-all font-semibold text-ink hover:text-brand-600">{ACADEMY.email}</a></li>
          <li className={row}><ClockIcon size={20} className="mt-0.5 text-brand-600" /><span>{ACADEMY.hours.map((h) => <span key={h} className="block">{h}</span>)}</span></li>
        </ul>
        <div className={row + ' text-sm text-slate-600'}>
          <PinIcon size={20} className="mt-0.5 text-brand-600" />
          <address className="not-italic leading-relaxed">{ACADEMY.address}</address>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={ACADEMY.phoneHref} className="btn btn-primary"><PhoneIcon size={16} />Call now</a>
        <a href={`mailto:${ACADEMY.email}`} className="btn btn-secondary"><MailIcon size={16} />Send an email</a>
        <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <PinIcon size={16} />View on Google Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  )
}
