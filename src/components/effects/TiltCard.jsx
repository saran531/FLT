import { useRef, useCallback, useEffect } from 'react'

/**
 * TiltCard
 * Zero-rerender GPU-accelerated 3D tilt + specular sheen.
 * - Uses rAF-throttled direct style mutations + cached rect on enter (zero React state churn).
 * - Automatically disabled on coarse/touch pointers and prefers-reduced-motion.
 */
function TiltCard({
  children,
  className = '',
  maxTilt = 6.5,
  scale = 1.018,
  glare = true,
  ...restProps
}) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)
  const rectRef = useRef(null)
  const rafRef = useRef(0)
  const pendingCoordsRef = useRef(null)

  const interactiveEnabled =
    typeof window !== 'undefined' &&
    !('ontouchstart' in window || navigator.maxTouchPoints > 0) &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const applyFrame = useCallback(() => {
    rafRef.current = 0
    const card = cardRef.current
    const rect = rectRef.current
    const coords = pendingCoordsRef.current
    if (!card || !rect || !coords || rect.width === 0 || rect.height === 0) return

    const x = coords.x - rect.left
    const y = coords.y - rect.top
    const xNorm = (x / rect.width) * 2 - 1
    const yNorm = (y / rect.height) * 2 - 1

    const tiltX = -yNorm * maxTilt
    const tiltY = xNorm * maxTilt

    card.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    card.style.transition = 'transform 0.12s cubic-bezier(0.22, 1, 0.36, 1)'

    if (glare && glareRef.current) {
      const glareX = (x / rect.width) * 100
      const glareY = (y / rect.height) * 100
      glareRef.current.style.opacity = '0.16'
      glareRef.current.style.background = `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255, 193, 7, 0.45) 0%, rgba(255, 107, 0, 0.18) 35%, transparent 70%)`
      glareRef.current.style.transition = 'opacity 0.2s ease'
    }
  }, [maxTilt, scale, glare])

  const handleMouseEnter = useCallback(() => {
    if (!interactiveEnabled || !cardRef.current) return
    rectRef.current = cardRef.current.getBoundingClientRect()
  }, [interactiveEnabled])

  const handleMouseMove = useCallback(
    (e) => {
      if (!interactiveEnabled || !cardRef.current) return
      if (!rectRef.current) {
        rectRef.current = cardRef.current.getBoundingClientRect()
      }
      pendingCoordsRef.current = { x: e.clientX, y: e.clientY }
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(applyFrame)
      }
    },
    [interactiveEnabled, applyFrame],
  )

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    rectRef.current = null
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
      cardRef.current.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
      glareRef.current.style.transition = 'opacity 0.35s ease'
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className={`flt-tilt-card ${className}`}
      onMouseEnter={interactiveEnabled ? handleMouseEnter : undefined}
      onMouseMove={interactiveEnabled ? handleMouseMove : undefined}
      onMouseLeave={interactiveEnabled ? handleMouseLeave : undefined}
      {...restProps}
    >
      {children}
      {glare && interactiveEnabled && (
        <div ref={glareRef} className="flt-tilt-glare" style={{ opacity: 0 }} aria-hidden="true" />
      )}
    </div>
  )
}

export default TiltCard
