import QuoteForm from '../components/QuoteForm.jsx'

export default function Quote({ selected, setSelected }) {
  return (
    <>
      <div className="bg-deep pb-16 pt-36 text-white">
        <div className="wrap">
          <h1 className="text-5xl font-bold md:text-7xl">Request a quote</h1>
          <p className="mt-4 text-lg text-white/80">Choose your tests and share a few project details.</p>
        </div>
      </div>
      <QuoteForm selected={selected} setSelected={setSelected} />
    </>
  )
}
