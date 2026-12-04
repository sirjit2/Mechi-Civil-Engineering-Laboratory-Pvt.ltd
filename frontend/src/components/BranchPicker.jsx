import { useState } from 'react'
import { branches } from '../data/branches.js'
import BranchCard from './BranchCard.jsx'

// Phone layout: one map at a time, chosen with the buttons above it.
export default function BranchPicker() {
  const [index, setIndex] = useState(0)
  const branch = branches[index]

  return (
    <div>
      <div role="group" aria-label="Choose a location" className="mb-4 grid grid-cols-3 gap-2">
        {branches.map((b, i) => (
          <button
            key={b.town}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`rounded-2xl border px-2 py-3 text-sm font-bold leading-tight transition-colors ${
              i === index ? 'border-brand bg-brand text-white' : 'border-line bg-white'
            }`}
          >
            {b.town}
          </button>
        ))}
      </div>
      {/* The key loads a fresh map without adding to the browser's Back history. */}
      <BranchCard key={branch.town} branch={branch} />
    </div>
  )
}
