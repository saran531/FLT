import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useIntro } from '../context/IntroContext'
import { getUniverseRoute } from './universeBus'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function supportsWebGL() {
  try {
    const test = document.createElement('canvas')
    const gl = test.getContext('webgl2') || test.getContext('webgl') || test.getContext('experimental-webgl')
    if (!gl) return false
    const lose = gl.getExtension('WEBGL_lose_context')
    if (lose) lose.loseContext()
    return true
  } catch {
    return false
  }
}

/**
 * Fixed full-viewport WebGL stage that lives behind the whole application.
 * Mounted once in MainLayout; lazily boots the Three.js engine so it never
 * blocks first paint or the Earth intro. Falls back to a pure CSS nebula when
 * WebGL is unavailable or the user prefers reduced motion.
 */
function UniverseStage() {
  const { pathname } = useLocation()
  const { showIntro } = useIntro()
  const route = useMemo(() => getUniverseRoute(pathname), [pathname])

  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const routeRef = useRef(route)
  const introRef = useRef(showIntro)
  const [live, setLive] = useState(false)
  const [reduced, setReduced] = useState(prefersReducedMotion)
  const isLive = live && !reduced

  /* Keep route ref in sync for async engine boot (outside render). */
  useEffect(() => {
    routeRef.current = route
  }, [route])

  /* Keep html[data-universe-scene] in sync immediately so CSS overrides apply
     even before the WebGL engine has loaded. */
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-universe-scene', route.scene)
    root.setAttribute('data-universe-engine', isLive ? 'live' : 'fallback')
  }, [route.scene, isLive])

  useEffect(() => {
    return () => {
      const root = document.documentElement
      root.removeAttribute('data-universe-scene')
      root.removeAttribute('data-universe-engine')
    }
  }, [])

  /* React to the user toggling reduced-motion at the OS level */
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    if (mq.addEventListener) mq.addEventListener('change', onChange)
    else mq.addListener?.(onChange)
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange)
      else mq.removeListener?.(onChange)
    }
  }, [])

  /* Lazy boot the engine after first paint / idle */
  useEffect(() => {
    if (reduced) return undefined
    if (!supportsWebGL()) return undefined

    let cancelled = false
    let idleId = 0
    let timeoutId = 0
    let created = null

    const boot = async () => {
      try {
        const mod = await import('./engine.js')
        if (cancelled || !canvasRef.current) return
        created = mod.createUniverseEngine(canvasRef.current, {
          onFirstFrame() {
            if (!cancelled) setLive(true)
          },
        })
        engineRef.current = created
        created.setIntro(introRef.current)
        created.setScene(routeRef.current)
      } catch (err) {
        // Keep CSS fallback silently on any WebGL / chunk error
        if (import.meta.env.DEV) {
          console.warn('[FLT Universe] WebGL engine unavailable, using CSS fallback.', err)
        }
      }
    }

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(boot, { timeout: 1400 })
    } else {
      timeoutId = window.setTimeout(boot, 220)
    }

    return () => {
      cancelled = true
      if (idleId && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId)
      if (timeoutId) window.clearTimeout(timeoutId)
      if (created) {
        try {
          created.dispose()
        } catch {
          /* ignore */
        }
      }
      if (engineRef.current === created) engineRef.current = null
    }
    // Intentionally boot once per reduced-toggle, not per route
  }, [reduced])

  /* Route changes → engine scene swap */
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setScene(route)
      engineRef.current.resetBeats?.()
    }
  }, [route])

  /* Intro gating → Home scene awakening */
  useEffect(() => {
    introRef.current = showIntro
    if (engineRef.current) engineRef.current.setIntro(showIntro)
  }, [showIntro])

  /* When a lazy engine appears after intro state changed, sync it */
  useEffect(() => {
    if (isLive && engineRef.current) {
      engineRef.current.setIntro(showIntro)
      engineRef.current.setScene(routeRef.current)
    }
  }, [isLive, showIntro])

  return (
    <div
      ref={stageRef}
      className={`flt-universe-stage${isLive ? ' is-live' : ''}`}
      data-scene={route.scene}
      aria-hidden="true"
    >
      <div className="flt-universe-fallback" />
      <canvas ref={canvasRef} className="flt-universe-canvas" />
    </div>
  )
}

export default UniverseStage
