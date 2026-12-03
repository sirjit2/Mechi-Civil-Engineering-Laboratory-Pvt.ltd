import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig, motion, useScroll } from 'motion/react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import BottomNav from './components/BottomNav.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import Quote from './pages/Quote.jsx'

export default function App() {
  const [selected, setSelected] = useState([])
  const { scrollYProgress } = useScroll()

  const addTest = (name) =>
    setSelected((list) => (list.includes(name) ? list : [...list, name]))

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <motion.div className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-sun" style={{ scaleX: scrollYProgress }} />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home onQuote={addTest} />} />
          <Route path="/quote" element={<Quote selected={selected} setSelected={setSelected} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <BottomNav />
    </MotionConfig>
  )
}
