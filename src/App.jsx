import { useState } from 'react'
import { MotionConfig, motion, useScroll } from 'motion/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import About from './components/About.jsx'
import QuoteForm from './components/QuoteForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [selected, setSelected] = useState([])
  const { scrollYProgress } = useScroll()

  const addTest = (name) =>
    setSelected((list) => (list.includes(name) ? list : [...list, name]))

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-sun" style={{ scaleX: scrollYProgress }} />
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Services onQuote={addTest} />
        <Process />
        <About />
        <QuoteForm selected={selected} setSelected={setSelected} />
      </main>
      <Footer />
    </MotionConfig>
  )
}
