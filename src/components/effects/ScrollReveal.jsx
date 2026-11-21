import { useEffect, useRef, useState } from 'react'

/**
 * ScrollReveal
 * Triggers smooth cinematic entrance animations on scroll using IntersectionObserver.
 * Completely respects normal browser scrolling (NO scroll hijacking).
 * Fully respects prefers-reduced-motion.
 */
function ScrollReveal({
  children,
  animation = 'fade-up', // 'fade-up' | 'fade-in' | 'scale-up' | 'slide-right'
  delay = 0,
  duration = 600,
  threshold = 0.12,
  className = '',
  as = 'div',
  ...restProps
}) {
  const domRef = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true
    }
    return false
  })

  useEffect(() => {
    if (isVisible) return undefined

    const element = domRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, isVisible])

  const Component = as

  return (
    <Component
      ref={domRef}
      className={`flt-scroll-reveal flt-reveal--${animation} ${isVisible ? 'is-revealed' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      {...restProps}
    >
      {children}
    </Component>
  )
}

export default ScrollReveal
