import Hero from '../components/Hero.jsx'
import Highlights from '../components/Highlights.jsx'
import About from '../components/About.jsx'
import Sectors from '../components/Sectors.jsx'
import Process from '../components/Process.jsx'
import CallToAction from '../components/CallToAction.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <About showLink />
      <Process />
      <Sectors />
      <CallToAction />
    </>
  )
}
