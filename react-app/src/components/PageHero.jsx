/** Top section of the Academy pages: small label, big title with a gold underline on the accent word, intro text. */
export default function PageHero({ Icon, label, title, accent, text }) {
  return (
    <section className="relative pb-8 pt-2">
      <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
        {Icon && <Icon size={16} />}{label}
      </span>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-900 sm:text-5xl">
        {title} <span className="relative inline-block text-brand-600">{accent}<span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gold-500" /></span>
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{text}</p>
    </section>
  )
}
