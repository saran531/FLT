import * as THREE from 'three'
import {
  C,
  clamp01,
  damp,
  smoothstep,
  createParticleField,
  createSphereDots,
  createGlowSprite,
  createOrbitRing,
  createWireMesh,
  createEnergyStream,
  disposeTree,
} from './shared.js'

const RADIUS = 2.05

/** Hub coordinates (lat, lon) — global network anchored around Madurai. */
const HUBS = [
  { lat: 9.93, lon: 78.12, primary: true },
  { lat: 3.14, lon: 101.69, primary: true },
  { lat: 1.35, lon: 103.82, primary: false },
  { lat: 25.2, lon: 55.27, primary: false },
  { lat: 51.51, lon: -0.13, primary: false },
  { lat: 40.71, lon: -74.01, primary: false },
  { lat: 35.68, lon: 139.69, primary: false },
  { lat: -33.87, lon: 151.21, primary: false },
  { lat: -23.55, lon: -46.63, primary: false },
]

const ARCS = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 2],
  [1, 6],
  [3, 4],
  [4, 5],
  [1, 7],
  [1, 8],
]

const BEAT_TARGETS = [
  { x: 3.55, y: 0.12, z: -0.2, s: 1.0, mx: 0, my: 1.05, mz: -3.3, ms: 0.62 }, // hero
  { x: -3.3, y: 0.0, z: -2.2, s: 0.9, mx: 0, my: 0.2, mz: -3.4, ms: 0.6 }, // partner (light)
  { x: 2.5, y: 0.1, z: -1.5, s: 1.16, mx: 0, my: 0.4, mz: -2.7, ms: 0.78 }, // story (dark)
  { x: 0.0, y: 0.2, z: -2.4, s: 0.92, mx: 0, my: 0.2, mz: -3.4, ms: 0.6 }, // vision & mission (light)
  { x: 2.5, y: 0.0, z: -1.7, s: 1.05, mx: 0, my: 0.2, mz: -2.8, ms: 0.76 }, // values (dark)
  { x: -2.9, y: 0.2, z: -2.3, s: 0.9, mx: 0, my: 0.2, mz: -3.4, ms: 0.6 }, // philosophy (light)
  { x: 3.0, y: 0.0, z: -2.3, s: 0.9, mx: 0, my: 0.2, mz: -3.4, ms: 0.6 }, // founder (light)
  { x: -2.9, y: 0.0, z: -2.3, s: 0.9, mx: 0, my: 0.2, mz: -3.4, ms: 0.6 }, // commitment (light)
  { x: 3.2, y: 0.0, z: -0.9, s: 1.04, mx: 0, my: 0.9, mz: -2.8, ms: 0.78 }, // final CTA (dark)
]

