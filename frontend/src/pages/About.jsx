import PageBanner from '../components/PageBanner.jsx'
import Intro from '../components/About.jsx'
import AboutStats from '../components/AboutStats.jsx'
import CompanyProfile from '../components/CompanyProfile.jsx'
import WhyTesting from '../components/WhyTesting.jsx'
import AreaExplorer from '../components/AreaExplorer.jsx'
import Sectors from '../components/Sectors.jsx'
import Connect from '../components/Connect.jsx'

export default function About() {
  return (
    <>
      <PageBanner eyebrow="Who we are" title="About Us" image="/images/hero-sindhuli.jpg"
        text="A material testing laboratory in Koshi Province." />
      <Intro />
      <AboutStats />
      <CompanyProfile />
      <WhyTesting />
      <AreaExplorer />
      <Sectors />
      <Connect />
    </>
  )
}
