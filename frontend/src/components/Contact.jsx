import ContactDetails from './ContactDetails.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section id="contact" className="wrap border-t border-line py-20 md:py-28">
      <Reveal>
        <h2 className="mb-8 text-4xl font-bold md:text-5xl">Contact us</h2>
        <ContactDetails className="grid gap-6 text-lg md:grid-cols-3" />
      </Reveal>
    </section>
  )
}
