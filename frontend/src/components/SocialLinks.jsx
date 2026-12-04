import { networks } from '../data/socials.jsx'

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {networks.map((n) => (
        <li key={n.name}>
          <a href={n.href} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-current px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-sun hover:bg-sun hover:text-deep">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {n.icon}
            </svg>
            {n.name}
          </a>
        </li>
      ))}
    </ul>
  )
}
