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
        <Link to="/" onClick={close} className="leading-tight">
          <b className="font-display block text-xl tracking-[0.18em]">MECHI</b>
          <span className="hidden text-[11px] opacity-80 sm:block">Civil Engineering Laboratory Pvt. Ltd.</span>
        </Link>
        <div className="flex items-center gap-3 md:gap-8">
          <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-4 bg-paper px-5 py-5 text-sm font-medium text-ink shadow-lg md:static md:flex md:flex-row md:gap-8 md:bg-transparent md:p-0 md:text-inherit md:shadow-none`}>
            {links.map(([label, to]) => (
              <Link key={to} to={to} onClick={close} className="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-sun after:transition-all hover:after:w-full">
                {label}
              </Link>
            ))}
          </nav>
          <Link to="/quote" onClick={close} className="btn shrink-0 whitespace-nowrap px-4 py-2.5">Request a Quote</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="rounded-full border border-current px-3 py-2 text-xs font-semibold md:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </motion.header>
  )
}
