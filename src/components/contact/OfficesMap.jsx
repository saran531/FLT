import { useEffect, useRef, useState } from 'react'
import { MapPin, Navigation, ExternalLink, RefreshCw, ZoomIn, ZoomOut, CheckCircle2 } from 'lucide-react'
import { COMPANY_OFFICES } from '../../data/companyInfo'

/**
 * OfficesMap - Interactive dual-location map showing:
 * 1. Malaysia Headquarters (Mont Kiara Bayu Condominium, Kuala Lumpur, Malaysia)
 * 2. India Office (Thendal Nagar, TNHB Colony, Madurai, Tamil Nadu, India)
 *
 * Uses Leaflet with OpenStreetMap tiles (no paid API key required).
 */
export default function OfficesMap() {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef({})
  const [activeLocation, setActiveLocation] = useState('both') // 'both' | 'malaysia' | 'india'
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapError, setMapError] = useState(false)

  const offices = [
    {
      key: 'malaysia',
      ...COMPANY_OFFICES.malaysia,
    },
    {
      key: 'india',
      ...COMPANY_OFFICES.india,
    },
  ]

  // Dynamically load Leaflet assets and initialize map
  useEffect(() => {
    let isMounted = true

    // 1. Inject Leaflet CSS if not already present
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link')
      link.id = 'leaflet-css'
      link.rel = 'stylesheet'
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      link.crossOrigin = ''
      document.head.appendChild(link)
    }

    // 2. Load Leaflet script
    const loadScript = () => {
      if (window.L) {
        initMap()
        return
      }

      let script = document.getElementById('leaflet-js')
      if (!script) {
        script = document.createElement('script')
        script.id = 'leaflet-js'
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
        script.async = true
        script.crossOrigin = ''
        script.onload = () => {
          if (isMounted) initMap()
        }
        script.onerror = () => {
          if (isMounted) setMapError(true)
        }
        document.body.appendChild(script)
      } else {
        script.addEventListener('load', () => {
          if (isMounted) initMap()
        })
      }
    }

    // 3. Initialize map instance
    const initMap = () => {
      if (!isMounted || !mapContainerRef.current || mapInstanceRef.current) return
      const L = window.L
      if (!L) return

      try {
        // Initial center roughly between South India and Peninsular Malaysia
        const map = L.map(mapContainerRef.current, {
          center: [6.5, 90.0],
          zoom: 4,
          minZoom: 3,
          maxZoom: 18,
          scrollWheelZoom: false, // Prevents accidental page-scroll trapping
          attributionControl: true,
        })

        // Standard OpenStreetMap tiles (free, reliable, accurate)
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        }).addTo(map)

        // Custom branded SVG markers
        const createMarkerIcon = (label, color = '#FF6B00') => {
          return L.divIcon({
            className: 'flt-custom-map-marker',
            html: `
              <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
                <div style="
                  background: ${color};
                  color: #FFFFFF;
                  border: 2px solid #FFFFFF;
                  border-radius: 9999px;
                  padding: 4px 10px;
                  font-size: 11px;
                  font-weight: 700;
                  white-space: nowrap;
                  box-shadow: 0 4px 12px rgba(0,0,0,0.35);
                  margin-bottom: 3px;
                  letter-spacing: 0.02em;
                  display: flex;
                  align-items: center;
                  gap: 4px;
                ">
                  <span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #FFC107;"></span>
                  <span>${label}</span>
                </div>
                <div style="
                  width: 32px;
                  height: 32px;
                  border-radius: 50% 50% 50% 0;
                  background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FFC107 100%);
                  transform: rotate(-45deg);
                  border: 2px solid #FFFFFF;
                  box-shadow: 0 4px 14px rgba(255, 107, 0, 0.45);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                ">
                  <div style="
                    width: 12px;
                    height: 12px;
                    background: #FFFFFF;
                    border-radius: 50%;
                    transform: rotate(45deg);
                  "></div>
                </div>
              </div>
            `,
            iconSize: [40, 60],
            iconAnchor: [20, 60],
            popupAnchor: [0, -56],
          })
        }

        // Add Malaysia Marker
        const myCoords = [COMPANY_OFFICES.malaysia.coordinates.lat, COMPANY_OFFICES.malaysia.coordinates.lng]
        const myMarker = L.marker(myCoords, {
          icon: createMarkerIcon('Malaysia HQ', '#FF6B00'),
          title: COMPANY_OFFICES.malaysia.label,
        }).addTo(map)

        const myPopupContent = `
          <div style="font-family: inherit; font-size: 13px; color: #222; max-width: 280px; padding: 4px 2px;">
            <div style="font-size: 10px; font-weight: 700; color: #FF6B00; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 2px;">
              ${COMPANY_OFFICES.malaysia.officeType}
            </div>
            <h4 style="font-size: 15px; font-weight: 800; color: #151515; margin: 0 0 6px 0;">
              ${COMPANY_OFFICES.malaysia.label}
            </h4>
            <p style="font-size: 12px; line-height: 1.5; color: #555; margin: 0 0 8px 0;">
              ${COMPANY_OFFICES.malaysia.fullAddress}
            </p>
            <div style="font-size: 11px; color: #777; margin-bottom: 10px; background: #FFF9EC; padding: 4px 8px; border-radius: 4px; border: 1px solid #FFE5B4;">
              ✓ ${COMPANY_OFFICES.malaysia.coordinates.accuracyNote}
            </div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <a href="${COMPANY_OFFICES.malaysia.googleDirectionsUrl}" target="_blank" rel="noopener noreferrer" style="
                display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; background: #FF6B00; color: #fff;
                font-size: 11px; font-weight: 700; text-decoration: none; border-radius: 6px;
              ">
                Get Directions ↗
              </a>
              <a href="${COMPANY_OFFICES.malaysia.googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="
                display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; background: #F4F4F4; color: #333;
                font-size: 11px; font-weight: 600; text-decoration: none; border-radius: 6px; border: 1px solid #DDD;
              ">
                Google Maps ↗
              </a>
            </div>
          </div>
        `
        myMarker.bindPopup(myPopupContent)
        markersRef.current.malaysia = myMarker

        // Add India Marker
        const inCoords = [COMPANY_OFFICES.india.coordinates.lat, COMPANY_OFFICES.india.coordinates.lng]
        const inMarker = L.marker(inCoords, {
          icon: createMarkerIcon('India Office', '#E65100'),
          title: COMPANY_OFFICES.india.label,
        }).addTo(map)

        const inPopupContent = `
          <div style="font-family: inherit; font-size: 13px; color: #222; max-width: 280px; padding: 4px 2px;">
            <div style="font-size: 10px; font-weight: 700; color: #E65100; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 2px;">
              ${COMPANY_OFFICES.india.officeType}
            </div>
            <h4 style="font-size: 15px; font-weight: 800; color: #151515; margin: 0 0 6px 0;">
              ${COMPANY_OFFICES.india.label}
            </h4>
            <p style="font-size: 12px; line-height: 1.5; color: #555; margin: 0 0 8px 0;">
              ${COMPANY_OFFICES.india.fullAddress}
            </p>
            <div style="font-size: 11px; color: #777; margin-bottom: 10px; background: #FFF9EC; padding: 4px 8px; border-radius: 4px; border: 1px solid #FFE5B4;">
              ✓ ${COMPANY_OFFICES.india.coordinates.accuracyNote}
            </div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <a href="${COMPANY_OFFICES.india.googleDirectionsUrl}" target="_blank" rel="noopener noreferrer" style="
                display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; background: #FF6B00; color: #fff;
                font-size: 11px; font-weight: 700; text-decoration: none; border-radius: 6px;
              ">
                Get Directions ↗
              </a>
              <a href="${COMPANY_OFFICES.india.googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="
                display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; background: #F4F4F4; color: #333;
                font-size: 11px; font-weight: 600; text-decoration: none; border-radius: 6px; border: 1px solid #DDD;
              ">
                Google Maps ↗
              </a>
            </div>
          </div>
        `
        inMarker.bindPopup(inPopupContent)
        markersRef.current.india = inMarker

        // Initial Viewport: Automatically fit bounds so BOTH markers are clearly visible
        const bounds = L.latLngBounds([myCoords, inCoords])
        map.fitBounds(bounds, {
          padding: [60, 60],
          maxZoom: 6,
        })

        mapInstanceRef.current = map
        setMapLoaded(true)
      } catch (err) {
        console.error('Error initializing Leaflet map:', err)
        setMapError(true)
      }
    }

    loadScript()

    return () => {
      isMounted = false
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  // Interaction handlers
  const handleFocusLocation = (locKey) => {
    const map = mapInstanceRef.current
    if (!map) return

    setActiveLocation(locKey)

    if (locKey === 'both') {
      const myCoords = [COMPANY_OFFICES.malaysia.coordinates.lat, COMPANY_OFFICES.malaysia.coordinates.lng]
      const inCoords = [COMPANY_OFFICES.india.coordinates.lat, COMPANY_OFFICES.india.coordinates.lng]
      map.fitBounds(window.L.latLngBounds([myCoords, inCoords]), {
        padding: [60, 60],
        maxZoom: 6,
      })
    } else {
      const office = COMPANY_OFFICES[locKey]
      if (office && office.coordinates) {
        map.flyTo([office.coordinates.lat, office.coordinates.lng], 16, {
          duration: 1.5,
        })
        const marker = markersRef.current[locKey]
        if (marker) {
          setTimeout(() => {
            marker.openPopup()
          }, 1200)
        }
      }
    }
  }

  const handleZoom = (direction) => {
    if (!mapInstanceRef.current) return
    if (direction === 'in') mapInstanceRef.current.zoomIn()
    else mapInstanceRef.current.zoomOut()
  }

  return (
    <div className="flt-offices-map-container" aria-label="Interactive Office Location Map">
      {/* Map Control Bar */}
      <div className="flt-map-top-bar">
        <div className="flt-map-filter-group" role="tablist" aria-label="Map view selector">
          <button
            type="button"
            className={`flt-map-pill-btn ${activeLocation === 'both' ? 'active' : ''}`}
            onClick={() => handleFocusLocation('both')}
            aria-selected={activeLocation === 'both'}
          >
            <span>View Both Offices</span>
          </button>
          <button
            type="button"
            className={`flt-map-pill-btn ${activeLocation === 'malaysia' ? 'active' : ''}`}
            onClick={() => handleFocusLocation('malaysia')}
            aria-selected={activeLocation === 'malaysia'}
          >
            <span className="flt-pill-dot" style={{ background: '#FF6B00' }}></span>
            <span>Malaysia Headquarters</span>
          </button>
          <button
            type="button"
            className={`flt-map-pill-btn ${activeLocation === 'india' ? 'active' : ''}`}
            onClick={() => handleFocusLocation('india')}
            aria-selected={activeLocation === 'india'}
          >
            <span className="flt-pill-dot" style={{ background: '#FF8C00' }}></span>
            <span>India Office</span>
          </button>
        </div>

        <div className="flt-map-quick-zoom">
          <button
            type="button"
            className="flt-map-zoom-btn"
            onClick={() => handleZoom('in')}
            aria-label="Zoom in on map"
            title="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            className="flt-map-zoom-btn"
            onClick={() => handleZoom('out')}
            aria-label="Zoom out on map"
            title="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
          <button
            type="button"
            className="flt-map-zoom-btn"
            onClick={() => handleFocusLocation('both')}
            aria-label="Reset map view"
            title="Reset to both locations"
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="flt-map-canvas-wrap">
        <div ref={mapContainerRef} className="flt-map-canvas" id="flt-offices-leaflet-map" />

        {!mapLoaded && !mapError && (
          <div className="flt-map-loading-overlay">
            <div className="flt-map-loading-spinner" />
            <p>Loading interactive office map...</p>
          </div>
        )}

        {mapError && (
          <div className="flt-map-error-overlay">
            <p>Interactive map couldn&apos;t load automatically. Use direct links below to view our verified locations.</p>
          </div>
        )}
      </div>

      {/* Associated Location Cards below map */}
      <div className="flt-map-offices-grid">
        {offices.map((office) => {
          const isSelected = activeLocation === office.key
          return (
            <div
              key={office.id}
              className={`flt-map-office-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleFocusLocation(office.key)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleFocusLocation(office.key)
              }}
              aria-label={`Focus ${office.label} on map`}
            >
              <div className="flt-map-card-header">
                <div className="flt-map-card-icon-wrap" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flt-map-card-kicker">{office.officeType}</div>
                  <h4 className="flt-map-card-title">{office.label}</h4>
                </div>
                <div className="flt-map-badge-country">{office.country}</div>
              </div>

              <p className="flt-map-card-address">{office.fullAddress}</p>

              <div className="flt-map-card-meta">
                <CheckCircle2 size={13} color="#FF6B00" />
                <span>{office.coordinates.accuracyNote}</span>
              </div>

              <div className="flt-map-card-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="flt-map-btn-focus"
                  onClick={() => handleFocusLocation(office.key)}
                  aria-label={`Focus ${office.label} on map`}
                >
                  <Navigation size={13} />
                  <span>Locate on Map</span>
                </button>
                <a
                  href={office.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flt-map-btn-primary"
                  aria-label={`Get directions to ${office.label} on Google Maps (opens in new tab)`}
                >
                  <span>Directions</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={office.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flt-map-btn-secondary"
                  aria-label={`Open ${office.label} in Google Maps (opens in new tab)`}
                >
                  <span>Google Maps</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
