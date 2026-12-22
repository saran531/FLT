import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { getImageDimensions } from '../../utils/imageDimensions'

// Simplified continental polygons (lat, lon) for crisp golden dot-matrix earth texture
const CONTINENT_BLOBS = [
  // North America
  [48, -104, 18, 22],
  [38, -96, 14, 20],
  [58, -114, 13, 24],
  [22, -101, 8, 9],
  // South America
  [-8, -60, 14, 14],
  [-22, -62, 12, 10],
  [-38, -68, 12, 7],
  // Europe
  [49, 12, 10, 18],
  [58, 22, 9, 14],
  // Africa
  [16, 12, 15, 22],
  [2, 22, 12, 13],
  [-18, 24, 14, 10],
  // Asia & India & SE Asia
  [54, 78, 17, 42],
  [36, 102, 15, 26],
  [22, 79, 12, 10],
  [11, 78, 6, 5],
  [14, 102, 9, 8],
  [3, 102, 5, 6],
  [-2, 114, 5, 11],
  // Australia
  [-25, 134, 11, 16],
]

// Geographical network hubs (Madurai/India, Malaysia, Singapore, Middle East, Europe, North America, East Asia)
const HUB_COORDS = [
  { lat: 9.93, lon: 78.12, primary: true }, // Madurai
  { lat: 3.14, lon: 101.69, primary: true }, // Kuala Lumpur, Malaysia
  { lat: 1.35, lon: 103.82, primary: false }, // Singapore
  { lat: 25.2, lon: 55.27, primary: false }, // Dubai
  { lat: 51.51, lon: -0.13, primary: false }, // London
  { lat: 40.71, lon: -74.01, primary: false }, // New York
  { lat: 35.68, lon: 139.69, primary: false }, // Tokyo
]

const ARC_PAIRS = [
  [0, 1],
  [0, 3],
  [0, 4],
  [1, 2],
  [1, 6],
  [3, 4],
  [4, 5],
  [0, 6],
]

function latLonToVec3(latDeg, lonDeg, radius) {
  const phi = ((90 - latDeg) * Math.PI) / 180
  const theta = ((lonDeg + 180) * Math.PI) / 180
  const x = -radius * Math.sin(phi) * Math.cos(theta)
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  return new THREE.Vector3(x, y, z)
}

function isLandApprox(lat, lon) {
  for (let i = 0; i < CONTINENT_BLOBS.length; i++) {
    const [cLat, cLon, rLat, rLon] = CONTINENT_BLOBS[i]
    const dLat = (lat - cLat) / rLat
    const dLon = (lon - cLon) / rLon
    if (dLat * dLat + dLon * dLon <= 1.0) return true
  }
  return false
}

