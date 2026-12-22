import { useState, useRef, useCallback } from 'react'
import { SkipForward } from 'lucide-react'
import logoImg from '../../assets/logo/download.webp'
import IntroLoader from './IntroLoader'
import EarthScene from './EarthScene'
import SearchBarIntro from './SearchBarIntro'
import CameraController from './CameraController'
import LocationLabels from './LocationLabels'
import LiveTelemetryPanel from './LiveTelemetryPanel'
import StageProgressNav from './StageProgressNav'
import './intro.css'

function EarthIntro({ onComplete, onSkip }) {
  const [isReady, setIsReady] = useState(false)
  const [webglFailed, setWebglFailed] = useState(false)
  const [isZooming, setIsZooming] = useState(false)
  const [stage, setStage] = useState('space')
  const [isExiting, setIsExiting] = useState(false)

  const cameraStateRef = useRef({
    lat: 16.0,
    lon: 36.0,
    alt: 1850,
    tilt: 0,
    cloudOpacity: 0.36,
    indiaBorderOpacity: 0,
    tnBorderOpacity: 0,
    maduraiBorderOpacity: 0,
    markerOpacity: 0,
  })
  const isZoomingRef = useRef(false)
  const veilRef = useRef(null)
  const pinRef = useRef(null)
  const completedRef = useRef(false)

  const handleSceneReady = useCallback(() => {
    setIsReady(true)
  }, [])

  const handleWebGLError = useCallback(() => {
    setWebglFailed(true)
    setIsReady(true)
  }, [])

  const finishIntro = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    setIsExiting(true)
    window.setTimeout(() => {
      onComplete?.()
    }, 520)
  }, [onComplete])

  const handleSearchSubmit = useCallback(() => {
    if (isZoomingRef.current) return
    isZoomingRef.current = true
    setIsZooming(true)

    if (webglFailed) {
      setStage('india')
      window.setTimeout(() => setStage('tamil-nadu'), 900)
      window.setTimeout(() => setStage('madurai'), 1800)
      window.setTimeout(() => setStage('faithandlifetech'), 2700)
      window.setTimeout(() => finishIntro(), 3400)
    }
  }, [webglFailed, finishIntro])

  const handleSkipClick = () => {
    if (completedRef.current) return
    completedRef.current = true
    onSkip?.()
  }

  return (
    <div
      className={`earth-intro-overlay${isExiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Faithandlifetech Earth to Madurai intro animation"
    >
      <IntroLoader isReady={isReady} />

      {!webglFailed ? (
        <EarthScene
          cameraStateRef={cameraStateRef}
          isZoomingRef={isZoomingRef}
          pinRef={pinRef}
          onSceneReady={handleSceneReady}
          onWebGLError={handleWebGLError}
        />
      ) : (
        <div className="intro-fallback-stage" aria-hidden="true">
          <div className={`intro-fallback-globe${isZooming ? ' is-zooming' : ''}`} />
        </div>
      )}

      <div className="earth-space-vignette" aria-hidden="true" />

      <div className="intro-top-hud">
        <div className="intro-brand-logo-wrap">
          <img
            src={logoImg}
            alt="Faithandlifetech"
            className="intro-brand-logo-img"
            width={512}
            height={512}
          />
        </div>

        <button
          type="button"
          className="intro-skip-btn"
          onClick={handleSkipClick}
          aria-label="Skip intro animation"
        >
          <span>Skip Intro</span>
          <SkipForward size={15} aria-hidden="true" />
        </button>
      </div>

      <SearchBarIntro
        isReady={isReady}
        isVisible={!isZooming}
        onSearchSubmit={handleSearchSubmit}
      />

      <CameraController
        active={isZooming && !webglFailed}
        cameraStateRef={cameraStateRef}
        veilRef={veilRef}
        onStageChange={setStage}
        onTimelineComplete={finishIntro}
      />

      {/* Left-Side Live Telemetry Panel (LAT, LON, ALTITUDE) */}
      <LiveTelemetryPanel cameraStateRef={cameraStateRef} />

      {/* Right-Side Stage Progress Navigation (01 SPACE .. 05 Faithandlifetech) */}
      <StageProgressNav stage={stage} />

      {/* Center/Contextual Stage Banner & Screen Pin */}
      <LocationLabels stage={stage} pinRef={pinRef} />

      <div ref={veilRef} className="earth-transition-veil" aria-hidden="true" />
    </div>
  )
}

export default EarthIntro
