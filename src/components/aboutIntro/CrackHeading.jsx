import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'

function getToneClass(tone) {
  if (tone === 'orange') return 'flt-text-orange flt-cw-tone--orange'
  if (tone === 'yellow') return 'flt-text-yellow flt-cw-tone--yellow'
  if (tone === 'gradient') return 'flt-cw-tone--gradient'
  return ''
}

/**
 * Reserves exact final heading layout in the DOM so zero layout shift occurs.
 * When triggered, measures the crack/aperture origin and each character's exact
 * destination rect, then animates each letter cleanly along a non-overlapping
 * trajectory into its resting position before calling onAssembled.
 */
function CrackHeading({
  as = 'h2',
  className = '',
  style,
  segments,
  trigger = false,
  forceReveal = false,
  reducedMotion = false,
  originRef,
  isHero = false,
  onAssembled,
}) {
  const headingRef = useRef(null)
  const portalRef = useRef(null)
  const timelineRef = useRef(null)
  const hasStartedRef = useRef(false)
  const assembledRef = useRef(false)
  const onAssembledRef = useRef(onAssembled)

  useEffect(() => {
    onAssembledRef.current = onAssembled
  }, [onAssembled])

  const [assembledState, setAssembledState] = useState(false)
  const isAssembled = reducedMotion || forceReveal || assembledState
  const isPortalActive = Boolean(trigger && !originRef && !isAssembled)

  const words = useMemo(() => {
    const result = []
    let charCounter = 0

    segments.forEach((seg, segIdx) => {
      const parts = seg.text.split(' ')
      parts.forEach((wordText, wordIdx) => {
        if (!wordText) return
        const chars = Array.from(wordText).map((ch) => {
          const idx = charCounter
          charCounter += 1
          return { ch, idx }
        })
        const needsTrailingSpace =
          wordIdx < parts.length - 1 || segIdx < segments.length - 1
        result.push({
          key: `${segIdx}-${wordIdx}-${wordText}`,
          tone: seg.tone || 'base',
          chars,
          needsTrailingSpace,
        })
      })
    })

    return result
  }, [segments])

  useEffect(() => {
    if (!reducedMotion && !forceReveal) return undefined

    if (timelineRef.current) {
      timelineRef.current.kill()
      timelineRef.current = null
    }

    const headingEl = headingRef.current
    if (headingEl) {
      const charEls = headingEl.querySelectorAll('.flt-cw-char')
      gsap.set(charEls, { clearProps: 'transform,opacity,filter' })
    }

    hasStartedRef.current = true
    if (!assembledRef.current) {
      assembledRef.current = true
      const rafId = window.requestAnimationFrame(() => {
        setAssembledState(true)
        onAssembledRef.current?.()
      })
      return () => window.cancelAnimationFrame(rafId)
    }
    return undefined
  }, [reducedMotion, forceReveal])

  useEffect(() => {
    if (!trigger || reducedMotion || forceReveal || hasStartedRef.current) return undefined

    const headingEl = headingRef.current
    if (!headingEl) return undefined

    const charEls = Array.from(headingEl.querySelectorAll('.flt-cw-char'))
    if (charEls.length === 0) {
      assembledRef.current = true
      const rafId = window.requestAnimationFrame(() => {
        setAssembledState(true)
        onAssembledRef.current?.()
      })
      return () => window.cancelAnimationFrame(rafId)
    }

    hasStartedRef.current = true

    const rafId = window.requestAnimationFrame(() => {
      const originEl = originRef?.current || portalRef.current || headingEl
      const originRect = originEl.getBoundingClientRect()
      const originX = originRect.left + originRect.width / 2
      const originY = originRect.top + originRect.height / 2

      const vw = window.innerWidth
      const isMobile = vw < 640
      const isTablet = vw >= 640 && vw < 1024

      const charStagger = isHero ? (isMobile ? 0.016 : 0.022) : isMobile ? 0.012 : 0.015
      const flightDuration = isHero ? (isMobile ? 0.36 : 0.44) : isMobile ? 0.28 : 0.34
      const arcLift = isMobile ? 10 : isTablet ? 16 : isHero ? 24 : 14
      const maxDx = vw * 0.65
      const maxDy = isMobile ? 220 : 340

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(charEls, { clearProps: 'transform,opacity,filter' })
          if (!assembledRef.current) {
            assembledRef.current = true
            setAssembledState(true)
            onAssembledRef.current?.()
          }
        },
      })
      timelineRef.current = tl

      charEls.forEach((el, i) => {
        const rect = el.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        const rawDx = originX - centerX
        const rawDy = originY - centerY
        const dx = Math.max(-maxDx, Math.min(maxDx, rawDx))
        const dy = Math.max(-maxDy, Math.min(maxDy, rawDy))

        const midX = dx * 0.46
        const midY = dy * 0.46 - arcLift
        const startRot = (i % 2 === 0 ? -1 : 1) * (isMobile ? 5 : 7)

        tl.fromTo(
          el,
          {
            x: dx,
            y: dy,
            scale: 0.36,
            rotation: startRot,
            opacity: 0,
            filter: 'drop-shadow(0 0 8px rgba(255, 160, 40, 0.6))',
          },
          {
            keyframes: [
              {
                x: midX,
                y: midY,
                scale: 1.02,
                rotation: startRot * 0.25,
                opacity: 1,
                filter: 'drop-shadow(0 0 6px rgba(255, 140, 0, 0.4))',
                duration: flightDuration * 0.54,
                ease: 'power2.out',
              },
              {
                x: 0,
                y: 0,
                scale: 1,
                rotation: 0,
                opacity: 1,
                filter: 'drop-shadow(0 0 0px rgba(255, 193, 7, 0))',
                duration: flightDuration * 0.46,
                ease: 'power3.out',
              },
            ],
          },
          i * charStagger,
        )
      })
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      if (timelineRef.current) {
        timelineRef.current.kill()
        timelineRef.current = null
      }
    }
  }, [trigger, reducedMotion, forceReveal, originRef, isHero])

  const HeadingTag = as

  return (
    <div className={`flt-cw-wrapper${isHero ? ' flt-cw-wrapper--hero' : ''}`}>
      {/* Clean subtle architectural light-aperture origin (no cartoon zigzags) */}
      {!originRef && (
        <div
          ref={portalRef}
          className={`flt-section-aperture-origin${isPortalActive ? ' is-active' : ''}`}
          aria-hidden="true"
        />
      )}

      <HeadingTag
        ref={headingRef}
        className={`${className} flt-cw-heading${isAssembled ? ' is-assembled' : ''}`}
        style={style}
      >
        {words.map((word) => (
          <Fragment key={word.key}>
            <span className="flt-cw-word">
              {word.chars.map(({ ch, idx }) => (
                <span
                  key={`${word.key}-${idx}`}
                  className={`flt-cw-char ${getToneClass(word.tone)}`}
                >
                  {ch}
                </span>
              ))}
            </span>
            {word.needsTrailingSpace ? ' ' : null}
          </Fragment>
        ))}
      </HeadingTag>
    </div>
  )
}

export default CrackHeading