function createGlobeSurfaceTexture(isCompact) {
  const width = isCompact ? 512 : 1024
  const height = isCompact ? 256 : 512
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  // Deep Dark Brown obsidian core gradient matching theme
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height)
  bgGrad.addColorStop(0, '#221409')
  bgGrad.addColorStop(0.5, '#160D06')
  bgGrad.addColorStop(1, '#24150A')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, width, height)

  // Subtle lat/lon technical grid lines
  ctx.strokeStyle = 'rgba(255, 140, 0, 0.14)'
  ctx.lineWidth = 1
  for (let i = 1; i < 12; i++) {
    const x = (i / 12) * width
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }
  for (let j = 1; j < 6; j++) {
    const y = (j / 6) * height
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }

  // Stippled golden-orange continental landmass dots
  const stepX = isCompact ? 6 : 8
  const stepY = isCompact ? 6 : 8
  for (let py = stepY; py < height - stepY; py += stepY) {
    const lat = 90 - (py / height) * 180
    for (let px = stepX; px < width; px += stepX) {
      const lon = (px / width) * 360 - 180
      if (isLandApprox(lat, lon)) {
        const edgeGlow = Math.abs(Math.sin(lat * 0.15 + lon * 0.08))
        ctx.fillStyle =
          edgeGlow > 0.55 ? 'rgba(255, 193, 7, 0.88)' : 'rgba(255, 128, 16, 0.72)'
        ctx.beginPath()
        ctx.arc(px, py, isCompact ? 1.5 : 2.05, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/**
 * Interactive Three.js 3D Globe with Dark Brown / Orange / Golden Yellow theme,
 * geographical network arcs, mouse drag & touch rotation, and reduced-motion / no-WebGL fallback.
 */
function InteractiveAboutGlobe({ fallbackImageSrc, fallbackAlt }) {
  const hostRef = useRef(null)
  const canvasWrapRef = useRef(null)
  const [webglReady, setWebglReady] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    const wrap = canvasWrapRef.current
    if (!host || !wrap) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return undefined

    const width = Math.max(200, Math.round(wrap.clientWidth || 248))
    const height = Math.max(200, Math.round(wrap.clientHeight || 248))
    const isCompact = window.innerWidth < 768

    let renderer = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isCompact,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    let animationFrameId = 0
    let disposed = false
    let inViewport = true

    const disposables = { geos: [], mats: [], textures: [] }

    try {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompact ? 1.25 : 1.5))
      renderer.setSize(width, height)
      renderer.setClearColor(0x000000, 0)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      wrap.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
      camera.position.set(0, 0.35, 3.85)
      camera.lookAt(0, 0, 0)

      // Subtle warm directional + rim studio lighting
      const ambient = new THREE.AmbientLight('#ffe8c2', 1.15)
      scene.add(ambient)

      const keyLight = new THREE.DirectionalLight('#ffd54f', 1.75)
      keyLight.position.set(3.2, 2.4, 3.6)
      scene.add(keyLight)

      const orangeRim = new THREE.PointLight('#ff6b00', 2.4, 12)
      orangeRim.position.set(-2.6, -1.2, 2.2)
      scene.add(orangeRim)

      const globeGroup = new THREE.Group()
      // Orient initial longitude toward India & SE Asia (~78°E - 102°E)
      globeGroup.rotation.y = -2.75
      globeGroup.rotation.x = 0.22
      scene.add(globeGroup)

      const radius = 1.0
      const segs = isCompact ? 28 : 42

      // 1. Dark Brown + Golden Continent Core Sphere
      const surfaceTex = createGlobeSurfaceTexture(isCompact)
      disposables.textures.push(surfaceTex)

      const coreGeo = new THREE.SphereGeometry(radius, segs, segs)
      const coreMat = new THREE.MeshStandardMaterial({
        map: surfaceTex,
        roughness: 0.42,
        metalness: 0.18,
        emissive: new THREE.Color('#ff7b00'),
        emissiveMap: surfaceTex,
        emissiveIntensity: 0.36,
      })
      disposables.geos.push(coreGeo)
      disposables.mats.push(coreMat)
      const coreMesh = new THREE.Mesh(coreGeo, coreMat)
      globeGroup.add(coreMesh)

      // 2. Crisp Holographic Wireframe Cage
      const wireGeo = new THREE.SphereGeometry(radius * 1.012, isCompact ? 14 : 20, isCompact ? 10 : 14)
      const wireMat = new THREE.MeshBasicMaterial({
        color: '#ff9e2c',
        wireframe: true,
        transparent: true,
        opacity: 0.13,
      })
      disposables.geos.push(wireGeo)
      disposables.mats.push(wireMat)
      globeGroup.add(new THREE.Mesh(wireGeo, wireMat))

      // 3. Fresnel Orange-Gold Atmosphere Halo
      const atmoGeo = new THREE.SphereGeometry(radius * 1.13, segs, segs)
      const atmoMat = new THREE.ShaderMaterial({
        uniforms: {
          uColorInner: { value: new THREE.Color('#ff6b00') },
          uColorOuter: { value: new THREE.Color('#ffc107') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewPos = -mv.xyz;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uColorInner;
          uniform vec3 uColorOuter;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            float fresnel = pow(max(0.0, 0.72 - dot(vNormal, normalize(vViewPos))), 2.6);
            vec3 col = mix(uColorInner, uColorOuter, fresnel);
            gl_FragColor = vec4(col, fresnel * 0.85);
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      })
      disposables.geos.push(atmoGeo)
      disposables.mats.push(atmoMat)
      globeGroup.add(new THREE.Mesh(atmoGeo, atmoMat))

      // 4. Tilted Equatorial Holographic Orbit Rings
      const orbitGeo = new THREE.TorusGeometry(radius * 1.24, 0.008, 8, 64)
      const orbitMat = new THREE.MeshBasicMaterial({
        color: '#ffc107',
        transparent: true,
        opacity: 0.42,
      })
      disposables.geos.push(orbitGeo)
      disposables.mats.push(orbitMat)
      const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat)
      orbitMesh.rotation.x = Math.PI / 2.25
      orbitMesh.rotation.y = 0.28
      scene.add(orbitMesh)

      // 5. Geographical Hub Beacons
      const hubPositions = HUB_COORDS.map((h) => latLonToVec3(h.lat, h.lon, radius * 1.016))
      const nodeGeo = new THREE.SphereGeometry(0.026, 10, 10)
      const primaryNodeGeo = new THREE.SphereGeometry(0.036, 12, 12)
      const nodeMat = new THREE.MeshBasicMaterial({ color: '#ffd54f' })
      const primaryNodeMat = new THREE.MeshBasicMaterial({ color: '#ff6b00' })
      disposables.geos.push(nodeGeo, primaryNodeGeo)
      disposables.mats.push(nodeMat, primaryNodeMat)

      hubPositions.forEach((pos, idx) => {
        const isPrimary = HUB_COORDS[idx].primary
        const beacon = new THREE.Mesh(isPrimary ? primaryNodeGeo : nodeGeo, isPrimary ? primaryNodeMat : nodeMat)
        beacon.position.copy(pos)
        globeGroup.add(beacon)
      })

      // 6. Curved Network Connection Arcs + Traveling Golden Pulses
      const arcCurves = []
      const pulseMeshes = []
      const pulseGeo = new THREE.SphereGeometry(0.018, 8, 8)
      const pulseMat = new THREE.MeshBasicMaterial({ color: '#fff3c4' })
      const arcMat = new THREE.LineBasicMaterial({
        color: '#ffae33',
        transparent: true,
        opacity: 0.62,
      })
      disposables.geos.push(pulseGeo)
      disposables.mats.push(pulseMat, arcMat)

      ARC_PAIRS.forEach(([aIdx, bIdx], i) => {
        const start = hubPositions[aIdx]
        const end = hubPositions[bIdx]
        const dist = start.distanceTo(end)
        const mid = start
          .clone()
          .add(end)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(radius + 0.14 + dist * 0.22)

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
        arcCurves.push({ curve, offset: (i * 0.19) % 1, speed: 0.26 + (i % 3) * 0.08 })

        const pts = curve.getPoints(isCompact ? 20 : 30)
        const lineGeo = new THREE.BufferGeometry().setFromPoints(pts)
        disposables.geos.push(lineGeo)
        globeGroup.add(new THREE.Line(lineGeo, arcMat))

        const pulse = new THREE.Mesh(pulseGeo, pulseMat)
        globeGroup.add(pulse)
        pulseMeshes.push(pulse)
      })

      // Pointer drag state (smooth inertia + vertical touch tolerance)
      const drag = {
        active: false,
        lastX: 0,
        lastY: 0,
        velX: 0.0024,
        velY: 0,
      }

      const dom = renderer.domElement
      dom.style.touchAction = 'none'

      const onPointerDown = (e) => {
        drag.active = true
        drag.lastX = e.clientX
        drag.lastY = e.clientY
        drag.velX = 0
        drag.velY = 0
        setIsDragging(true)
        try {
          dom.setPointerCapture(e.pointerId)
        } catch {
          // Ignore synthetic pointer events
        }
      }

      const onPointerMove = (e) => {
        if (!drag.active) return
        const dx = e.clientX - drag.lastX
        const dy = e.clientY - drag.lastY
        drag.lastX = e.clientX
        drag.lastY = e.clientY

        const deltaYaw = dx * 0.0085
        const deltaPitch = dy * 0.0065
        globeGroup.rotation.y += deltaYaw
        globeGroup.rotation.x = Math.max(-0.85, Math.min(0.85, globeGroup.rotation.x + deltaPitch))

        drag.velX = deltaYaw * 0.45
        drag.velY = deltaPitch * 0.35
      }

      const onPointerUp = (e) => {
        if (!drag.active) return
        drag.active = false
        setIsDragging(false)
        try {
          dom.releasePointerCapture(e.pointerId)
        } catch {
          // Ignore
        }
      }

      dom.addEventListener('pointerdown', onPointerDown)
      dom.addEventListener('pointermove', onPointerMove)
      dom.addEventListener('pointerup', onPointerUp)
      dom.addEventListener('pointercancel', onPointerUp)

      // Handle responsive container resizing cleanly
      const onResize = () => {
        if (disposed || !wrap) return
        const w = Math.max(180, Math.round(wrap.clientWidth || width))
        const h = Math.max(180, Math.round(wrap.clientHeight || height))
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }

      const resizeObserver =
        typeof ResizeObserver === 'function' ? new ResizeObserver(onResize) : null
      resizeObserver?.observe(wrap)

      let running = false

      const stopLoop = () => {
        running = false
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId)
          animationFrameId = 0
        }
      }

      renderer.render(scene, camera)
      window.requestAnimationFrame(() => {
        if (!disposed) setWebglReady(true)
      })

      let prevTime = performance.now()
      const animate = (now) => {
        if (disposed || !inViewport || document.hidden) {
          running = false
          return
        }

        const dt = Math.min(0.05, (now - prevTime) / 1000)
        prevTime = now

        if (!drag.active) {
          // Apply gentle rotational inertia then settle into steady orbit spin
          drag.velX *= 0.94
          drag.velY *= 0.9
          const autoSpin = 0.24 * dt
          globeGroup.rotation.y += autoSpin + drag.velX
          globeGroup.rotation.x = Math.max(
            -0.85,
            Math.min(0.85, globeGroup.rotation.x + drag.velY),
          )
        }

        orbitMesh.rotation.z += dt * 0.18

        // Update golden pulses traveling along network arcs
        const sec = now * 0.001
        for (let i = 0; i < arcCurves.length; i++) {
          const item = arcCurves[i]
          const t = (item.offset + sec * item.speed) % 1
          item.curve.getPoint(t, pulseMeshes[i].position)
        }

        renderer.render(scene, camera)
        animationFrameId = window.requestAnimationFrame(animate)
      }

      const startLoop = () => {
        if (!disposed && !running && inViewport && !document.hidden) {
          running = true
          prevTime = performance.now()
          animationFrameId = window.requestAnimationFrame(animate)
        }
      }

      const io = new IntersectionObserver(
        ([entry]) => {
          inViewport = Boolean(entry?.isIntersecting)
          if (inViewport) startLoop()
          else stopLoop()
        },
        { threshold: 0.05 },
      )
      io.observe(host)

      const onVisibilityChange = () => {
        if (document.hidden) stopLoop()
        else startLoop()
      }
      document.addEventListener('visibilitychange', onVisibilityChange)

      startLoop()

      return () => {
        disposed = true
        stopLoop()
        document.removeEventListener('visibilitychange', onVisibilityChange)
        io.disconnect()
        resizeObserver?.disconnect()
        dom.removeEventListener('pointerdown', onPointerDown)
        dom.removeEventListener('pointermove', onPointerMove)
        dom.removeEventListener('pointerup', onPointerUp)
        dom.removeEventListener('pointercancel', onPointerUp)
        disposables.geos.forEach((g) => g.dispose())
        disposables.mats.forEach((m) => m.dispose())
        disposables.textures.forEach((t) => t.dispose())
        renderer.dispose()
        if (dom.parentNode === wrap) {
          wrap.removeChild(dom)
        }
      }
    } catch {
      try {
        renderer.dispose()
      } catch {
        // Ignore cleanup errors
      }
      return undefined
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className={`flt-about-interactive-globe${webglReady ? ' is-webgl-ready' : ''}${isDragging ? ' is-dragging' : ''}`}
    >
      {/* Preserved existing globe asset (shown immediately & as reduced-motion / no-WebGL fallback) */}
      <img
        src={fallbackImageSrc}
        alt={fallbackAlt}
        className="flt-about-globe-img flt-about-globe-img--fallback"
        loading="lazy"
        {...getImageDimensions(fallbackImageSrc)}
      />
      <div className="flt-about-globe-pedestal-glow" aria-hidden="true" />
      <div
        ref={canvasWrapRef}
        className="flt-about-globe-canvas-wrap"
        role="img"
        aria-label="Interactive 3D glowing digital globe showing global business connections — drag to rotate"
      />
    </div>
  )
}

export default InteractiveAboutGlobe
