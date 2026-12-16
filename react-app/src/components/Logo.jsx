import { Link } from 'react-router-dom'

// SVG re-creation of the academy mark: a graduation cap formed from </> brackets
// (blue left, gold right, gold tassel). To use the original artwork, put the file
// in public/ and swap the <svg> for an <img>.
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size * 1.15} height={size} viewBox="0 0 48 40" aria-hidden="true">
      <path d="M22 5 3 15.5 22 26v-6l-10-4.5L22 11Z" fill="#1E88E5" />
      <path d="M26 5l19 10.5L26 26v-6l10-4.5L26 11Z" fill="#E5AD22" />
      <path d="M25 6.5 21 27h2.6l4-20.5Z" fill="#1769C2" />
      <path d="M9 21v9q0 5 5 5h10v-3H14q-2 0-2-2v-9Z" fill="#1E88E5" />
      <path d="M24 35h10q5 0 5-5v-9h-3v9q0 2-2 2H24Z" fill="#E5AD22" />
      <path d="M42 16v10" stroke="#E5AD22" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="29" r="2.2" fill="#E5AD22" />
    </svg>
  )
}

export default function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Cursor Computers Academy home">
      <LogoMark size={34} />
      <span className="leading-none">
        <span className="block text-[14px] font-extrabold tracking-tight text-ink sm:text-[15px]">CURSOR COMPUTERS</span>
        <span className="mt-1 block text-[10px] font-medium tracking-[0.42em] text-muted">ACADEMY</span>
      </span>
    </Link>
  )
}
