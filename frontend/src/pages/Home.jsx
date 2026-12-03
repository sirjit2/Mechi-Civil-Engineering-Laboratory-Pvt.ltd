import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Process from '../components/Process.jsx'
import Projects from '../components/Projects.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'

export default function Home({ onQuote }) {
  return (
    <>
      <Hero />
      <Services onQuote={onQuote} />
      <Projects />
      <Process />
      <About />
      <Contact />
    </>
  )
}
