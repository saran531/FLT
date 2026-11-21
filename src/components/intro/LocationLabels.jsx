import { INDIA_COORDS, TAMIL_NADU_COORDS, MADURAI_COORDS } from '../../data/geoBoundaries'

const STAGE_CONTENT = {
  india: {
    kicker: 'Target Region',
    title: 'INDIA',
    coords: `${INDIA_COORDS.lat.toFixed(4)}° N · ${INDIA_COORDS.lon.toFixed(4)}° E`,
  },
  'tamil-nadu': {
    kicker: 'Southern India',
    title: 'TAMIL NADU',
    coords: `${TAMIL_NADU_COORDS.lat.toFixed(4)}° N · ${TAMIL_NADU_COORDS.lon.toFixed(4)}° E`,
  },
  madurai: {
    kicker: 'Destination Reached',
    title: 'MADURAI, TAMIL NADU, INDIA',
    coords: `Latitude: ${MADURAI_COORDS.lat.toFixed(4)}° N  |  Longitude: ${MADURAI_COORDS.lon.toFixed(4)}° E`,
  },
  faithandlifetech: {
    kicker: 'Final Destination',
    title: 'FAITHANDLIFETECH',
    coords: 'Empowering Businesses · Enriching Lives',
  },
}

function LocationLabels({ stage, pinRef }) {
  const info = STAGE_CONTENT[stage]
  const showPin = stage === 'madurai'

  return (
    <>
      <div
        ref={pinRef}
        className={`madurai-screen-pin${showPin ? ' is-visible' : ''}`}
        aria-hidden={!showPin}
      >
        <div className="madurai-pin-badge">
          <span className="madurai-pin-pulse" aria-hidden="true" />
          <span>MADURAI</span>
        </div>
      </div>

      {info && (
        <div className="intro-location-hud" aria-live="polite">
          <div key={stage} className="location-card">
            <span className="location-stage-kicker">
              <span className="location-kicker-dot" aria-hidden="true" />
              <span>{info.kicker}</span>
            </span>
            <p className="location-title">{info.title}</p>
            <p className="location-coords">{info.coords}</p>
          </div>
        </div>
      )}
    </>
  )
}

export default LocationLabels