function latLonToVec3(latDeg, lonDeg, radius) {
  const phi = ((90 - latDeg) * Math.PI) / 180
  const theta = ((lonDeg + 180) * Math.PI) / 180
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

/**
 * ABOUT – "The Origin".
 * A large procedural digital globe wrapped in a golden wireframe cage and
 * stardust, with network hubs and arcs that progressively emerge as the user
 * scrolls. Foreground dust, rings and camera drift create layered depth.
 */
export function create(api, _config, group) {
  const glowTex = api.textures.glow
  const compact = api.settings.compact

  const globeRoot = new THREE.Group()
  group.add(globeRoot)

  // Atmosphere halos (behind globe) + soft rim bloom
  const haloBack = createGlowSprite(glowTex, { color: C.orange, size: 8.4, opacity: 0.34 })
  haloBack.position.z = -0.65
  globeRoot.add(haloBack)
  const haloGold = createGlowSprite(glowTex, { color: C.gold, size: 5.2, opacity: 0.2 })
  haloGold.position.z = -0.5
  globeRoot.add(haloGold)

  const globeSpin = new THREE.Group()
  globeSpin.rotation.y = -2.55
  globeSpin.rotation.x = 0.2
  globeRoot.add(globeSpin)

  // Dark obsidian globe body (depth-tested so back-facing dots/arcs hide)
  const bodyMat = new THREE.MeshBasicMaterial({
    color: 0x1d1108,
    transparent: true,
    opacity: 0.9,
  })
  const body = new THREE.Mesh(new THREE.SphereGeometry(RADIUS, 32, 22), bodyMat)
  globeSpin.add(body)

  // Holographic lat/long wire cage
  const cage = createWireMesh(new THREE.SphereGeometry(RADIUS * 1.014, 22, 14), C.amber, 0.15, { additive: true })
  globeSpin.add(cage)

  // Golden stardust continents
  const dots = createSphereDots({
    count: compact ? 240 : 560,
    radius: RADIUS * 1.022,
    colorA: C.gold,
    colorB: C.pale,
    size: 34,
    opacity: 0.9,
    seed: 17,
    jitter: 0.012,
  })
  globeSpin.add(dots.points)

  // Soft rim bloom in front (additive, never hides content)
  const rim = createGlowSprite(glowTex, { color: C.amber, size: 6.3, opacity: 0.11, depthTest: false })
  rim.renderOrder = 2
  globeRoot.add(rim)

  // Network hubs on the surface
  const hubVecs = HUBS.map((h) => latLonToVec3(h.lat, h.lon, RADIUS * 1.03))
  const hubSprites = HUBS.map((h, i) => {
    const sprite = createGlowSprite(glowTex, {
      color: h.primary ? C.gold : C.pale,
      size: h.primary ? 0.72 : 0.52,
      opacity: 0.9,
    })
    sprite.position.copy(hubVecs[i])
    globeSpin.add(sprite)
    return { sprite, baseSize: h.primary ? 0.72 : 0.52, phase: i * 1.31, primary: h.primary }
  })

  // Network arcs with golden pulses
  const arcs = ARCS.map(([a, b], i) => {
    const start = hubVecs[a].clone()
    const end = hubVecs[b].clone()
    const dist = start.distanceTo(end)
    const mid = start
      .clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(RADIUS + 0.28 + dist * 0.26)
    const stream = createEnergyStream({
      glowTex,
      points: [start, mid, end],
      color: i % 3 === 0 ? C.gold : i % 3 === 1 ? C.amber : C.orange,
      radius: 0.016,
      opacity: 0.55,
      comets: i < 4 ? 2 : 1,
      cometColor: C.pale,
      cometSize: 0.4,
      speed: 0.13 + (i % 4) * 0.022,
      tubularSegments: 26,
      radialSegments: 4,
    })
    globeSpin.add(stream.group)
    stream.setIntensity(0)
    return { stream, threshold: 0.04 + i * 0.07 }
  })

  // Orbiting holographic rings (outside the spin so they precess independently)
  const ringA = createOrbitRing({ radius: 2.86, tube: 0.013, color: C.gold, opacity: 0.42 })
  ringA.rotation.set(1.22, 0.25, 0.1)
  globeRoot.add(ringA)
  const ringB = createOrbitRing({ radius: 3.5, tube: 0.01, color: C.orange, opacity: 0.3 })
  ringB.rotation.set(1.48, -0.32, 0.4)
  globeRoot.add(ringB)
  const ringC = createOrbitRing({ radius: 4.1, tube: 0.008, color: C.amber, opacity: 0.22 })
  ringC.rotation.set(0.7, 0.6, 0.2)
  globeRoot.add(ringC)

  // Foreground / background dust for depth layering
  const dust = createParticleField({
    count: api.settings.lowPower ? 45 : compact ? 70 : 130,
    seed: 67,
    opacity: 0.62,
    colorA: C.gold,
    colorB: C.orange,
    bounds: { x: 13.5, y: 8, zMin: -11, zMax: 2.2 },
  })
  group.add(dust.points)

  const pos = { x: 3.55, y: 0.12, z: -0.2, s: 1.0 }
  let introScale = 0.76
  let spinY = -2.55
  let lastScroll = 0

  function update(f) {
    introScale = damp(introScale, 1, 2.0, f.dt)
    const velBoost = Math.min(1, Math.abs(f.scrollVel) / 1800)

    /* Focal framing per beat */
    const beat = f.beat >= 0 ? Math.min(BEAT_TARGETS.length - 1, f.beat) : 0
    const progress = f.beat >= 0 ? f.beatProgress : clamp01(f.scrollProgress * 4)
    const t = BEAT_TARGETS[beat]
    const drift = (progress - 0.5) * 0.6
    const tx = compact ? t.mx : t.x + drift
    const ty = compact ? t.my : t.y - drift * 0.4
    const tz = compact ? t.mz : t.z
    const ts = compact ? t.ms : t.s

    pos.x = damp(pos.x, tx, 1.9, f.dt)
    pos.y = damp(pos.y, ty, 1.9, f.dt)
    pos.z = damp(pos.z, tz, 1.9, f.dt)
    pos.s = damp(pos.s, ts, 2.0, f.dt)

    globeRoot.position.set(
      pos.x + f.pointerX * 0.26,
      pos.y - f.pointerY * 0.2 + Math.sin(f.t * 0.5) * 0.08,
      pos.z,
    )
    const scale = pos.s * introScale
    globeRoot.scale.setScalar(scale)

    /* Globe rotation driven by time, scroll & pointer */
    const dScroll = f.scrollProgress - lastScroll
    lastScroll = f.scrollProgress
    spinY += f.dt * 0.075 + dScroll * 4.2
    globeSpin.rotation.y = spinY + f.pointerX * 0.22
    globeSpin.rotation.x = 0.2 + f.pointerY * 0.14

    /* Progressive arc + hub activation */
    const reveal = smoothstep(0, 0.95, 0.16 + f.scrollProgress * 1.05)
    dots.update(f.t, f.pixelRatio, 0.86 + 0.06 * Math.sin(f.t * 1.2))
    cage.material.opacity = 0.12 + 0.07 * reveal
    for (let i = 0; i < arcs.length; i++) {
      const a = arcs[i]
      const k = smoothstep(a.threshold - 0.09, a.threshold + 0.1, reveal)
      a.stream.update(f.t, k, 1 + velBoost * 0.6)
    }
    for (let i = 0; i < hubSprites.length; i++) {
      const h = hubSprites[i]
      const pulse = 0.86 + 0.14 * Math.sin(f.t * 2.0 + h.phase)
      h.sprite.scale.setScalar(h.baseSize * pulse)
      h.sprite.material.opacity = (h.primary ? 0.95 : 0.7) * (0.55 + 0.45 * smoothstep(0.02 + i * 0.035, 0.22 + i * 0.035, reveal))
    }

    /* Rings & atmosphere */
    ringA.rotation.z += f.dt * (0.14 + velBoost * 0.25)
    ringB.rotation.z -= f.dt * (0.1 + velBoost * 0.2)
    ringC.rotation.z += f.dt * 0.07
    const breathe = 0.92 + 0.08 * Math.sin(f.t * 1.3)
    haloBack.scale.setScalar(8.4 * breathe)
    haloBack.material.opacity = 0.28 + 0.08 * reveal
    rim.material.opacity = 0.09 + 0.05 * reveal

    /* Dust */
    dust.update(f.t, f.pixelRatio, 0.82 + velBoost * 0.18)
    dust.points.rotation.y = f.t * 0.011 + f.scrollProgress * 0.7 + f.pointerX * 0.05
    dust.points.rotation.x = f.pointerY * 0.03

    api.cameraSet(
      f.pointerX * 0.7 + Math.sin(f.scrollProgress * 3.1) * 0.4,
      0.28 + f.pointerY * 0.4,
      (compact ? 12.9 : 11.0) - f.scrollProgress * 0.6,
      pos.x * 0.15,
      pos.y * 0.13,
      0,
      2.0,
    )
  }

  return {
    update,
    dispose() {
      disposeTree(group)
    },
  }
}
