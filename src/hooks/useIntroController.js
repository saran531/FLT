import { useState, useEffect, useCallback } from 'react'

const INTRO_SESSION_KEY = 'flt_intro_seen'

function computeInitialIntroState() {
  if (typeof window === 'undefined') return false

  try {
    const hasSeenIntro = window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true'
    const currentPath = window.location.pathname
    const navEntries = window.performance?.getEntriesByType?.('navigation')
    const navType = navEntries?.[0]?.type
    const isBackForward = navType === 'back_forward'

    // Case 1 & Case 5: New browsing session on root or any direct internal URL
    if (!hasSeenIntro) {
      return true
    }

    // Case 2: Browser load/refresh on the Home page retriggers the intro
    if (currentPath === '/' && !isBackForward) {
      return true
    }

    return false
  } catch {
    return true
  }
}

export function useIntroController() {
  const [showIntro, setShowIntro] = useState(computeInitialIntroState)

  const markIntroSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true')
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, [])

  const completeIntro = useCallback(() => {
    markIntroSeen()
    setShowIntro(false)
  }, [markIntroSeen])

  const skipIntro = useCallback(() => {
    markIntroSeen()
    setShowIntro(false)
  }, [markIntroSeen])

  useEffect(() => {
    if (!showIntro) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showIntro])

  return {
    showIntro,
    completeIntro,
    skipIntro,
  }
}

