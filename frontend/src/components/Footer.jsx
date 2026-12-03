import { company } from '../config.js'
import { credits } from '../data/credits.js'

export default function Footer() {
  return (
    <footer className="border-t border-line pt-8 pb-24 text-sm text-muted sm:pb-8">
      <div className="wrap">
        <p>&copy; {new Date().getFullYear()} {company.name}</p>
        <details className="mt-3">
          <summary className="cursor-pointer">Photo credits (Wikimedia Commons; cropped for display)</summary>
          <ul className="mt-2 ml-5 list-disc">
            {Object.entries(credits).map(([id, c]) => (
              <li key={id}>
                {c.title}: <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline">photo</a> by {c.artist}, {c.license}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
