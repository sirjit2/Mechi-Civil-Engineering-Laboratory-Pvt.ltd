import PageBanner from '../components/PageBanner.jsx'
import ServiceGrid from '../components/Services.jsx'
import TestIndex from '../components/TestIndex.jsx'
import CallToAction from '../components/CallToAction.jsx'

export default function Services({ onQuote }) {
  return (
    <>
      <PageBanner eyebrow="What we test" title="Our Services" image="/images/hero-excavator.jpg"
        text="Soil, aggregate, concrete, steel, masonry and field testing." />
      <ServiceGrid onQuote={onQuote} />
      <TestIndex />
      <CallToAction />
    </>
  )
}
