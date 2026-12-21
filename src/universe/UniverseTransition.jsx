import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Brief golden energy sweep shown on client-side route changes.
 * Pure CSS transform/opacity animation, pointer-events none, sits below the
 * global cursor trail (z-index 900) and above page content.
 */
function UniverseTransition() {
  const { pathname } = useLocation()
  const prevPathRef = useRef(pathname)
  const timerRef = useRef(0)
  const [sweepKey, setSweepKey] = useState(0)

  useEffect(() => {
    if (prevPathRef.current === pathname) return undefined
    prevPathRef.current = pathname
    setSweepKey((k) => (k % 1000) + 1)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setSweepKey(0), 780)
    return () => window.clearTimeout(timerRef.current)
  }, [pathname])

  if (!sweepKey) return null

  return (
    <div key={sweepKey} className="flt-universe-transition" aria-hidden="true">
      <span className="flt-universe-transition__flare" />
      <span className="flt-universe-transition__sweep" />
    </div>
  )
}

export default UniverseTransition
