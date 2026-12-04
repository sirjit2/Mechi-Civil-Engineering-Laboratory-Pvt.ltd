import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks } from '../data/nav.js'

export default function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))
  const solid = scrolled || open
  const close = () => setOpen(false)

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
        solid ? 'bg-paper/95 text-ink shadow-sm backdrop-blur' : 'text-white'
      }`}
    >
      <div className="wrap flex items-center justify-between gap-2 py-4 sm:gap-3">
        <Link to="/" onClick={close} className="flex min-w-0 items-center gap-2 leading-tight sm:shrink-0 sm:gap-3">
          <img src="/images/logo.png" alt="Mechi Civil Engineering Laboratory Pvt. Ltd. logo" className="h-10 w-10 shrink-0 rounded-full min-[360px]:h-11 min-[360px]:w-11 ring-1 ring-white/60 sm:h-14 sm:w-14" />
          <span className="font-display text-[11px] font-bold leading-snug min-[360px]:text-[13px] sm:hidden">
            Mechi Civil Engineering
            <span className="block">Laboratory Pvt. Ltd.</span>
          </span>
          <span className="hidden sm:block">
            <b className="font-display block text-xl tracking-[0.18em]">MECHI</b>
            <span className="block text-[11px] opacity-80">Civil Engineering Laboratory Pvt. Ltd.</span>
          </span>
        </Link>
        <div className="flex items-center gap-3 lg:gap-8">
          <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-4 bg-paper px-5 py-5 text-sm font-medium text-ink shadow-lg lg:static lg:flex lg:flex-row lg:gap-7 lg:bg-transparent lg:p-0 lg:text-inherit lg:shadow-none`}>
            {navLinks.map(([label, to]) => (
              <NavLink key={to} to={to} end onClick={close} className={({ isActive }) => `relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-sun after:transition-all ${isActive ? 'font-bold after:w-full' : 'after:w-0 hover:after:w-full'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link to="/quote" onClick={close} className="btn shrink-0 px-3 py-2 text-center text-xs max-[359px]:w-24 min-[360px]:whitespace-nowrap sm:px-4 sm:py-2.5 sm:text-sm">Request a Quote</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="hidden rounded-full border border-current px-3 py-2 text-xs font-semibold sm:block lg:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </motion.header>
  )
}
