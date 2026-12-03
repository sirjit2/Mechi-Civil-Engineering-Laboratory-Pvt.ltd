import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'

const links = [
  ['Testing', '#tests'],
  ['Process', '#process'],
  ['About', '#about'],
]

export default function Header() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
        solid ? 'bg-paper/90 text-ink shadow-sm backdrop-blur' : 'text-white'
      }`}
    >
      <div className="wrap flex items-center justify-between gap-4 py-4">
        <a href="#top" className="leading-tight">
          <b className="font-display block text-xl tracking-[0.18em]">MECHI</b>
          <span className="text-[11px] opacity-80">Civil Engineering Laboratory Pvt. Ltd.</span>
        </a>
        <nav className="flex items-center gap-8 text-sm font-medium">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="relative hidden after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-sun after:transition-all hover:after:w-full md:inline">
              {label}
            </a>
          ))}
          <a href="#quote" className="btn shrink-0 whitespace-nowrap px-4 py-2.5">Request a Quote</a>
        </nav>
      </div>
    </motion.header>
  )
}
