import { company } from '../config.js'

export default function ContactDetails({ className }) {
  const items = [
    ['Address', company.address],
    ['Phone', company.phone],
    ['Email', company.email || '[Add email address]'],
  ]
  return (
    <dl className={className}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="font-semibold">{label}</dt>
          <dd className="text-muted">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
