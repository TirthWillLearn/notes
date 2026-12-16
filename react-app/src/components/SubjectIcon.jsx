import { siCss, siHtml5, siJavascript, siMysql, siPhp, siPython } from 'simple-icons'

const mark = (icon) => (
  <svg viewBox="0 0 24 24" className="size-full" aria-hidden="true"><path d={icon.path} fill={`#${icon.hex}`} /></svg>
)

// Simple coffee-cup mark for the Java subjects (the Java logo is not in simple-icons).
const javaCup = (
  <svg viewBox="0 0 24 24" className="size-full" aria-hidden="true">
    <path d="M9.5 2.5c2 1.8-1.6 3-.2 4.8M13 1.5c2.2 2-1.8 3.2-.2 5.4" stroke="#E76F00" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M5 9h11v4.5A4.5 4.5 0 0 1 11.500 18h-2A4.500 4.500 0 0 1 5 13.500Z" fill="#5382A1" />
    <path d="M16 10.200h1.200a2.300 2.300 0 0 1 0 4.600H15.500" stroke="#5382A1" strokeWidth="1.500" fill="none" />
    <path d="M4 20.500h13" stroke="#E76F00" strokeWidth="1.500" strokeLinecap="round" />
  </svg>
)

// Generic database mark for SQL (there is no vendor-neutral SQL logo).
const dbMark = (
  <svg viewBox="0 0 24 24" className="size-full" aria-hidden="true" fill="none" stroke="#1769C2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5.500" rx="7.500" ry="3" /><path d="M4.500 5.500v6.500c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V5.500" /><path d="M4.500 12v6.500c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V12" />
  </svg>
)

const MARKS = { sql: dbMark, python: mark(siPython), mysql: mark(siMysql), php: mark(siPhp), java: javaCup, advjava: javaCup, html: mark(siHtml5), css: mark(siCss), javascript: mark(siJavascript) }

export default function SubjectIcon({ subject, size = 44 }) {
  const inner = Math.round(size * (subject.slug === 'mysql' ? 0.8 : 0.64))
  return (
    <span className="grid shrink-0 place-items-center rounded-[10px] border border-[#e6f0fd] bg-[#f3f8ff]" style={{ width: size, height: size }} aria-hidden="true">
      <span style={{ width: inner, height: inner }}>{MARKS[subject.slug]}</span>
    </span>
  )
}
