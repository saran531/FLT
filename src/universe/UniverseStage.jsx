import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useIntro } from '../context/IntroContext'
import { getUniverseRoute } from './universeBus'
import { getWebGLSupport } from '../utils/webglSupport'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function supportsHardwareWebGL() {
  const support = getWebGLSupport()
  return support.supported && !support.software
}

/**
 * The full-viewport Three.js universe is a progressive enhancement.
 * Small / touch / data-saver / low-memory devices and reduced-motion users
 * keep the lightweight CSS nebula fallback instead of paying the WebGL cost.
 */
function canBootEngine() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  if (window.matchMedia('(max-width: 767px)').matches) return false
  if (window.matchMedia('(pointer: coarse)').matches) return false
  if (navigator.connection?.saveData) return false
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false
  return supportsHardwareWebGL()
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
  const [engaged, setEngaged] = useState(false)
  const isLive = live && !reduced

  /* Boot the decorative WebGL stage only after the visitor interacts with the
     page, and never while the Earth intro overlay is still covering it. */
  useEffect(() => {
    if (engaged) return undefined
    const markEngaged = () => setEngaged(true)
    const events = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart']
    events.forEach((event) =>
      window.addEventListener(event, markEngaged, { passive: true, once: true }),
    )
    return () => {
      events.forEach((event) => window.removeEventListener(event, markEngaged))
    }
  }, [engaged])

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

  /* Lazy boot the engine after first meaningful interaction / idle.
     The CSS fallback keeps the page looking complete until then. */
  useEffect(() => {
    if (reduced || !engaged || showIntro) return undefined
    if (!canBootEngine()) return undefined

    let cancelled = false
    let idleId = 0
    let timeoutId = 0
    let created = null

    const boot = async () => {
      if (document.hidden) return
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
      timeoutId = window.setTimeout(boot, 180)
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
    // Boot once the visitor is engaged and the intro is out of the way
  }, [reduced, engaged, showIntro])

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
