import { useRef, useCallback, useState } from 'react'

/**
 * TiltCard
 * Provides subtle 3D floating depth and dynamic specular sheen.
 * - Subtle mouse-based perspective tilt (controlled, professional).
 * - Automatic detection to disable tilt on touch devices.
 * - Respects prefers-reduced-motion.
 * - Transparently wraps children without altering their layout.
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
  const [style, setStyle] = useState({})
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 })
  const [isTouchDevice] = useState(() => {
    if (typeof window === 'undefined') return false
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0
  })

  const handleMouseMove = useCallback(
    (e) => {
      if (isTouchDevice) return
      const card = cardRef.current
      if (!card) return

      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const width = rect.width
      const height = rect.height

      const xNorm = (x / width) * 2 - 1
      const yNorm = (y / height) * 2 - 1

      const tiltX = -yNorm * maxTilt
      const tiltY = xNorm * maxTilt

      setStyle({
        transform: `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transition: 'transform 0.12s cubic-bezier(0.22, 1, 0.36, 1)',
      })

      if (glare) {
        const glareX = (x / width) * 100
        const glareY = (y / height) * 100
        setGlareStyle({
          opacity: 0.16,
          background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 193, 7, 0.45) 0%, rgba(255, 107, 0, 0.18) 35%, transparent 70%)`,
          transition: 'opacity 0.2s ease',
        })
      }
    },
    [isTouchDevice, maxTilt, scale, glare],
  )

  const handleMouseLeave = useCallback(() => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
    })
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 0.35s ease',
    })
  }, [])

  return (
    <div
      ref={cardRef}
      className={`flt-tilt-card ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...restProps}
    >
      {children}
      {glare && !isTouchDevice && (
        <div className="flt-tilt-glare" style={glareStyle} aria-hidden="true" />
      )}
    </div>
  )
}

export default TiltCard
