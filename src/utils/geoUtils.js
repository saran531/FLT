import * as THREE from 'three'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { FALLBACK_LANDMASSES, MADURAI_COORDS } from '../data/geoBoundaries'

const DEG_TO_RAD = Math.PI / 180

/**
 * Converts geographic (lat, lon) in degrees to Three.js SphereGeometry coordinates.
 * Matches SphereGeometry default equirectangular UV mapping (u = (lon + 180) / 360).
 */
export function latLonToVec3(lat, lon, radius) {
  const latRad = lat * DEG_TO_RAD
  const lonRad = lon * DEG_TO_RAD
  const cosLat = Math.cos(latRad)
  return new THREE.Vector3(
    radius * cosLat * Math.cos(lonRad),
    radius * Math.sin(latRad),
    -radius * cosLat * Math.sin(lonRad),
  )
}

/**
 * Web Mercator tile math
 */
export function lonToTileX(lon, zoom) {
  return Math.floor(((lon + 180) / 360) * 2 ** zoom)
}

export function latToTileY(lat, zoom) {
  const latRad = lat * DEG_TO_RAD
  const n = 2 ** zoom
  return Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n,
  )
}

export function tileXToLon(x, zoom) {
  return (x / 2 ** zoom) * 360 - 180
}

export function tileYToLat(y, zoom) {
  const n = Math.PI - (2 * Math.PI * y) / 2 ** zoom
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)))
}

