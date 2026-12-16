import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { subjects } from '../subjects.js'

const linkCls = 'block w-full sm:w-auto text-left px-[18px] py-3 text-sm font-semibold text-gray-700 hover:text-indigo-600 hover:bg-[#f0f5ff] transition cursor-pointer max-sm:border-b max-sm:border-gray-200'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [openDrop, setOpenDrop] = useState(null)
  const { pathname } = useLocation()
  const close = () => { setOpen(false); setOpenDrop(null) }

  return (
    <nav className="sticky top-0 z-[1000] bg-white border-b border-gray-200 shadow-sm">
      <div className="relative mx-auto flex max-w-[1000px] items-center px-[15px]">
        <div className={`${open ? 'flex' : 'hidden'} sm:flex max-sm:absolute max-sm:top-full max-sm:left-0 max-sm:w-full max-sm:flex-col max-sm:bg-white max-sm:shadow-lg max-sm:z-[1002] flex-1 items-center`}>
          <Link to="/" onClick={close} className={`${linkCls} ${pathname === '/' ? 'text-indigo-600 bg-[#f0f5ff]' : ''}`}>Home</Link>
          {subjects.map((s) => {
            const active = pathname.startsWith('/' + s.slug)
            const isOpen = openDrop === s.slug
            return (
              <div key={s.slug} className="group relative max-sm:w-full">
                <button
                  type="button"
                  onClick={() => setOpenDrop(isOpen ? null : s.slug)}
                  className={`${linkCls} ${active ? 'text-indigo-600 bg-[#f0f5ff]' : ''}`}
                >
                  {s.nav} &#9662;
                </button>
                <div className={`${isOpen ? 'block' : 'hidden'} sm:hidden sm:group-hover:block sm:absolute sm:top-full sm:left-0 sm:min-w-40 sm:rounded-b-lg sm:border sm:border-gray-200 bg-white sm:shadow-lg z-[1001]`}>
                  {['theory', 'programs', 'quiz'].map((p) => (
                    <NavLink key={p} to={`/${s.slug}/${p}`} onClick={close}
                      className="block border-b border-gray-100 px-[18px] py-[11px] text-sm text-gray-700 hover:bg-[#f0f5ff] hover:text-indigo-600 max-sm:pl-9 capitalize">
                      {p}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <button type="button" aria-label="Menu" onClick={() => setOpen(!open)} className="ml-auto p-3 text-[22px] text-gray-700 sm:hidden">&#9776;</button>
      </div>
    </nav>
  )
}
