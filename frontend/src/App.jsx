import { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig, motion, useScroll } from 'motion/react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import BottomNav from './components/BottomNav.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Quote from './pages/Quote.jsx'

export default function App() {
  const [selected, setSelected] = useState([])
  const { scrollYProgress } = useScroll()
  const { pathname } = useLocation()

  const addTest = (name) =>
    setSelected((list) => (list.includes(name) ? list : [...list, name]))

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <motion.div className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-sun" style={{ scaleX: scrollYProgress }} />
      <Header />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services onQuote={addTest} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quote" element={<Quote selected={selected} setSelected={setSelected} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
      <Footer />
      <BottomNav />
    </MotionConfig>
  )
}
