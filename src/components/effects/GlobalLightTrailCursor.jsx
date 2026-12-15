import { useEffect, useRef, useState } from 'react'

function isPointerCursorSupported() {
  if (typeof window === 'undefined') return false
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const touchOnly = coarsePointer && navigator.maxTouchPoints > 0 && window.innerWidth < 1024
  return !reducedMotion && !touchOnly && window.innerWidth >= 768
}

/**
 * Global refined dark-orange & deep golden-orange cursor trail mounted once at the App shell.
 * - Persists across all routes without remounting or resetting listeners on navigation.
 * - Strictly decorative (`pointer-events: none`, below header/modals, zero text obstruction).
 * - Sleeps completely when idle (`0` rAF loops) and disables on touch/mobile & reduced motion.
 */
function GlobalLightTrailCursor({ paused = false }) {
  const canvasRef = useRef(null)
  const [enabled, setEnabled] = useState(isPointerCursorSupported)

  useEffect(() => {
    let resizeTimer = 0
    const syncEnabled = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        setEnabled(isPointerCursorSupported())
      }, 150)
    }

    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqPointer = window.matchMedia('(pointer: coarse)')
    window.addEventListener('resize', syncEnabled, { passive: true })
    mqMotion.addEventListener?.('change', syncEnabled)
    mqPointer.addEventListener?.('change', syncEnabled)

    return () => {
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', syncEnabled)
      mqMotion.removeEventListener?.('change', syncEnabled)
      mqPointer.removeEventListener?.('change', syncEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled || paused) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }

    resize()

    const MAX_TRAIL = 12
    const MAX_PARTICLES = 16
    const trail = []
    const particles = []

    let targetX = -200
    let targetY = -200
    let smoothX = -200
    let smoothY = -200
    let hasMoved = false
    let rafId = 0
    let running = false
    let lastMoveTime = 0

    const spawnParticle = (x, y, vx, vy) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift()
      }
      const angle = Math.random() * Math.PI * 2
      const spread = 0.28 + Math.random() * 0.75
      particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(angle) * spread - vx * 0.028,
        vy: Math.sin(angle) * spread - 0.16 - vy * 0.028,
        radius: 1.2 + Math.random() * 1.4,
        life: 1,
        decay: 0.044 + Math.random() * 0.024,
        goldenAmber: Math.random() > 0.48,
      })
    }

    const render = () => {
      if (document.hidden) {
        running = false
        return
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const now = performance.now()
      const isIdle = now - lastMoveTime > 640

      if (hasMoved && !isIdle) {
        smoothX += (targetX - smoothX) * 0.36
        smoothY += (targetY - smoothY) * 0.36
        trail.push({ x: smoothX, y: smoothY, alpha: 0.78 })
        if (trail.length > MAX_TRAIL) {
          trail.shift()
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].alpha *= isIdle ? 0.8 : 0.88
        if (trail[i].alpha < 0.025) {
          trail.splice(i, 1)
        }
      }

      if (trail.length > 1) {
        const head = trail[trail.length - 1]
        const halo = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 28)
        halo.addColorStop(0, 'rgba(214, 118, 8, 0.11)')
        halo.addColorStop(0.55, 'rgba(184, 68, 0, 0.055)')
        halo.addColorStop(1, 'rgba(160, 56, 0, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(head.x, head.y, 28, 0, Math.PI * 2)
        ctx.fill()

        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1]
          const p1 = trail[i]
          const ratio = i / trail.length
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle =
            ratio > 0.58
              ? `rgba(218, 128, 8, ${ratio * p1.alpha * 0.28})`
              : `rgba(194, 72, 0, ${ratio * p1.alpha * 0.24})`
          ctx.lineWidth = 0.9 + ratio * 2.4
          ctx.stroke()
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]
        pt.x += pt.vx
        pt.y += pt.vy
        pt.vx *= 0.94
        pt.vy *= 0.94
        pt.life -= pt.decay

        if (pt.life <= 0.02) {
          particles.splice(i, 1)
          continue
        }

        const r = Math.max(0.45, pt.radius * pt.life)
        const outerR = r * 1.9
        const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, outerR)
        if (pt.goldenAmber) {
          glow.addColorStop(0, `rgba(224, 140, 14, ${pt.life * 0.34})`)
          glow.addColorStop(0.55, `rgba(198, 102, 4, ${pt.life * 0.16})`)
          glow.addColorStop(1, 'rgba(180, 82, 0, 0)')
        } else {
          glow.addColorStop(0, `rgba(204, 78, 0, ${pt.life * 0.32})`)
          glow.addColorStop(0.55, `rgba(168, 56, 0, ${pt.life * 0.14})`)
          glow.addColorStop(1, 'rgba(150, 48, 0, 0)')
        }

        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, outerR, 0, Math.PI * 2)
        ctx.fill()
      }

      if (trail.length > 0 || particles.length > 0) {
        rafId = window.requestAnimationFrame(render)
      } else {
        running = false
        ctx.clearRect(0, 0, width, height)
      }
    }

    const startLoop = () => {
      if (!running) {
        running = true
        rafId = window.requestAnimationFrame(render)
      }
    }

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const prevX = targetX
      const prevY = targetY
      targetX = e.clientX
      targetY = e.clientY
      lastMoveTime = performance.now()

      if (!hasMoved) {
        hasMoved = true
        smoothX = targetX
        smoothY = targetY
      } else {
        const vx = targetX - prevX
        const vy = targetY - prevY
        if (Math.hypot(vx, vy) > 6) {
          spawnParticle(targetX, targetY, vx, vy)
        }
      }

      startLoop()
    }

    const onMouseLeave = () => {
      lastMoveTime = 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [enabled, paused])

  if (!enabled || paused) return null
  return <canvas ref={canvasRef} className="flt-global-cursor-trail" aria-hidden="true" />
}

export default GlobalLightTrailCursor
