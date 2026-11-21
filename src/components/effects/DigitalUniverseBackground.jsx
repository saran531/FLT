import { useEffect, useRef } from 'react'

/**
 * DigitalUniverseBackground
 * High-performance ambient particle & network constellation canvas.
 * - Glowing orange & golden nodes and connection circuits.
 * - Reactive to subtle mouse movement on desktop.
 * - Automatically pauses rendering when offscreen (zero CPU/GPU waste).
 * - Respects prefers-reduced-motion.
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

    let animationFrameId = 0
    let isVisible = true
    let width = 0
    let height = 0

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Mouse coordinates relative to canvas
    const mouse = { x: -9999, y: -9999, active: false }

    const isCompact = window.innerWidth < 768
    const count = isCompact ? Math.floor(nodeCount * 0.5) : nodeCount

    const nodes = []
    const palette = ['#FF6B00', '#FF8C00', '#FFC107', '#FFA000', '#FFD54F']

    const initNodes = () => {
      nodes.length = 0
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (prefersReducedMotion ? 0.05 : 0.45),
          vy: (Math.random() - 0.5) * (prefersReducedMotion ? 0.05 : 0.45),
          radius: Math.random() * 2.2 + 1.2,
          color: palette[Math.floor(Math.random() * palette.length)],
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03,
        })
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
      if (nodes.length === 0) {
        initNodes()
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e) => {
      if (!interactive) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
      mouse.x = -9999
      mouse.y = -9999
    }

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      document.addEventListener('mouseleave', handleMouseLeave)
    }

    // Observer to pause when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting
        })
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    let lastTime = performance.now()

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (isVisible && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height)

        // Draw connections
        const maxDist = isCompact ? 95 : 130
        const maxDistSq = maxDist * maxDist

        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i]

          // Update position
          a.x += a.vx * (dt * 60)
          a.y += a.vy * (dt * 60)
          a.pulse += a.pulseSpeed

          // Bounce off bounds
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

          // Connect to other nodes
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j]
            const dx = a.x - b.x
            const dy = a.y - b.y
            const distSq = dx * dx + dy * dy

            if (distSq < maxDistSq) {
              const alpha = (1 - distSq / maxDistSq) * (variant === 'dark' ? 0.32 : 0.22)
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.strokeStyle = `rgba(255, 140, 0, ${alpha})`
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }

          // Connect to mouse cursor
          if (mouse.active) {
            const mdx = a.x - mouse.x
            const mdy = a.y - mouse.y
            const mDistSq = mdx * mdx + mdy * mdy
            const mouseRadius = 140
            if (mDistSq < mouseRadius * mouseRadius) {
              const mAlpha = (1 - mDistSq / (mouseRadius * mouseRadius)) * 0.45
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(mouse.x, mouse.y)
              ctx.strokeStyle = `rgba(255, 193, 7, ${mAlpha})`
              ctx.lineWidth = 1.4
              ctx.stroke()
            }
          }
        }

        // Draw nodes
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          const currentRadius = n.radius + Math.sin(n.pulse) * 0.5

          // Soft outer glow
          ctx.beginPath()
          ctx.arc(n.x, n.y, currentRadius * 2.4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 107, 0, ${variant === 'dark' ? 0.18 : 0.12})`
          ctx.fill()

          // Core node
          ctx.beginPath()
          ctx.arc(n.x, n.y, currentRadius, 0, Math.PI * 2)
          ctx.fillStyle = n.color
          ctx.fill()
        }
      }

      animationFrameId = window.requestAnimationFrame(render)
    }

    animationFrameId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      if (interactive) {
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
