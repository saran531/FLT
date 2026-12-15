import { useEffect, useRef } from 'react'

/**
 * DigitalUniverseBackground
 * Optimized ambient particle & network constellation canvas.
 * - Truly pauses/cancels rAF loop when scrolled offscreen or tab hidden (0% idle CPU).
 * - Batches connection line segments into 2 stroke calls instead of O(n^2) draw calls.
 * - Caches canvas bounding rect across mouse moves (zero synchronous layout reflows).
 * - Respects prefers-reduced-motion (renders one crisp static constellation frame).
 */
function DigitalUniverseBackground({
  variant = 'hero', // 'hero' | 'dark' | 'subtle'
  className = '',
  nodeCount = 42,
  interactive = true,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const isCompact = window.innerWidth < 768
    const enableMouse = interactive && !coarsePointer && !isCompact && !prefersReducedMotion
    const count = isCompact ? Math.max(12, Math.floor(nodeCount * 0.45)) : Math.min(nodeCount, 36)

    const palette = ['#FF6B00', '#FF8C00', '#FFC107', '#FFA000', '#FFD54F']
    const nodes = []
    const mouse = { x: -9999, y: -9999, active: false }

    let animationFrameId = 0
    let running = false
    let isVisible = false
    let width = 0
    let height = 0
    let dpr = 1
    let cachedRect = null
    let rectDirty = true
    let lastTime = performance.now()

    const initNodes = () => {
      nodes.length = 0
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: Math.random() * 2.0 + 1.2,
          color: palette[i % palette.length],
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.025,
        })
      }
    }

    const drawFrame = (dt) => {
      if (width <= 0 || height <= 0) return

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const maxDist = isCompact ? 92 : 128
      const maxDistSq = maxDist * maxDist
      const midDistSq = maxDistSq * 0.42
      const dimSegments = []
      const brightSegments = []

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]

        if (!prefersReducedMotion) {
          a.x += a.vx * (dt * 60)
          a.y += a.vy * (dt * 60)
          a.pulse += a.pulseSpeed

          if (a.x < 0) {
            a.x = 0
            a.vx *= -1
          } else if (a.x > width) {
            a.x = width
            a.vx *= -1
          }

          if (a.y < 0) {
            a.y = 0
            a.vy *= -1
          } else if (a.y > height) {
            a.y = height
            a.vy *= -1
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < maxDistSq) {
            if (distSq < midDistSq) {
              brightSegments.push(a.x, a.y, b.x, b.y)
            } else {
              dimSegments.push(a.x, a.y, b.x, b.y)
            }
          }
        }
      }

      // Batched stroke call 1: outer subtle links
      if (dimSegments.length) {
        ctx.beginPath()
        for (let i = 0; i < dimSegments.length; i += 4) {
          ctx.moveTo(dimSegments[i], dimSegments[i + 1])
          ctx.lineTo(dimSegments[i + 2], dimSegments[i + 3])
        }
        ctx.strokeStyle = variant === 'dark' ? 'rgba(255, 140, 0, 0.14)' : 'rgba(255, 140, 0, 0.1)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // Batched stroke call 2: closer brighter links
      if (brightSegments.length) {
        ctx.beginPath()
        for (let i = 0; i < brightSegments.length; i += 4) {
          ctx.moveTo(brightSegments[i], brightSegments[i + 1])
          ctx.lineTo(brightSegments[i + 2], brightSegments[i + 3])
        }
        ctx.strokeStyle = variant === 'dark' ? 'rgba(255, 172, 40, 0.28)' : 'rgba(255, 152, 0, 0.2)'
        ctx.lineWidth = 1.15
        ctx.stroke()
      }

      // Mouse tether lines (refresh rect lazily only while mouse is active & canvas visible)
      if (enableMouse && mouse.active) {
        if (rectDirty || !cachedRect) {
          cachedRect = canvas.getBoundingClientRect()
          rectDirty = false
        }
        const mx = mouse.x - cachedRect.left
        const my = mouse.y - cachedRect.top
        const mouseRadiusSq = 135 * 135

        if (mx >= -60 && mx <= width + 60 && my >= -60 && my <= height + 60) {
          ctx.beginPath()
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i]
            const dx = n.x - mx
            const dy = n.y - my
            if (dx * dx + dy * dy < mouseRadiusSq) {
              ctx.moveTo(n.x, n.y)
              ctx.lineTo(mx, my)
            }
          }
          ctx.strokeStyle = 'rgba(255, 193, 7, 0.34)'
          ctx.lineWidth = 1.25
          ctx.stroke()
        }
      }

      // Draw glowing halos & core dots
      const haloAlpha = variant === 'dark' ? 0.16 : 0.11
      ctx.fillStyle = `rgba(255, 107, 0, ${haloAlpha})`
      ctx.beginPath()
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const r = n.radius + (prefersReducedMotion ? 0 : Math.sin(n.pulse) * 0.45)
        const haloR = r * 2.3
        ctx.moveTo(n.x + haloR, n.y)
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2)
      }
      ctx.fill()

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const r = n.radius + (prefersReducedMotion ? 0 : Math.sin(n.pulse) * 0.45)
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = n.color
        ctx.fill()
      }
    }

    const renderLoop = (now) => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        running = false
        return
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      drawFrame(dt)
      animationFrameId = window.requestAnimationFrame(renderLoop)
    }

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0)
        return
      }
      if (!running && isVisible && !document.hidden) {
        running = true
        lastTime = performance.now()
        animationFrameId = window.requestAnimationFrame(renderLoop)
      }
    }

    const stopLoop = () => {
      running = false
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId)
        animationFrameId = 0
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      rectDirty = true
      if (nodes.length === 0 && width > 0 && height > 0) {
        initNodes()
      }
      if (prefersReducedMotion) {
        drawFrame(0)
      }
    }

    resize()

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    const markRectDirty = () => {
      rectDirty = true
    }

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop()
      else startLoop()
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('scroll', markRectDirty, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)

    if (enableMouse) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      document.addEventListener('mouseleave', handleMouseLeave)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting)
        if (isVisible) startLoop()
        else stopLoop()
      },
      { threshold: 0.02 },
    )
    observer.observe(canvas)

    return () => {
      stopLoop()
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', markRectDirty)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (enableMouse) {
        window.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseleave', handleMouseLeave)
      }
      observer.disconnect()
    }
  }, [variant, nodeCount, interactive])

  return (
    <div className={`flt-digital-universe-wrap ${variant} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="flt-digital-universe-canvas" />
      <div className="flt-digital-universe-glow" />
    </div>
  )
}

export default DigitalUniverseBackground
