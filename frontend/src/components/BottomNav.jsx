import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/nav.js'

// One icon per link, in the same order as navLinks.
const icons = [
  'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9',
  'M3 21h18M5 21V9l6-4v16M11 21h8V3l-8 5',
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5M12 8h.01',
  'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2',
]

export default function BottomNav() {
  return (
    <nav aria-label="Pages" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] text-ink shadow-[0_-4px_16px_rgb(8_42_32/0.12)] backdrop-blur sm:hidden">
      {navLinks.map(([label, to], i) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `flex h-16 flex-col items-center justify-center gap-1 px-0.5 text-center text-[11px] font-semibold leading-tight active:bg-soft active:text-brand ${isActive ? 'bg-soft text-brand' : ''}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-brand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[i]} />
          </svg>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
