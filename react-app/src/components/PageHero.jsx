/** Top of the Academy pages: small label, title, intro. */
export default function PageHero({ label, title, accent, text }) {
  return (
    <header className="pb-8 pt-2">
      <p className="eyebrow">{label}</p>
      <h1 className="page-title mt-2">{title} {accent}</h1>
      <p className="page-lead">{text}</p>
    </header>
  )
}
