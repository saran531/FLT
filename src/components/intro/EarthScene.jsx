import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import {
  INDIA_BOUNDARY,
  TAMIL_NADU_BOUNDARY,
  MADURAI_BOUNDARY,
  MADURAI_COORDS,
} from '../../data/geoBoundaries'
import {
  latLonToVec3,
  lonToTileX,
  latToTileY,
  getSatelliteTileUrl,
  createSphericalTileGeometry,
  loadTileImage,
  createFallbackEarthCanvas,
  populateEquirectangularSatelliteCanvas,
  createCloudCanvas,
  createFallbackSatelliteTileCanvas,
  createEdgeFeatherAlphaMaps,
  createThickBoundary,
} from '../../utils/geoUtils'

const EARTH_RADIUS = 1000

const ATMOSPHERE_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const ATMOSPHERE_FRAGMENT_SHADER = `
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    float d = dot(normalize(vNormal), vec3(0.0, 0.0, 1.0));
    float intensity = smoothstep(-0.78, -0.28, d) * smoothstep(0.0, -0.14, d);
    vec3 skyColor = mix(vec3(0.24, 0.58, 0.98), vec3(1.0, 0.54, 0.14), 0.16);
    gl_FragColor = vec4(skyColor, 1.0) * intensity * uOpacity * 0.85;
  }
`

const TILE_PYRAMID_SPECS = [
  { z: 4, lat: 21.0, lon: 78.9, grid: 1, altMax: 1350, altFull: 780, offset: 0.12 },
  { z: 6, lat: 14.5, lon: 78.5, grid: 1, altMax: 720, altFull: 360, offset: 0.18 },
  { z: 8, lat: 11.1, lon: 78.6, grid: 1, altMax: 220, altFull: 95, offset: 0.24 },
  { z: 10, lat: MADURAI_COORDS.lat, lon: MADURAI_COORDS.lon, grid: 1, altMax: 32, altFull: 14, offset: 0.28 },
  { z: 12, lat: MADURAI_COORDS.lat, lon: MADURAI_COORDS.lon, grid: 1, altMax: 12, altFull: 4.5, offset: 0.31 },
  { z: 14, lat: MADURAI_COORDS.lat, lon: MADURAI_COORDS.lon, grid: 2, altMax: 5.5, altFull: 2.2, offset: 0.33 },
  { z: 15, lat: MADURAI_COORDS.lat, lon: MADURAI_COORDS.lon, grid: 2, altMax: 2.6, altFull: 1.1, offset: 0.35 },
]

