import { useCallback, useEffect, useRef, useState } from 'react'
import { SkipForward } from 'lucide-react'
import AboutWallScene3D from './AboutWallScene3D'
import ConstructionWorkerFallback from './ConstructionWorkerFallback'
import './aboutIntro.css'

function AboutWallIntro({
  active,
  isEmerging = false,
  isDissolving = false,
  breachOriginRef,
  onWallBroken,
  onSkip,
}) {
  const [stage, setStage] = useState('wall')
  const [impactPos, setImpactPos] = useState({ xPct: 51, yPct: 48 })
  const [webglFailed, setWebglFailed] = useState(false)

  const startTimeRef = useRef(0)
  const isPausedRef = useRef(true)
  const brokenCalledRef = useRef(false)

  useEffect(() => {
    if (!active) return undefined

    startTimeRef.current = performance.now()
    isPausedRef.current = false

    const timers = [
      window.setTimeout(() => setStage('enter'), 480),
      window.setTimeout(() => setStage('punch1'), 1700),
      window.setTimeout(() => setStage('pause'), 2260),
      window.setTimeout(() => setStage('punch2'), 2650),
      window.setTimeout(() => {
        setStage('emerging')
        if (!brokenCalledRef.current) {
          brokenCalledRef.current = true
          onWallBroken?.()
        }
      }, 3450),
    ]

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [active, onWallBroken])

  const handleImpactPoint = useCallback((point) => {
    if (!point) return
    setImpactPos(point)
  }, [])

  const handleFallback = useCallback(() => {
    setWebglFailed(true)
  }, [])

  const handleSkipClick = () => {
    isPausedRef.current = true
    onSkip?.()
  }

  return (
    <div
      className={`flt-wall-stage${isEmerging ? ' is-emerging' : ''}${isDissolving ? ' is-fading-out' : ''}`}
      style={{
        '--impact-x': `${impactPos.xPct}%`,
        '--impact-y': `${impactPos.yPct}%`,
      }}
      aria-label="About Faithandlifetech Wall Breaking Animation"
    >
      {!isDissolving && (
        <button
          type="button"
          className="flt-wall-skip-btn"
          onClick={handleSkipClick}
          aria-label="Skip introductory wall animation"
        >
          <span>Skip Intro</span>
          <SkipForward size={14} aria-hidden="true" />
        </button>
      )}

      <div className="flt-wall-viewport-frame">
        {/* Exact 3D-projected breach origin anchor where letters emerge */}
        <div
          ref={breachOriginRef}
          className="flt-wall-breach-origin"
          aria-hidden="true"
        />

        {!webglFailed ? (
          <AboutWallScene3D
            startTimeRef={startTimeRef}
            isPausedRef={isPausedRef}
            onImpactPoint={handleImpactPoint}
            onFallback={handleFallback}
          />
        ) : (
          <div className="flt-wall-fallback-bg" aria-hidden="true">
            <ConstructionWorkerFallback stage={stage} />
          </div>
        )}

        {/* Subtle frosted cream readability veil over the Hero text area ONLY while letters land */}
        <div className={`flt-wall-text-readability-veil${isEmerging ? ' is-active' : ''}`} aria-hidden="true" />
      </div>
    </div>
  )
}

export default AboutWallIntro
