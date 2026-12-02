import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import CrackHeading from './CrackHeading'

const SectionRevealContext = createContext({
  trigger: false,
  forceReveal: false,
  supportRevealed: false,
  reducedMotion: false,
  onHeadingAssembled: () => {},
})

/**
 * Coordinates strict sequential section reveals for the About page.
 * Ensures:
 * 1. Main heading assembles character-by-character first.
 * 2. Supporting paragraphs/cards reveal only after the heading finishes.
 * 3. The next section begins only after this section completes its entrance.
 */
function SequentialSection({
  order,
  unlockedOrder,
  belowVisible,
  forceAll = false,
  reducedMotion = false,
  hasHeading = true,
  onVisible,
  onComplete,
  children,
}) {
  const hostRef = useRef(null)
  const completedRef = useRef(false)
  const supportTimerRef = useRef(null)
  const onVisibleRef = useRef(onVisible)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onVisibleRef.current = onVisible
    onCompleteRef.current = onComplete
  }, [onVisible, onComplete])

  const [isInView, setIsInView] = useState(false)
  const [assembledState, setAssembledState] = useState(false)

  const forceReveal = forceAll || reducedMotion || unlockedOrder > order
  const trigger = Boolean(belowVisible && isInView && unlockedOrder >= order && !forceReveal)
  const supportRevealed = forceReveal || assembledState

  useEffect(() => {
    if (!belowVisible || forceAll || reducedMotion) return undefined
    const el = hostRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          onVisibleRef.current?.(order)
          observer.disconnect()
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [belowVisible, forceAll, reducedMotion, order])

  useEffect(() => {
    return () => {
      if (supportTimerRef.current) {
        window.clearTimeout(supportTimerRef.current)
      }
    }
  }, [])

  // For sections without a single CrackHeading (e.g. Vision & Mission dual cards)
  useEffect(() => {
    if (hasHeading || !trigger || completedRef.current) return undefined

    const revealTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true
        setAssembledState(true)
        supportTimerRef.current = window.setTimeout(() => {
          onCompleteRef.current?.(order)
        }, 520)
      }
    }, 120)

    return () => window.clearTimeout(revealTimer)
  }, [hasHeading, trigger, order])

  const handleHeadingAssembled = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    setAssembledState(true)
    // Wait until supporting content finishes fading up before unlocking next section
    supportTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current?.(order)
    }, 520)
  }, [order])

  const contextValue = useMemo(
    () => ({
      trigger,
      forceReveal,
      supportRevealed,
      reducedMotion,
      onHeadingAssembled: handleHeadingAssembled,
    }),
    [trigger, forceReveal, supportRevealed, reducedMotion, handleHeadingAssembled],
  )

  return (
    <SectionRevealContext.Provider value={contextValue}>
      <div ref={hostRef} className="flt-seq-section-host">
        {children}
      </div>
    </SectionRevealContext.Provider>
  )
}

export function SectionCrackHeading(props) {
  const { trigger, forceReveal, reducedMotion, onHeadingAssembled } = useContext(SectionRevealContext)
  return (
    <CrackHeading
      {...props}
      trigger={trigger}
      forceReveal={forceReveal}
      reducedMotion={reducedMotion}
      onAssembled={onHeadingAssembled}
    />
  )
}

export function SectionSupport({ as = 'div', className = '', delay = 0, style, children }) {
  const { supportRevealed } = useContext(SectionRevealContext)
  const delayClass = delay === 1 ? ' flt-sec-support--delay-1' : delay === 2 ? ' flt-sec-support--delay-2' : ''
  const Component = as
  return (
    <Component
      className={`${className} flt-sec-support${delayClass}${supportRevealed ? ' is-revealed' : ''}`.trim()}
      style={style}
    >
      {children}
    </Component>
  )
}

export default SequentialSection