function EarthScene({ cameraStateRef, isZoomingRef, pinRef, onSceneReady, onWebGLError }) {
  const hostRef = useRef(null)
  const readyCalledRef = useRef(false)

  useEffect(() => {
    const container = hostRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        logarithmicDepthBuffer: true,
      })
    } catch {
      onWebGLError?.()
      return undefined
    }

    const getResponsiveFov = (w, h) => {
      const aspect = w / Math.max(1, h)
      if (aspect >= 1.05 && h >= 560) {
        return 45
      }
      if (aspect >= 1.05 && h < 560) {
        return 56
      }
      const targetHalfTan = 0.5
      const baseHalfTan = Math.tan((45 * Math.PI) / 360)
      const vHalfTan = Math.max(baseHalfTan, targetHalfTan / Math.max(0.42, aspect))
      return Math.min(96, (2 * Math.atan(vHalfTan) * 180) / Math.PI)
    }

    const isCompactDevice = window.innerWidth < 768
    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompactDevice ? 1.25 : 1.5))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#05070e')

    const camera = new THREE.PerspectiveCamera(getResponsiveFov(width, height), width / height, 0.2, 24000)

    const disposables = {
      geometries: [],
      materials: [],
      textures: [],
    }
    const trackGeo = (g) => {
      disposables.geometries.push(g)
      return g
    }
    const trackMat = (m) => {
      disposables.materials.push(m)
      return m
    }
    const trackTex = (t) => {
      disposables.textures.push(t)
      return t
    }

    // Lighting tailored for India / Tamil Nadu sunlight
    const ambientLight = new THREE.AmbientLight('#8fb0dc', 1.35)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight('#c4dcff', '#162033', 0.55)
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight('#fff6e5', 2.0)
    const sunPos = latLonToVec3(22, 62, 6500)
    sunLight.position.copy(sunPos)
    scene.add(sunLight)

    // Starfield
    const starCount = isCompactDevice ? 950 : 1650
    const starPositions = new Float32Array(starCount * 3)
    const starColors = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = 2 * Math.PI * u
      const phi = Math.acos(2 * v - 1)
      const r = 7500 + Math.random() * 5500
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      starPositions[i * 3 + 2] = r * Math.cos(phi)

      const warmTint = Math.random() > 0.8
      starColors[i * 3] = 1
      starColors[i * 3 + 1] = warmTint ? 0.88 : 0.96
      starColors[i * 3 + 2] = warmTint ? 0.65 : 1
    }
    const starGeo = trackGeo(new THREE.BufferGeometry())
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3))
    const starMat = trackMat(
      new THREE.PointsMaterial({
        size: 22,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
        depthWrite: false,
      }),
    )
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // Earth Group
    const earthGroup = new THREE.Group()
    scene.add(earthGroup)

    // Base Earth sphere with immediate procedural canvas + live satellite reprojection
    const earthCanvas = createFallbackEarthCanvas(2048, 1024)
    const earthTex = trackTex(new THREE.CanvasTexture(earthCanvas))
    earthTex.colorSpace = THREE.SRGBColorSpace
    earthTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

    const sphereSegments = isCompactDevice ? 64 : 96
    const earthGeo = trackGeo(new THREE.SphereGeometry(EARTH_RADIUS, sphereSegments, sphereSegments))
    const earthMat = trackMat(
      new THREE.MeshPhongMaterial({
        map: earthTex,
        specular: new THREE.Color('#27476e'),
        shininess: 14,
      }),
    )
    const earthMesh = new THREE.Mesh(earthGeo, earthMat)
    earthGroup.add(earthMesh)

    // Clouds sphere
    const cloudCanvas = createCloudCanvas(1024, 512)
    const cloudTex = trackTex(new THREE.CanvasTexture(cloudCanvas))
    cloudTex.colorSpace = THREE.SRGBColorSpace
    const cloudGeo = trackGeo(new THREE.SphereGeometry(EARTH_RADIUS + 4.8, 64, 48))
    const cloudMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        opacity: cameraStateRef.current.cloudOpacity,
        depthWrite: false,
        roughness: 1,
      }),
    )
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat)
    earthGroup.add(cloudMesh)

    // Atmosphere Fresnel glow
    const atmoGeo = trackGeo(new THREE.SphereGeometry(EARTH_RADIUS + 38, 64, 48))
    const atmoUniforms = { uOpacity: { value: 0.85 } }
    const atmoMat = trackMat(
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX_SHADER,
        fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
        uniforms: atmoUniforms,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    )
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat)
    earthGroup.add(atmoMesh)

    // India, Tamil Nadu & Madurai Deep Orange Prominent Boundaries (#C94B00)
    const indiaBoundary = createThickBoundary({
      coords: INDIA_BOUNDARY,
      radius: EARTH_RADIUS + 1.6,
      primaryColor: '#C94B00',
      secondaryColor: '#B87500',
      accentColor: '#FF8C00',
      renderOrder: 30,
      width,
      height,
      isCompact: isCompactDevice,
    })
    earthGroup.add(indiaBoundary.group)

    const tnBoundary = createThickBoundary({
      coords: TAMIL_NADU_BOUNDARY,
      radius: EARTH_RADIUS + 0.65,
      primaryColor: '#C94B00',
      secondaryColor: '#B87500',
      accentColor: '#FF8C00',
      renderOrder: 35,
      width,
      height,
      isCompact: isCompactDevice,
    })
    earthGroup.add(tnBoundary.group)

    const maduraiBoundary = createThickBoundary({
      coords: MADURAI_BOUNDARY,
      radius: EARTH_RADIUS + 0.38,
      primaryColor: '#C94B00',
      secondaryColor: '#B87500',
      accentColor: '#FF8C00',
      renderOrder: 40,
      width,
      height,
      isCompact: isCompactDevice,
    })
    earthGroup.add(maduraiBoundary.group)

    // 3D Madurai Location Beacon (9.9252 N, 78.1198 E)
    const maduraiSurfacePos = latLonToVec3(
      MADURAI_COORDS.lat,
      MADURAI_COORDS.lon,
      EARTH_RADIUS + 0.42,
    )
    const maduraiNormal = maduraiSurfacePos.clone().normalize()
    const beaconGroup = new THREE.Group()
    beaconGroup.position.copy(maduraiSurfacePos)
    beaconGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), maduraiNormal)
    earthGroup.add(beaconGroup)

    const coreGeo = trackGeo(new THREE.SphereGeometry(0.16, 18, 18))
    const coreMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#ffc107',
        transparent: true,
        opacity: 0,
      }),
    )
    const beaconCore = new THREE.Mesh(coreGeo, coreMat)
    beaconGroup.add(beaconCore)

    const beamGeo = trackGeo(new THREE.CylinderGeometry(0.025, 0.08, 2.2, 12, 1, true))
    const beamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#ff6b00',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    )
    const beaconBeam = new THREE.Mesh(beamGeo, beamMat)
    beaconBeam.position.y = 1.1
    beaconGroup.add(beaconBeam)

    const ringGeo1 = trackGeo(new THREE.RingGeometry(0.26, 0.36, 48))
    const ringMat1 = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#ff6b00',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    )
    const pulseRing1 = new THREE.Mesh(ringGeo1, ringMat1)
    pulseRing1.rotation.x = -Math.PI / 2
    beaconGroup.add(pulseRing1)

    const ringGeo2 = trackGeo(new THREE.RingGeometry(0.42, 0.5, 48))
    const ringMat2 = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#ffc107',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    )
    const pulseRing2 = new THREE.Mesh(ringGeo2, ringMat2)
    pulseRing2.rotation.x = -Math.PI / 2
    beaconGroup.add(pulseRing2)

    // Progressive Spherical Satellite Tile Pyramid
    const featherMaps = createEdgeFeatherAlphaMaps(64)
    featherMaps.forEach((tex) => trackTex(tex))
    const tileEntries = []
    let onlineImageryAvailable = false
    let fallbackTilesApplied = false
    let disposed = false

    for (const spec of TILE_PYRAMID_SPECS) {
      const centerX = lonToTileX(spec.lon, spec.z)
      const centerY = latToTileY(spec.lat, spec.z)
      const maxTile = 2 ** spec.z - 1

      for (let dy = -spec.grid; dy <= spec.grid; dy++) {
        for (let dx = -spec.grid; dx <= spec.grid; dx++) {
          const ty = centerY + dy
          if (ty < 0 || ty > maxTile) continue
          const tx = centerX + dx
          const geo = trackGeo(
            createSphericalTileGeometry(
              spec.z,
              tx,
              ty,
              EARTH_RADIUS + spec.offset,
              spec.z <= 8 ? 10 : 6,
            ),
          )
          const sx = dx === -spec.grid ? -1 : dx === spec.grid ? 1 : 0
          const sy = dy === -spec.grid ? -1 : dy === spec.grid ? 1 : 0
          const edgeAlpha = sx !== 0 || sy !== 0 ? featherMaps.get(`${sx},${sy}`) : null
          const mat = trackMat(
            new THREE.MeshStandardMaterial({
              transparent: true,
              opacity: 0,
              alphaMap: edgeAlpha || null,
              roughness: 0.94,
              metalness: 0.0,
              depthWrite: false,
            }),
          )
          const mesh = new THREE.Mesh(geo, mat)
          mesh.visible = false
          mesh.renderOrder = spec.z
          earthGroup.add(mesh)

          tileEntries.push({
            z: spec.z,
            tx,
            ty,
            altMax: spec.altMax,
            altFull: spec.altFull,
            mesh,
            mat,
            loaded: false,
            fadeIn: 0,
          })
        }
      }
    }

    const applyProceduralFallbackTiles = () => {
      if (fallbackTilesApplied || onlineImageryAvailable || disposed) return
      fallbackTilesApplied = true

      const levels = [8, 10, 12, 14, 15]
      levels.forEach((levelZ, idx) => {
        timers.push(
          window.setTimeout(() => {
            if (onlineImageryAvailable || disposed) return
            for (const entry of tileEntries) {
              if (entry.z === levelZ && !entry.loaded) {
                const canvas = createFallbackSatelliteTileCanvas(entry.z, entry.tx, entry.ty, 256)
                const tex = trackTex(new THREE.CanvasTexture(canvas))
                tex.colorSpace = THREE.SRGBColorSpace
                entry.mat.map = tex
                entry.mat.needsUpdate = true
                entry.loaded = true
                entry.fadeIn = 1
              }
            }
          }, idx * 140),
        )
      })
    }

    const loadTileBatch = async (minZ, maxZ) => {
      const batch = tileEntries.filter((e) => e.z >= minZ && e.z <= maxZ)
      await Promise.all(
        batch.map(async (entry) => {
          try {
            const img = await loadTileImage(getSatelliteTileUrl(entry.z, entry.tx, entry.ty), 5000)
            if (disposed) return
            const tex = trackTex(new THREE.Texture(img))
            tex.colorSpace = THREE.SRGBColorSpace
            tex.minFilter = THREE.LinearMipmapLinearFilter
            tex.magFilter = THREE.LinearFilter
            tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
            tex.needsUpdate = true
            entry.mat.map = tex
            entry.mat.needsUpdate = true
            entry.loaded = true
            onlineImageryAvailable = true
          } catch {
            // If offline/blocked, regional fallback handles detail smoothly
          }
        }),
      )
    }

    // Load global z=2 satellite texture + progressive regional zoom pyramid
    const timers = []
    populateEquirectangularSatelliteCanvas(earthCanvas, 2)
      .then((ok) => {
        if (disposed) return
        if (ok) {
          onlineImageryAvailable = true
          earthTex.needsUpdate = true
        } else {
          applyProceduralFallbackTiles()
        }
      })
      .catch(() => {
        applyProceduralFallbackTiles()
      })

    loadTileBatch(4, 6)
    timers.push(window.setTimeout(() => !disposed && loadTileBatch(8, 12), 450))
    timers.push(window.setTimeout(() => !disposed && loadTileBatch(14, 15), 1100))

    // Mark scene ready after initial WebGL frame setup
    timers.push(
      window.setTimeout(() => {
        if (!disposed && !readyCalledRef.current) {
          readyCalledRef.current = true
          onSceneReady?.()
        }
      }, 280),
    )

    // Resize handling
    const handleResize = () => {
      if (!container || disposed) return
      width = container.clientWidth || window.innerWidth
      height = container.clientHeight || window.innerHeight
      camera.fov = getResponsiveFov(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      indiaBoundary.materials.forEach((m) => m.resolution?.set(width, height))
      tnBoundary.materials.forEach((m) => m.resolution?.set(width, height))
      maduraiBoundary.materials.forEach((m) => m.resolution?.set(width, height))
    }
    window.addEventListener('resize', handleResize)

    // Reusable scratch vectors (zero per-frame heap allocations!)
    const worldNorth = new THREE.Vector3(0, 1, 0)
    const targetPos = new THREE.Vector3()
    const surfaceUp = new THREE.Vector3()
    const eastVec = new THREE.Vector3()
    const northVec = new THREE.Vector3()
    const camPos = new THREE.Vector3()
    const camUp = new THREE.Vector3()
    const projVec = new THREE.Vector3()

    let rafId = 0
    let lastTime = performance.now()
    let elapsed = 0

    const animate = (now) => {
      if (disposed) return
      if (document.hidden) {
        lastTime = now
        rafId = window.requestAnimationFrame(animate)
        return
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      elapsed += dt

      const state = cameraStateRef.current

      // Gentle Earth rotation during Scene 01 before zoom begins
      if (!isZoomingRef.current) {
        state.lon += dt * 4.2
      }

      // Subtle cloud layer drift
      cloudMesh.rotation.y += dt * 0.0085
      cloudMat.opacity = state.cloudOpacity

      // Atmosphere glow fades smoothly as camera descends near ground
      const atmoFactor = Math.max(0, Math.min(1, (state.alt - 45) / 220))
      atmoUniforms.uOpacity.value = 0.85 * atmoFactor

      // Boundaries opacity (Strictly one active boundary at a time, darker Deep Orange #C94B00)
      indiaBoundary.setOpacity(state.indiaBorderOpacity)
      tnBoundary.setOpacity(state.tnBorderOpacity)
      maduraiBoundary.setOpacity(state.maduraiBorderOpacity)

      // Madurai 3D marker pulse (sized proportionally to altitude so it stays crisp up close)
      const mOp = state.markerOpacity
      beaconGroup.visible = mOp > 0.01
      if (beaconGroup.visible) {
        const pulseA = (elapsed * 0.9) % 1
        const pulseB = (elapsed * 0.9 + 0.5) % 1
        const scaleFactor = Math.max(0.04, Math.min(3.5, state.alt * 0.032))
        beaconGroup.scale.setScalar(scaleFactor)

        coreMat.opacity = mOp
        beamMat.opacity = mOp * 0.55
        pulseRing1.scale.setScalar(0.75 + pulseA * 2.2)
        ringMat1.opacity = mOp * (1 - pulseA) * 0.9
        pulseRing2.scale.setScalar(0.75 + pulseB * 2.4)
        ringMat2.opacity = mOp * (1 - pulseB) * 0.75
      }

      // Update camera smoothly along curved spherical surface
      targetPos.copy(latLonToVec3(state.lat, state.lon, EARTH_RADIUS))
      surfaceUp.copy(targetPos).normalize()
      eastVec.crossVectors(worldNorth, surfaceUp).normalize()
      northVec.crossVectors(surfaceUp, eastVec).normalize()

      const tiltRad = (state.tilt * Math.PI) / 180
      const cosT = Math.cos(tiltRad)
      const sinT = Math.sin(tiltRad)

      camPos
        .copy(targetPos)
        .addScaledVector(surfaceUp, state.alt * cosT)
        .addScaledVector(northVec, -state.alt * sinT)

      camUp.copy(northVec).multiplyScalar(cosT).addScaledVector(surfaceUp, sinT).normalize()

      camera.position.copy(camPos)
      camera.up.copy(camUp)
      camera.lookAt(targetPos)

      // Dynamic near plane prevents low-altitude clipping & preserves depth precision
      const nextNear = Math.max(0.05, state.alt * 0.08)
      if (Math.abs(camera.near - nextNear) > nextNear * 0.15) {
        camera.near = nextNear
        camera.updateProjectionMatrix()
      }

      // Progressive visibility + smooth fade-in of spherical satellite tiles
      for (let i = 0; i < tileEntries.length; i++) {
        const entry = tileEntries[i]
        if (!entry.loaded || state.alt > entry.altMax) {
          entry.mesh.visible = false
          continue
        }
        entry.fadeIn = Math.min(1, entry.fadeIn + dt * 3.5)
        const altAlpha = Math.max(
          0,
          Math.min(1, (entry.altMax - state.alt) / Math.max(1, entry.altMax - entry.altFull)),
        )
        entry.mat.opacity = altAlpha * entry.fadeIn
        entry.mesh.visible = entry.mat.opacity > 0.01
      }

      renderer.render(scene, camera)

      // Update projected screen-space Madurai pin without React re-renders or forced reflow
      if (pinRef.current) {
        if (mOp > 0.2) {
          projVec.copy(maduraiSurfacePos).project(camera)
          if (projVec.z < 1) {
            const px = (projVec.x * 0.5 + 0.5) * width
            const py = (-projVec.y * 0.5 + 0.5) * height
            pinRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`
          } else {
            pinRef.current.style.transform = 'translate3d(-9999px, -9999px, 0)'
          }
        }
      }

      rafId = window.requestAnimationFrame(animate)
    }

    rafId = window.requestAnimationFrame(animate)

    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      timers.forEach((t) => window.clearTimeout(t))

      indiaBoundary.dispose()
      tnBoundary.dispose()
      maduraiBoundary.dispose()

      disposables.geometries.forEach((g) => g.dispose())
      disposables.materials.forEach((m) => m.dispose())
      disposables.textures.forEach((t) => t.dispose())
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [cameraStateRef, isZoomingRef, pinRef, onSceneReady, onWebGLError])

  return <div ref={hostRef} className="earth-canvas-host" aria-hidden="true" />
}

export default EarthScene
