export default function SubjectIcon({ subject, size = 44 }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl border border-brand-100 bg-brand-50 font-extrabold tracking-tight text-brand-600"
      style={{ width: size, height: size, fontSize: size * (subject.short.length > 2 ? 0.3 : 0.4) }}
    >
      {subject.short}
    </span>
  )
}