export function latToMercatorYFraction(lat, tileY, zoom) {
  const latRad = Math.max(-85.05112878, Math.min(85.05112878, lat)) * DEG_TO_RAD
  const mercY = (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2
  return mercY * 2 ** zoom - tileY
}

export function getSatelliteTileUrl(z, x, y) {
  const n = 2 ** z
  const wrappedX = ((x % n) + n) % n
  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${wrappedX}`
}

/**
 * Builds a curved spherical patch BufferGeometry for a Web Mercator tile (z, x, y)
 * with exact Mercator UV reprojection so satellite tiles sit seamlessly on the 3D globe.
 */
export function createSphericalTileGeometry(z, x, y, radius, segments = 10) {
  const lonW = tileXToLon(x, z)
  const lonE = tileXToLon(x + 1, z)
  const latN = tileYToLat(y, z)
  const latS = tileYToLat(y + 1, z)

  const positions = []
  const normals = []
  const uvs = []
  const indices = []

  for (let iy = 0; iy <= segments; iy++) {
    const ty = iy / segments
    const lat = latN + (latS - latN) * ty
    const tileYFrac = latToMercatorYFraction(lat, y, z)
    const v = 1 - tileYFrac

    for (let ix = 0; ix <= segments; ix++) {
      const tx = ix / segments
      const lon = lonW + (lonE - lonW) * tx
      const pos = latLonToVec3(lat, lon, radius)
      positions.push(pos.x, pos.y, pos.z)

      const norm = pos.clone().normalize()
      normals.push(norm.x, norm.y, norm.z)
      uvs.push(tx, v)
    }
  }

  for (let iy = 0; iy < segments; iy++) {
    for (let ix = 0; ix < segments; ix++) {
      const a = iy * (segments + 1) + ix
      const b = a + segments + 1
      const c = b + 1
      const d = a + 1
      indices.push(a, b, d)
      indices.push(b, c, d)
    }
  }

  const geom = new THREE.BufferGeometry()
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geom.setIndex(indices)
  return geom
}

/**
 * Loads an image with CORS anonymous and timeout so WebGL never stalls or taints.
 */
export function loadTileImage(url, timeoutMs = 4500) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    let settled = false

    const timer = window.setTimeout(() => {
      if (settled) return
      settled = true
      img.src = ''
      reject(new Error(`Tile timeout: ${url}`))
    }, timeoutMs)

    img.onload = () => {
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      resolve(img)
    }

    img.onerror = () => {
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      reject(new Error(`Tile error: ${url}`))
    }

    img.src = url
  })
}

/**
 * Draws an immediate procedural fallback Equirectangular Earth canvas
 * so there is never a black/blank globe even offline or while tiles stream in.
 */
export function createFallbackEarthCanvas(width = 2048, height = 1024) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  // Deep ocean bathymetry gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height)
  oceanGrad.addColorStop(0, '#0f2847')
  oceanGrad.addColorStop(0.2, '#0a2244')
  oceanGrad.addColorStop(0.5, '#0b2c59')
  oceanGrad.addColorStop(0.8, '#0a2244')
  oceanGrad.addColorStop(1, '#102742')
  ctx.fillStyle = oceanGrad
  ctx.fillRect(0, 0, width, height)

  // Subtle ocean depth variations
  for (let i = 0; i < 65; i++) {
    const x = ((i * 317) % width)
    const y = ((i * 193) % height)
    const r = 60 + ((i * 47) % 140)
    const rad = ctx.createRadialGradient(x, y, 4, x, y, r)
    rad.addColorStop(0, 'rgba(28, 92, 148, 0.24)')
    rad.addColorStop(1, 'rgba(11, 44, 89, 0)')
    ctx.fillStyle = rad
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  const lonToX = (lon) => ((lon + 180) / 360) * width
  const latToY = (lat) => ((90 - lat) / 180) * height

  // Landmasses
  ctx.save()
  for (const poly of FALLBACK_LANDMASSES) {
    ctx.beginPath()
    poly.forEach(([lon, lat], idx) => {
      const x = lonToX(lon)
      const y = latToY(lat)
      if (idx === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
    const landGrad = ctx.createLinearGradient(0, 0, 0, height)
    landGrad.addColorStop(0, '#9db4a2')
    landGrad.addColorStop(0.18, '#536e42')
    landGrad.addColorStop(0.36, '#6f7848')
    landGrad.addColorStop(0.5, '#3b6434')
    landGrad.addColorStop(0.68, '#5b6c40')
    landGrad.addColorStop(0.88, '#95a59b')
    landGrad.addColorStop(1, '#dce6ef')
    ctx.fillStyle = landGrad
    ctx.fill()

    // Coastal shallow turquoise halo
    ctx.strokeStyle = 'rgba(42, 134, 175, 0.35)'
    ctx.lineWidth = 3
    ctx.stroke()
  }

  // Subtle biome regions (Sahara/Arabia desert, Himalayas, Thar/Deccan relief)
  const addBiome = (lon, lat, rxDeg, ryDeg, color) => {
    const cx = lonToX(lon)
    const cy = latToY(lat)
    const rx = (rxDeg / 360) * width
    const ry = (ryDeg / 180) * height
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(1, ry / rx)
    const g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx)
    g.addColorStop(0, color)
    g.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, rx, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  addBiome(14, 23, 24, 9, 'rgba(176, 148, 96, 0.65)')
  addBiome(46, 24, 10, 7, 'rgba(182, 152, 102, 0.65)')
  addBiome(84, 32, 14, 5, 'rgba(218, 226, 232, 0.55)')
  addBiome(78, 19, 6, 9, 'rgba(92, 108, 62, 0.45)')
  ctx.restore()

  // Polar ice caps
  const northCap = ctx.createLinearGradient(0, 0, 0, height * 0.1)
  northCap.addColorStop(0, '#eef4f8')
  northCap.addColorStop(1, 'rgba(238, 244, 248, 0)')
  ctx.fillStyle = northCap
  ctx.fillRect(0, 0, width, height * 0.1)

  const southCap = ctx.createLinearGradient(0, height * 0.88, 0, height)
  southCap.addColorStop(0, 'rgba(238, 244, 248, 0)')
  southCap.addColorStop(1, '#f2f7fb')
  ctx.fillStyle = southCap
  ctx.fillRect(0, height * 0.88, width, height * 0.12)

  return canvas
}

/**
 * Reprojects Web Mercator zoom-2/3 tiles onto an equirectangular canvas
 * so real world satellite imagery maps seamlessly onto the 3D sphere.
 */
export async function populateEquirectangularSatelliteCanvas(canvas, zoom = 3) {
  const width = canvas.width
  const height = canvas.height
  const ctx = canvas.getContext('2d')
  const count = 2 ** zoom

  const tilePromises = []
  for (let ty = 0; ty < count; ty++) {
    for (let tx = 0; tx < count; tx++) {
      tilePromises.push(
        loadTileImage(getSatelliteTileUrl(zoom, tx, ty), 5000)
          .then((img) => ({ tx, ty, img }))
          .catch(() => null),
      )
    }
  }

  const tiles = (await Promise.all(tilePromises)).filter(Boolean)
  if (tiles.length === 0) return false

  // Reproject each Web Mercator tile row-by-row into equirectangular latitude strips
  for (const { tx, ty, img } of tiles) {
    const lonW = tileXToLon(tx, zoom)
    const lonE = tileXToLon(tx + 1, zoom)
    const latN = Math.min(85.0511, tileYToLat(ty, zoom))
    const latS = Math.max(-85.0511, tileYToLat(ty + 1, zoom))

    const dx = ((lonW + 180) / 360) * width
    const dw = ((lonE - lonW) / 360) * width
    const yStart = Math.max(0, Math.floor(((90 - latN) / 180) * height))
    const yEnd = Math.min(height, Math.ceil(((90 - latS) / 180) * height))

    for (let py = yStart; py < yEnd; py++) {
      const lat = 90 - ((py + 0.5) / height) * 180
      const fracY = Math.max(0, Math.min(0.999, latToMercatorYFraction(lat, ty, zoom)))
      const sy = fracY * img.height
      ctx.drawImage(img, 0, sy, img.width, 1.5, dx, py, dw + 0.6, 1.2)
    }
  }

  return tiles.length >= count * count * 0.5
}

/**
 * Generates a realistic procedural wispy cloud equirectangular canvas
 */
export function createCloudCanvas(width = 1024, height = 512) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, width, height)

  for (let i = 0; i < 240; i++) {
    const cx = ((i * 421 + 73) % width)
    const cy = 48 + ((i * 257 + 19) % (height - 96))
    const rx = 24 + ((i * 37) % 68)
    const ry = 8 + ((i * 23) % 24)
    const alpha = 0.08 + ((i * 17) % 18) * 0.01

    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(((i * 29) % 360) * DEG_TO_RAD * 0.2)
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, rx)
    grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`)
    grad.addColorStop(0.55, `rgba(245, 250, 255, ${alpha * 0.5})`)
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = grad
    ctx.scale(1, ry / rx)
    ctx.beginPath()
    ctx.arc(0, 0, rx, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  return canvas
}

/**
 * Generates a continuous world-space procedural satellite-style fallback tile for (z, x, y)
 * so zooming into India / Tamil Nadu / Madurai remains seamless without tile seams even offline.
 */
export function createFallbackSatelliteTileCanvas(z, x, y, size = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const lonW = tileXToLon(x, z)
  const lonE = tileXToLon(x + 1, z)
  const latN = tileYToLat(y, z)
  const latS = tileYToLat(y + 1, z)

  const lonToPx = (lon) => ((lon - lonW) / (lonE - lonW)) * size
  const latToPx = (lat) => latToMercatorYFraction(lat, y, z) * size

  const centerLon = (lonW + lonE) / 2
  const centerLat = (latN + latS) / 2
  const nearMadurai =
    Math.abs(centerLon - MADURAI_COORDS.lon) < 0.85 &&
    Math.abs(centerLat - MADURAI_COORDS.lat) < 0.85

  if (z >= 10 && nearMadurai) {
    // Fast inland Madurai terrain (Madurai 3x3/5x5 footprint is entirely inland)
    ctx.fillStyle = '#364d2b'
    ctx.fillRect(0, 0, size, size)

    const stepDeg = 0.008
    const minLon = Math.floor(lonW / stepDeg) * stepDeg
    const minLat = Math.floor(latS / stepDeg) * stepDeg
    for (let glat = minLat; glat <= latN + stepDeg; glat += stepDeg) {
      for (let glon = minLon; glon <= lonE + stepDeg; glon += stepDeg) {
        const h = Math.sin(glat * 129.898 + glon * 782.33) * 43758.5453
        const seed = h - Math.floor(h)
        const px = lonToPx(glon)
        const py = latToPx(glat)
        const pw = Math.abs(lonToPx(glon + stepDeg) - px) + 1
        const ph = Math.abs(latToPx(glat - stepDeg) - py) + 1
        ctx.fillStyle =
          seed > 0.68
            ? 'rgba(84, 108, 56, 0.45)'
            : seed > 0.34
              ? 'rgba(64, 86, 46, 0.38)'
              : 'rgba(46, 68, 36, 0.36)'
        ctx.fillRect(px, py, pw, ph)
      }
    }

    // Vaigai River winding across Madurai
    ctx.beginPath()
    ctx.strokeStyle = '#1b4b6b'
    ctx.lineWidth = z >= 14 ? 9 : 3.5
    ctx.lineCap = 'round'
    const r0 = [lonToPx(77.96), latToPx(9.995)]
    const r1 = [lonToPx(78.08), latToPx(9.942)]
    const r2 = [lonToPx(78.13), latToPx(9.927)]
    const r3 = [lonToPx(78.24), latToPx(9.885)]
    ctx.moveTo(r0[0], r0[1])
    ctx.quadraticCurveTo(r1[0], r1[1], r2[0], r2[1])
    ctx.lineTo(r3[0], r3[1])
    ctx.stroke()

    // Urban center & concentric Madurai road network (no hard square clip)
    const mX = lonToPx(MADURAI_COORDS.lon)
    const mY = latToPx(MADURAI_COORDS.lat)
    const urbanR = Math.abs(lonToPx(MADURAI_COORDS.lon + 0.055) - mX)

    if (mX > -urbanR && mX < size + urbanR && mY > -urbanR && mY < size + urbanR) {
      const urbanGrad = ctx.createRadialGradient(mX, mY, urbanR * 0.04, mX, mY, urbanR)
      urbanGrad.addColorStop(0, 'rgba(196, 174, 146, 0.85)')
      urbanGrad.addColorStop(0.5, 'rgba(148, 134, 112, 0.55)')
      urbanGrad.addColorStop(1, 'rgba(54, 77, 43, 0)')
      ctx.fillStyle = urbanGrad
      ctx.beginPath()
      ctx.arc(mX, mY, urbanR, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.beginPath()
      ctx.arc(mX, mY, urbanR * 0.82, 0, Math.PI * 2)
      ctx.clip()

      ctx.strokeStyle = 'rgba(236, 220, 192, 0.35)'
      ctx.lineWidth = 1.1
      for (let g = -5; g <= 5; g++) {
        const offset = urbanR * 0.14 * g
        ctx.beginPath()
        ctx.moveTo(mX - urbanR, mY + offset)
        ctx.lineTo(mX + urbanR, mY + offset)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(mX + offset, mY - urbanR)
        ctx.lineTo(mX + offset, mY + urbanR)
        ctx.stroke()
      }

      ctx.strokeStyle = 'rgba(255, 224, 170, 0.45)'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.arc(mX, mY, urbanR * 0.48, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
    }
  } else {
    ctx.fillStyle = '#0c2c58'
    ctx.fillRect(0, 0, size, size)

    for (const poly of FALLBACK_LANDMASSES) {
      ctx.beginPath()
      poly.forEach(([lon, lat], idx) => {
        const px = lonToPx(lon)
        const py = latToPx(lat)
        if (idx === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      })
      ctx.closePath()
      ctx.fillStyle = '#42643a'
      ctx.fill()
      ctx.strokeStyle = 'rgba(56, 152, 186, 0.38)'
      ctx.lineWidth = 2.5
      ctx.stroke()
    }
  }

  return canvas
}

/**
 * Builds 8 reusable edge-feather alphaMap textures keyed by "dxSign,dySign"
 * (e.g. "-1,0" left edge, "1,1" bottom-right corner) so higher-zoom tile patches
 * blend smoothly into lower-zoom layers with zero hard square seams.
 */
export function createEdgeFeatherAlphaMaps(size = 64) {
  const maps = new Map()
  for (let sy = -1; sy <= 1; sy++) {
    for (let sx = -1; sx <= 1; sx++) {
      if (sx === 0 && sy === 0) continue
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      const imgData = ctx.createImageData(size, size)
      const data = imgData.data

      for (let py = 0; py < size; py++) {
        const ny = py / (size - 1)
        const ay = sy === -1 ? ny : sy === 1 ? 1 - ny : 1
        for (let px = 0; px < size; px++) {
          const nx = px / (size - 1)
          const ax = sx === -1 ? nx : sx === 1 ? 1 - nx : 1
          const alpha = Math.round(Math.min(ax, ay) * 255)
          const idx = (py * size + px) * 4
          data[idx] = alpha
          data[idx + 1] = alpha
          data[idx + 2] = alpha
          data[idx + 3] = 255
        }
      }
      ctx.putImageData(imgData, 0, 0)
      const tex = new THREE.CanvasTexture(canvas)
      tex.wrapS = THREE.ClampToEdgeWrapping
      tex.wrapT = THREE.ClampToEdgeWrapping
      maps.set(`${sx},${sy}`, tex)
    }
  }
  return maps
}

/**
 * Creates a glowing 3D boundary LineLoop / Line from [lon, lat] coordinates
 */
export function createBoundaryLine(coords, radius, colorHex, opacity = 0, renderOrder = 20) {
  const points = coords.map(([lon, lat]) => latLonToVec3(lat, lon, radius))
  const geometry = new THREE.BufferGeometry().setFromPoints(points)
  const material = new THREE.LineBasicMaterial({
    color: new THREE.Color(colorHex),
    transparent: true,
    opacity,
    depthWrite: false,
    depthTest: true,
  })
  const line = new THREE.LineLoop(geometry, material)
  line.renderOrder = renderOrder
  return line
}

/**
 * Creates a prominent, sharp, and thick geographical boundary with:
 * - Primary stroke: Deep Orange #C94B00
 * - Secondary under-contrast: Dark Amber #B87500
 * - Highlight accent: Golden Orange #FF8C00
 */
export function createThickBoundary({
  coords,
  radius,
  primaryColor = '#C94B00',
  secondaryColor = '#B87500',
  accentColor = '#FF8C00',
  renderOrder = 25,
  width = 1920,
  height = 1080,
  isCompact = false,
}) {
  const group = new THREE.Group()

  // Ensure closed loop
  const closedCoords = [...coords]
  if (
    coords.length > 0 &&
    (coords[0][0] !== coords[coords.length - 1][0] ||
      coords[0][1] !== coords[coords.length - 1][1])
  ) {
    closedCoords.push(coords[0])
  }

  // 1. Dark Amber secondary / under-contrast stroke
  const underPositions = []
  closedCoords.forEach(([lon, lat]) => {
    const v = latLonToVec3(lat, lon, radius - 0.02)
    underPositions.push(v.x, v.y, v.z)
  })
  const underGeo = new LineGeometry()
  underGeo.setPositions(underPositions)
  const underMat = new LineMaterial({
    color: new THREE.Color(secondaryColor),
    linewidth: isCompact ? 3.6 : 4.8,
    transparent: true,
    opacity: 0,
    depthTest: true,
    depthWrite: false,
  })
  underMat.resolution.set(width, height)
  const underLine = new Line2(underGeo, underMat)
  underLine.renderOrder = renderOrder
  group.add(underLine)

  // 2. Primary Deep Orange #C94B00 prominent stroke
  const mainPositions = []
  closedCoords.forEach(([lon, lat]) => {
    const v = latLonToVec3(lat, lon, radius)
    mainPositions.push(v.x, v.y, v.z)
  })
  const mainGeo = new LineGeometry()
  mainGeo.setPositions(mainPositions)
  const mainMat = new LineMaterial({
    color: new THREE.Color(primaryColor),
    linewidth: isCompact ? 2.4 : 3.2,
    transparent: true,
    opacity: 0,
    depthTest: true,
    depthWrite: false,
  })
  mainMat.resolution.set(width, height)
  const mainLine = new Line2(mainGeo, mainMat)
  mainLine.renderOrder = renderOrder + 1
  group.add(mainLine)

  // 3. Golden Orange #FF8C00 subtle highlight accent
  const accentPositions = []
  closedCoords.forEach(([lon, lat]) => {
    const v = latLonToVec3(lat, lon, radius + 0.02)
    accentPositions.push(v.x, v.y, v.z)
  })
  const accentGeo = new LineGeometry()
  accentGeo.setPositions(accentPositions)
  const accentMat = new LineMaterial({
    color: new THREE.Color(accentColor),
    linewidth: isCompact ? 1.0 : 1.4,
    transparent: true,
    opacity: 0,
    depthTest: true,
    depthWrite: false,
  })
  accentMat.resolution.set(width, height)
  const accentLine = new Line2(accentGeo, accentMat)
  accentLine.renderOrder = renderOrder + 2
  group.add(accentLine)

  group.visible = false

  const setOpacity = (val) => {
    const clamped = Math.max(0, Math.min(1, val))
    mainMat.opacity = clamped * 0.98
    underMat.opacity = clamped * 0.70
    accentMat.opacity = clamped * 0.50
    group.visible = clamped > 0.005
  }

  const dispose = () => {
    underGeo.dispose()
    underMat.dispose()
    mainGeo.dispose()
    mainMat.dispose()
    accentGeo.dispose()
    accentMat.dispose()
  }

  return {
    group,
    materials: [underMat, mainMat, accentMat],
    setOpacity,
    dispose,
  }
}
