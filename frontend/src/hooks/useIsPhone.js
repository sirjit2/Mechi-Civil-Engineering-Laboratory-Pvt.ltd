import { useSyncExternalStore } from 'react'

// Matches the width below Tailwind's "sm" breakpoint.
const query = window.matchMedia('(max-width: 639.98px)')

const subscribe = (onChange) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export default function useIsPhone() {
  return useSyncExternalStore(subscribe, () => query.matches)
}
