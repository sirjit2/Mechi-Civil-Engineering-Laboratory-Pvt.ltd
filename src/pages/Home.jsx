import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import Services from '../components/Services.jsx'
import Process from '../components/Process.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'

export default function Home({ onQuote }) {
  return (
    <>
      <Hero />
      <Marquee />
      <Services onQuote={onQuote} />
      <Process />
      <About />
      <Contact />
    </>
  )
}
