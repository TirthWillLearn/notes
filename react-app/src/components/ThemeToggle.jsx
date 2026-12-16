import { useState } from 'react'
import { MoonIcon, SunIcon } from './icons.jsx'

const KEY = 'cca-theme'
const isDark = () => document.documentElement.classList.contains('dark')

/** Sun / moon button. Light by default; the student's choice is remembered. */
export default function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(isDark)

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem(KEY, next ? 'dark' : 'light') } catch { /* storage unavailable */ }
    setDark(next)
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}
      className={`grid size-10 place-items-center rounded-lg text-ink transition hover:bg-brand-50 ${className}`}>
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
