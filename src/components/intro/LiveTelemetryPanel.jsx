import { useEffect, useRef } from 'react'

function LiveTelemetryPanel({ cameraStateRef }) {
  const latRef = useRef(null)
  const lonRef = useRef(null)
  const altRef = useRef(null)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const state = cameraStateRef?.current
      if (state) {
        if (latRef.current) {
          const lat = state.lat ?? 0
          const latDir = lat >= 0 ? 'N' : 'S'
          latRef.current.textContent = `${Math.abs(lat).toFixed(4)}° ${latDir}`
        }

        if (lonRef.current) {
          const lon = state.lon ?? 0
          const lonDir = lon >= 0 ? 'E' : 'W'
          lonRef.current.textContent = `${Math.abs(lon).toFixed(4)}° ${lonDir}`
        }

        if (altRef.current) {
          const alt = state.alt ?? 0
          if (alt >= 100) {
            altRef.current.textContent = `${Math.round(alt).toLocaleString()} km`
          } else if (alt >= 10) {
            altRef.current.textContent = `${alt.toFixed(1)} km`
          } else if (alt >= 1) {
            altRef.current.textContent = `${alt.toFixed(2)} km`
          } else {
            altRef.current.textContent = `${Math.round(alt * 1000)} m`
          }
        }
      }
      rafId = window.requestAnimationFrame(update)
    }

    rafId = window.requestAnimationFrame(update)

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [cameraStateRef])

  return (
    <div className="intro-telemetry-panel" aria-label="Live coordinates telemetry">
      <div className="telemetry-header">
        <span className="telemetry-radar-dot" aria-hidden="true" />
        <span className="telemetry-title">SATELLITE TELEMETRY</span>
      </div>
      <div className="telemetry-grid">
        <div className="telemetry-item">
          <span className="telemetry-label">LAT</span>
          <span ref={latRef} className="telemetry-value">
            16.0000° N
          </span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-label">LON</span>
          <span ref={lonRef} className="telemetry-value">
            36.0000° E
          </span>
        </div>
        <div className="telemetry-item">
          <span className="telemetry-label">ALTITUDE</span>
          <span ref={altRef} className="telemetry-value">
            1,850 km
          </span>
        </div>
      </div>
    </div>
  )
}

export default LiveTelemetryPanel
