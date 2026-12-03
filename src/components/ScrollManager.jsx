import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the section named in the URL, or to the top of a new page.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}
