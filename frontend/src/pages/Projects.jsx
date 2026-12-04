import PageBanner from '../components/PageBanner.jsx'
import ProjectCarousel from '../components/Projects.jsx'
import ProjectList from '../components/ProjectList.jsx'
import CallToAction from '../components/CallToAction.jsx'

export default function Projects() {
  return (
    <>
      <PageBanner eyebrow="Around our region" title="Projects in Koshi Province" image="/images/hero-karnali.jpg"
        text="Notable public infrastructure in the province, shown for reference. These are not listed as our own work." />
      <ProjectCarousel />
      <ProjectList />
      <CallToAction />
    </>
  )
}
