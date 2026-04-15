import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/siteData'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

const navLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
    isActive
      ? '!bg-slate-900 !text-white shadow-md'
      : 'text-slate-700 hover:bg-amber-100 hover:text-slate-950'
  }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

        {/* LOGO */}
        <NavLink to="/" className="max-w-52">
          <span className="block text-xs font-semibold uppercase tracking-[0.35em] text-amber-600">
            Elevate Institute
          </span>
          <span className="text-lg font-bold text-slate-950">
            Learn Skills That Build Careers
          </span>
        </NavLink>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navLinkClass}>
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* MOBILE NAV */}
      {isOpen && (
        <nav className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar