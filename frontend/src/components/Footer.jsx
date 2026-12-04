import { Link } from 'react-router-dom'
import { company } from '../config.js'
import { credits } from '../data/credits.js'
import { branches } from '../data/branches.js'
import { categories } from '../data/tests.js'
import { navLinks } from '../data/nav.js'
import SocialLinks from './SocialLinks.jsx'

const heading = 'font-display mb-4 text-lg font-bold text-sun'
const link = 'transition-colors hover:text-sun'

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-deep pt-16 pb-24 text-sm text-white/75 sm:pb-10">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <img src="/images/logo.png" alt="" loading="lazy" className="h-20 w-20 rounded-full ring-1 ring-white/40" />
          <p className="font-display mt-4 text-lg font-bold text-white">{company.name}</p>
          <p className="mt-2">Material testing and site investigation for buildings, roads, bridges and other civil works.</p>
          <SocialLinks className="mt-5 text-white" />
        </div>
        <nav aria-label="Footer">
          <h2 className={heading}>Pages</h2>
          <ul className="space-y-2">
            {[...navLinks, ['Request a Quote', '/quote']].map(([label, to]) => (
              <li key={to}><Link to={to} className={link}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={heading}>Testing</h2>
          <ul className="space-y-2">
            {categories.slice(1).map((c) => (
              <li key={c}><Link to="/services" className={link}>{c}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Offices</h2>
          <ul className="space-y-3">
            {branches.map((b) => (
              <li key={b.town}>
                <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  <span className="block font-semibold text-white">{b.town} · {b.type}</span>
                  {b.address}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4"><a href={`tel:${company.phone}`} className={link}>{company.phone}</a></p>
          <p><a href={`mailto:${company.email}`} className={`${link} break-all`}>{company.email}</a></p>
        </div>
      </div>
      <div className="wrap mt-12 border-t border-white/15 pt-6">
        <p>&copy; {new Date().getFullYear()} {company.name}</p>
        <details className="mt-3">
          <summary className="cursor-pointer">Photo credits (Wikimedia Commons; cropped for display)</summary>
          <ul className="mt-2 ml-5 list-disc break-words">
            {Object.entries(credits).map(([id, c]) => (
              <li key={id}>
                {c.title}: <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline">photo</a> by {c.artist}, {c.license}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
