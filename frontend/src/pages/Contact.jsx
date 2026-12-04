import PageBanner from '../components/PageBanner.jsx'
import Offices from '../components/Contact.jsx'
import CallToAction from '../components/CallToAction.jsx'

export default function Contact() {
  return (
    <>
      <PageBanner eyebrow="Get in touch" title="Contact Us" image="/images/hero-mechi.jpg"
        text="Our head office is in Birtamod, with branches in Urlabari and Ilam Bazaar." />
      <Offices />
      <CallToAction />
    </>
  )
}
