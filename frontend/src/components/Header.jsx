import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'

const links = [
  ['Our Services', '/#tests'],
  ['Our Projects', '/#projects'],
  ['Process', '/#process'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
]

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
      <div className="wrap flex items-center justify-between gap-3 py-4">
        <Link to="/" onClick={close} className="flex shrink-0 items-center gap-2 leading-tight sm:gap-3">
          <img src="/images/logo.png" alt="Mechi Civil Engineering Laboratory Pvt. Ltd. logo" className="h-11 w-11 rounded-full ring-1 ring-white/60 sm:h-14 sm:w-14" />
          <span className="font-display text-sm font-bold leading-snug sm:hidden">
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
            {links.map(([label, to]) => (
              <Link key={to} to={to} onClick={close} className="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-sun after:transition-all hover:after:w-full">
                {label}
              </Link>
            ))}
            <Link to="/quote" onClick={close} className="btn text-center sm:hidden">Request a Quote</Link>
          </nav>
          <Link to="/quote" onClick={close} className="btn hidden shrink-0 whitespace-nowrap px-4 py-2.5 sm:inline-block">Request a Quote</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="rounded-full border border-current px-3 py-2 text-xs font-semibold lg:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </motion.header>
  )
}
