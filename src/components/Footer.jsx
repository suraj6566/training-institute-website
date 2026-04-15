import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/siteData'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        
        {/* LEFT */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Elevate Institute
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">
            Career-focused learning for ambitious students and professionals.
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            We combine expert-led classes, project-based learning, and
            placement support to help learners grow into confident,
            job-ready professionals.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className="text-slate-400 hover:text-amber-400 transition"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>24 Knowledge Park, Bengaluru</li>
            <li>dummy@elevateinstitute.com</li>
            <li>+91 1111100000</li>
          </ul>
        </div>

      </div>
    </footer>
  )
}

export default Footer