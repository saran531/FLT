import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Ensures every route transition (links, dropdowns, breadcrumbs, CTAs,
 * and browser Back/Forward navigation) starts cleanly at the top of the page.
 */
function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const targetEl = document.getElementById(targetId)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname, hash, key])

  return null
}

export default ScrollToTop
