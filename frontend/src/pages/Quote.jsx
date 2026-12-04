import PageBanner from '../components/PageBanner.jsx'
import QuoteForm from '../components/QuoteForm.jsx'

export default function Quote({ selected, setSelected }) {
  return (
    <>
      <PageBanner eyebrow="Start here" title="Request a quote" image="/images/hero-paving.jpg"
        text="Choose your tests and share a few project details." />
      <QuoteForm selected={selected} setSelected={setSelected} />
    </>
  )
}
