const search = (query) => encodeURIComponent(query)

export default function BranchCard({ branch: b }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-lg shadow-deep/5">
      <iframe
        title={`Map of ${b.town}`}
        src={`https://www.google.com/maps?q=${search(b.mapQuery)}&z=14&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-64 w-full border-0 sm:h-52"
      />
      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="text-xs font-bold uppercase tracking-widest text-brand">{b.type}</span>
        <h3 className="text-2xl font-bold">{b.town}</h3>
        <p className="text-muted">{b.address}</p>
        {b.phone && <a href={`tel:${b.phone}`} className="font-semibold">{b.phone}</a>}
        {b.contact && <p className="text-muted">{b.contact}</p>}
        <a
          href={b.mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${search(b.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-auto self-start"
        >
          Open in Google Maps
        </a>
      </div>
    </article>
  )
}
