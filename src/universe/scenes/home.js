import * as THREE from 'three'
import {
  C,
  clamp01,
  damp,
  lerp,
  smoothstep,
  easeOutCubic,
  makeRng,
  createParticleField,
  createSphereDots,
  createGlowSprite,
  createOrbitRing,
  disposeTree,
} from './shared.js'

/* ==========================================================================
   HOME — FaithandLifeTech Solar System
   A genuinely three-dimensional system: one emissive Sun, eight textured
   planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune) on
   independent orbits with axial rotation, moons, Saturn's rings, an asteroid
   belt, an Earth satellite, a deep star field and nebula clouds. The fixed WebGL stage sits
   behind the page, so the existing hero copy, CTAs and navigation stay fully
   readable and interactive.

   Everything here is procedural (canvas textures, low-poly geometry) and owned
   by this scene so route changes release it deterministically.
   ========================================================================== */

const SUN_RADIUS = 0.95
const AWAKEN_DURATION = 3.4
const ORBIT_COUNT = 10

/* --------------------------------------------------------------------------
   Planet identities — the eight solar-system worlds, deliberately different
   sizes, surfaces, speeds, tilts and colours so no two read as the same object.
   -------------------------------------------------------------------------- */
const PLANET_DEFS = [
  {
    id: 'mercury',
    orbit: 1.55,
    radius: 0.086,
    speed: 0.26,
    spin: 0.14,
    phase: 0.4,
    inclineX: 0.055,
    inclineZ: -0.03,
    tilt: 0.04,
    type: 'rock',
    base: '#7d766e',
    accent: '#b3a99b',
    dark: '#3f3a35',
    atmosphere: 0x8a8178,
    atmo: 0.05,
    glow: 0x8a8178,
    roughness: 0.98,
    metalness: 0.02,
    moons: 0,
    seed: 11,
  },
  {
    id: 'venus',
    orbit: 2.02,
    radius: 0.152,
    speed: 0.19,
    spin: -0.06,
    phase: 2.1,
    inclineX: -0.04,
    inclineZ: 0.025,
    tilt: 0.12,
    type: 'bands',
    base: '#c79a4e',
    accent: '#f3d9a0',
    dark: '#8f6a2e',
    atmosphere: 0xffd58a,
    atmo: 0.55,
    glow: 0xffc46a,
    roughness: 0.96,
    metalness: 0.0,
    moons: 0,
    seed: 23,
    bandFreq: 5,
    bandSoft: true,
  },
  {
    id: 'earth',
    orbit: 2.62,
    radius: 0.192,
    speed: 0.145,
    spin: 0.38,
    phase: 4.0,
    inclineX: 0.02,
    inclineZ: -0.045,
    tilt: 0.16,
    type: 'terra',
    base: '#1c4c68',
    accent: '#4f8a5a',
    dark: '#0d2b3d',
    atmosphere: 0x5fc8ff,
    atmo: 0.5,
    glow: 0x4fa8d8,
    roughness: 0.82,
    metalness: 0.0,
    moons: 1,
    seed: 31,
    clouds: true,
  },
  {
    id: 'mars',
    orbit: 3.22,
    radius: 0.118,
    speed: 0.115,
    spin: 0.34,
    phase: 5.25,
    inclineX: -0.075,
    inclineZ: 0.02,
    tilt: 0.12,
    type: 'rock',
    base: '#a84a2c',
    accent: '#e08a58',
    dark: '#4a1e12',
    atmosphere: 0xff8a55,
    atmo: 0.2,
    glow: 0xff7a3a,
    roughness: 0.95,
    metalness: 0.01,
    moons: 2,
    seed: 43,
  },
  {
    id: 'jupiter',
    orbit: 4.35,
    radius: 0.43,
    speed: 0.085,
    spin: 0.56,
    phase: 1.1,
    inclineX: 0.03,
    inclineZ: 0.03,
    tilt: 0.08,
    type: 'bands',
    base: '#b07a4a',
    accent: '#f2d3a4',
    dark: '#6e4426',
    atmosphere: 0xffc27a,
    atmo: 0.3,
    glow: 0xffb347,
    roughness: 1.0,
    metalness: 0.0,
    moons: 4,
    seed: 57,
    greatSpot: true,
    bandFreq: 11,
  },
  {
    id: 'saturn',
    orbit: 5.18,
    radius: 0.365,
    speed: 0.065,
    spin: 0.48,
    phase: 3.3,
    inclineX: -0.03,
    inclineZ: -0.05,
    tilt: 0.42,
    type: 'bands',
    base: '#c9a769',
    accent: '#ffefc4',
    dark: '#7c6038',
    atmosphere: 0xffe0a0,
    atmo: 0.28,
    glow: 0xffd76a,
    roughness: 1.0,
    metalness: 0.0,
    moons: 3,
    seed: 67,
    ring: true,
    bandFreq: 7,
    bandSoft: true,
  },
  {
    id: 'uranus',
    orbit: 5.88,
    radius: 0.255,
    speed: 0.048,
    spin: -0.32,
    phase: 5.8,
    inclineX: 0.06,
    inclineZ: 0.03,
    tilt: 1.7,
    type: 'ice',
    base: '#7ad6e6',
    accent: '#d6fbff',
    dark: '#4598ad',
    atmosphere: 0xaef0f6,
    atmo: 0.36,
    glow: 0x86e8f2,
    roughness: 0.7,
    metalness: 0.0,
    moons: 1,
    seed: 79,
    ring: true,
    ringFaint: true,
    iceBands: true,
    bandFreq: 4,
  },
  {
    id: 'neptune',
    orbit: 6.5,
    radius: 0.245,
    speed: 0.038,
    spin: 0.3,
    phase: 2.6,
    inclineX: -0.045,
    inclineZ: -0.02,
    tilt: 0.3,
    type: 'ice',
    base: '#3363cc',
    accent: '#8ab4f5',
    dark: '#1a3485',
    atmosphere: 0x6a9bff,
    atmo: 0.38,
    glow: 0x4f7cf0,
    roughness: 0.72,
    metalness: 0.0,
    moons: 1,
    seed: 91,
    iceBands: true,
    bandFreq: 6,
  },
]

/* --------------------------------------------------------------------------
   Camera keyframes. index 0 = hero, 4 = Why (dark), 9 = final CTA (dark).
   Desktop composition keeps the Sun on the right of the hero, behind the
   existing floating visual; the other keys orbit / pull through the system.
   -------------------------------------------------------------------------- */
const CAM_KEYS = [
  { p: [0.2, 2.6, 15.2], t: [-5.9, 0.15, 0] }, // hero — Sun on the right
  { p: [-0.6, 2.4, 14.0], t: [-3.7, 0.2, 0] }, // introduction
  { p: [1.0, 2.0, 12.8], t: [-2.2, 0.15, 0] }, // services
  { p: [2.2, 1.6, 11.4], t: [-1.0, 0.1, 0] }, // who we empower
  { p: [0.0, 5.4, 9.6], t: [-2.6, 0.0, 0] }, // why — elevated system view
  { p: [-1.8, 3.2, 10.4], t: [-1.2, 0.0, 0] }, // approach
  { p: [-3.2, 2.0, 11.6], t: [0.4, 0.0, 0] }, // our work
  { p: [-2.4, 2.6, 13.0], t: [-0.8, 0.0, 0] }, // training
  { p: [-1.2, 3.4, 14.2], t: [-1.8, 0.0, 0] }, // resources
  { p: [0.0, 7.4, 13.4], t: [-0.5, -0.95, 0] }, // final CTA — wide system, Sun lifted clear of the footer
]

const CAM_KEYS_COMPACT = [
  { p: [0.0, 4.4, 21.0], t: [0.0, 0.4, 0] },
  { p: [0.0, 3.9, 20.0], t: [0.0, 0.3, 0] },
  { p: [0.0, 3.4, 19.5], t: [0.0, 0.2, 0] },
  { p: [0.0, 2.9, 19.0], t: [0.0, 0.1, 0] },
  { p: [0.0, 6.4, 16.5], t: [0.0, 0.0, 0] },
  { p: [0.0, 5.0, 17.5], t: [0.0, 0.0, 0] },
  { p: [0.0, 4.0, 18.5], t: [0.0, 0.0, 0] },
  { p: [0.0, 4.4, 19.5], t: [0.0, 0.0, 0] },
  { p: [0.0, 5.2, 20.5], t: [0.0, 0.0, 0] },
  { p: [0.0, 9.0, 22.0], t: [0.0, -1.4, 0] },
]

/* On desktop the hero is a two-column layout: the current illustration sits
   on the right, so the Sun is framed in the gap between the copy and the
   portrait instead of hiding behind it. */
const CAM_KEYS_WIDE = CAM_KEYS.map((key) => ({ p: [...key.p], t: [...key.t] }))
CAM_KEYS_WIDE[0] = { p: [0.2, 2.6, 15.2], t: [0.35, 0.15, 0] }

/* --------------------------------------------------------------------------
   Small colour helpers for canvas painting
   -------------------------------------------------------------------------- */
function parseHex(hex) {
  const v = typeof hex === 'number' ? hex : parseInt(String(hex).replace('#', ''), 16)
  return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 }
}

function mixRgb(a, b, t) {
  const A = parseHex(a)
  const B = parseHex(b)
  const k = clamp01(t)
  return {
    r: Math.round(A.r + (B.r - A.r) * k),
    g: Math.round(A.g + (B.g - A.g) * k),
    b: Math.round(A.b + (B.b - A.b) * k),
  }
}

function mixHex(a, b, t) {
  const c = mixRgb(a, b, t)
  return `rgb(${c.r},${c.g},${c.b})`
}

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return { canvas, ctx: canvas.getContext('2d') }
}

function toTexture(canvas, { srgb = true, wrapS = THREE.RepeatWrapping, wrapT = THREE.ClampToEdgeWrapping } = {}) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.wrapS = wrapS
  tex.wrapT = wrapT
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = true
  tex.anisotropy = 4
  return tex
}

function blob(ctx, w, x, y, rx, ry, color, alpha, rotation = 0) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath()
    ctx.ellipse(x + i * w, y, rx, ry, rotation, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function crater(ctx, w, x, y, r) {
  ctx.save()
  ctx.globalAlpha = 0.26
  ctx.fillStyle = '#24140d'
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath()
    ctx.arc(x + i * w, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 0.2
  ctx.strokeStyle = '#f2c795'
  ctx.lineWidth = Math.max(1, r * 0.16)
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath()
    ctx.arc(x + i * w, y, r * 0.92, Math.PI * 0.85, Math.PI * 1.85)
    ctx.stroke()
  }
  ctx.restore()
}

function softCloud(ctx, w, x, y, r, alpha, stretch = 1.8) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
  grad.addColorStop(0, `rgba(255,255,255,${alpha})`)
  grad.addColorStop(0.55, `rgba(255,255,255,${alpha * 0.32})`)
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(stretch, 0.58)
  ctx.fillStyle = grad
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath()
    ctx.arc(i * (w / stretch), 0, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawRock(ctx, w, h, def, rnd) {
  ctx.fillStyle = def.base
  ctx.fillRect(0, 0, w, h)

  for (let i = 0; i < 130; i++) {
    const color = i % 3 === 0 ? def.accent : i % 3 === 1 ? def.dark : mixHex(def.base, def.accent, rnd())
    blob(
      ctx,
      w,
      rnd() * w,
      rnd() * h,
      2 + rnd() * (w * 0.055),
      2 + rnd() * (h * 0.09),
      color,
      0.05 + rnd() * 0.16,
      rnd() * Math.PI,
    )
  }

  for (let i = 0; i < 34; i++) {
    crater(ctx, w, rnd() * w, h * 0.08 + rnd() * h * 0.84, 1.4 + rnd() * (w * 0.022))
  }

  // Slightly darker poles read as depth and hide the texture seam.
  const pole = ctx.createLinearGradient(0, 0, 0, h)
  pole.addColorStop(0, 'rgba(12,7,5,0.5)')
  pole.addColorStop(0.14, 'rgba(12,7,5,0)')
  pole.addColorStop(0.86, 'rgba(12,7,5,0)')
  pole.addColorStop(1, 'rgba(12,7,5,0.5)')
  ctx.fillStyle = pole
  ctx.fillRect(0, 0, w, h)
}

function drawBands(ctx, w, h, def, rnd) {
  const freq = def.bandFreq || 8
  const shift = (def.seed || 1) * 0.37
  const soft = def.bandSoft ? 0.68 : 1
  const waveMix = def.bandSoft ? 0.5 : 1
  for (let y = 0; y < h; y++) {
    const t = y / h
    const wave =
      Math.sin(t * Math.PI * 2 * freq + Math.sin(t * Math.PI * 2 * 3 + shift) * 1.7) * 0.5 +
      Math.sin(t * Math.PI * 2 * (freq * 2.4) + 1.4 + shift) * 0.22
    const k = clamp01(0.5 + wave * 0.5 * waveMix)
    const accent = soft < 1 ? mixHex(def.base, def.accent, 0.55) : def.accent
    const col = k > 0.72 ? mixHex(accent, '#fff3d6', (k - 0.72) * 2.4) : mixHex(def.base, accent, k * 0.78)
    ctx.fillStyle = col
    ctx.fillRect(0, y, w, 1)
  }

  // Turbulent streaks / storms riding the bands.
  const streaks = def.bandSoft ? 34 : 52
  for (let i = 0; i < streaks; i++) {
    const y = h * (0.12 + rnd() * 0.76)
    const color = i % 4 === 0 ? def.dark : i % 4 === 1 ? def.accent : mixHex(def.base, def.accent, rnd())
    blob(ctx, w, rnd() * w, y, w * (0.02 + rnd() * 0.09), h * (0.008 + rnd() * 0.03), color, (0.08 + rnd() * 0.18) * soft, 0)
  }

  if (def.greatSpot) {
    blob(ctx, w, w * 0.66, h * 0.6, w * 0.075, h * 0.055, def.dark, 0.55, 0)
    blob(ctx, w, w * 0.66, h * 0.6, w * 0.055, h * 0.035, def.accent, 0.35, 0)
  }

  const pole = ctx.createLinearGradient(0, 0, 0, h)
  pole.addColorStop(0, 'rgba(20,11,6,0.42)')
  pole.addColorStop(0.18, 'rgba(20,11,6,0)')
  pole.addColorStop(0.82, 'rgba(20,11,6,0)')
  pole.addColorStop(1, 'rgba(20,11,6,0.42)')
  ctx.fillStyle = pole
  ctx.fillRect(0, 0, w, h)
}

function drawTerra(ctx, w, h, def, rnd) {
  ctx.fillStyle = def.base
  ctx.fillRect(0, 0, w, h)

  for (let i = 0; i < 40; i++) {
    blob(ctx, w, rnd() * w, rnd() * h, w * (0.03 + rnd() * 0.12), h * (0.02 + rnd() * 0.12), i % 2 ? '#1d5674' : '#153f58', 0.2 + rnd() * 0.25, 0)
  }

  // Continent clusters.
  const land = ['#3c6b3d', '#557d3f', '#7d6a3c', '#2d5a3a', '#8a7446']
  for (let c = 0; c < 8; c++) {
    const cx = rnd() * w
    const cy = h * (0.18 + rnd() * 0.64)
    const spread = w * (0.045 + rnd() * 0.1)
    for (let i = 0; i < 14; i++) {
      blob(
        ctx,
        w,
        cx + (rnd() - 0.5) * spread * 2,
        cy + (rnd() - 0.5) * spread * 0.9,
        spread * (0.18 + rnd() * 0.34),
        spread * (0.12 + rnd() * 0.24),
        land[Math.floor(rnd() * land.length)],
        0.5 + rnd() * 0.35,
        rnd() * Math.PI,
      )
    }
  }

  // Warm coastal dust and polar ice.
  for (let i = 0; i < 22; i++) {
    blob(ctx, w, rnd() * w, h * (0.2 + rnd() * 0.6), w * (0.012 + rnd() * 0.03), h * (0.01 + rnd() * 0.03), '#c8b070', 0.1 + rnd() * 0.12, 0)
  }
  const cap = ctx.createLinearGradient(0, 0, 0, h)
  cap.addColorStop(0, 'rgba(238,248,255,0.95)')
  cap.addColorStop(0.09, 'rgba(238,248,255,0.5)')
  cap.addColorStop(0.16, 'rgba(238,248,255,0)')
  cap.addColorStop(0.84, 'rgba(238,248,255,0)')
  cap.addColorStop(0.92, 'rgba(238,248,255,0.5)')
  cap.addColorStop(1, 'rgba(238,248,255,0.95)')
  ctx.fillStyle = cap
  ctx.fillRect(0, 0, w, h)
}

function drawIce(ctx, w, h, def, rnd) {
  ctx.fillStyle = def.base
  ctx.fillRect(0, 0, w, h)

  for (let i = 0; i < 90; i++) {
    const color = i % 3 === 0 ? def.accent : i % 3 === 1 ? def.dark : mixHex(def.base, def.accent, rnd())
    blob(ctx, w, rnd() * w, rnd() * h, w * (0.02 + rnd() * 0.12), h * (0.008 + rnd() * 0.04), color, 0.08 + rnd() * 0.2, 0)
  }

  // Subtle latitude bands for the ice giants (Uranus / Neptune).
  if (def.iceBands) {
    const freq = def.bandFreq || 5
    const shift = (def.seed || 1) * 0.41
    for (let y = 0; y < h; y++) {
      const t = y / h
      const wave = Math.sin(t * Math.PI * 2 * freq + shift) * 0.5 + Math.sin(t * Math.PI * 2 * freq * 1.7 + 1.2) * 0.2
      ctx.fillStyle = wave > 0 ? def.accent : def.dark
      ctx.globalAlpha = Math.abs(wave) * 0.14
      ctx.fillRect(0, y, w, 1)
    }
    ctx.globalAlpha = 1
  }

  for (let i = 0; i < 18; i++) {
    let x = rnd() * w
    let y = h * (0.1 + rnd() * 0.8)
    ctx.save()
    ctx.globalAlpha = 0.16 + rnd() * 0.18
    ctx.strokeStyle = '#eafaff'
    ctx.lineWidth = 0.7 + rnd() * 1.4
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let s = 0; s < 4; s++) {
      x += (rnd() - 0.5) * w * 0.05
      y += (rnd() - 0.5) * h * 0.06
      ctx.lineTo(x, y)
    }
    ctx.stroke()
    ctx.restore()
  }
}

function createCloudCanvas(def, size) {
  const { canvas, ctx } = makeCanvas(size, size / 2)
  const w = canvas.width
  const h = canvas.height
  const rnd = makeRng(def.seed + 97)
  ctx.clearRect(0, 0, w, h)
  for (let i = 0; i < 76; i++) {
    softCloud(ctx, w, rnd() * w, h * (0.14 + rnd() * 0.72), 8 + rnd() * (w * 0.055), 0.2 + rnd() * 0.36, 1.4 + rnd() * 1.2)
  }
  return canvas
}

function createMoonCanvas(size = 128) {
  const { canvas, ctx } = makeCanvas(size, size / 2)
  const w = canvas.width
  const h = canvas.height
  const rnd = makeRng(909)
  ctx.fillStyle = '#8b867e'
  ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < 70; i++) {
    blob(ctx, w, rnd() * w, rnd() * h, w * (0.02 + rnd() * 0.07), h * (0.02 + rnd() * 0.08), i % 2 ? '#6d6861' : '#b5aea3', 0.12 + rnd() * 0.2, 0)
  }
  for (let i = 0; i < 24; i++) {
    crater(ctx, w, rnd() * w, rnd() * h, 1.5 + rnd() * (w * 0.025))
  }
  return canvas
}

function createCoronaTexture() {
  const size = 256
  const { canvas, ctx } = makeCanvas(size, size)
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.42, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 200, 110, 0)')
  g.addColorStop(0.1, 'rgba(255, 192, 96, 0.66)')
  g.addColorStop(0.18, 'rgba(255, 162, 58, 0.42)')
  g.addColorStop(0.36, 'rgba(255, 132, 28, 0.22)')
  g.addColorStop(0.62, 'rgba(255, 104, 12, 0.09)')
  g.addColorStop(1, 'rgba(255, 80, 0, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = false
  return tex
}

function createRingCanvas() {
  const w = 512
  const h = 8
  const { canvas, ctx } = makeCanvas(w, h)
  const rnd = makeRng(777)
  for (let x = 0; x < w; x++) {
    const t = x / (w - 1)
    const gap = t < 0.05 || (t > 0.43 && t < 0.48) || (t > 0.71 && t < 0.745) || t > 0.965
    const band =
      0.5 +
      0.5 * Math.sin(t * Math.PI * 2 * 18 + Math.sin(t * Math.PI * 2 * 5) * 1.3) * 0.55 +
      0.5 * Math.sin(t * Math.PI * 2 * 47 + 1.1) * 0.18
    const alpha = gap ? 0 : 0.16 + clamp01(band) * 0.68
    const col = mixRgb('#6f4f34', '#ffe6ad', 0.24 + clamp01(band) * 0.76)
    ctx.fillStyle = `rgba(${col.r},${col.g},${col.b},${alpha})`
    ctx.fillRect(x, 0, 1, h)
  }
  // A few crisp ringlets.
  for (let i = 0; i < 7; i++) {
    const x = Math.floor(rnd() * w)
    const col = mixRgb('#c79a62', '#fff3d0', rnd())
    ctx.fillStyle = `rgba(${col.r},${col.g},${col.b},${0.25 + rnd() * 0.35})`
    ctx.fillRect(x, 0, 1 + Math.floor(rnd() * 2), h)
  }
  return canvas
}

/* --------------------------------------------------------------------------
   Shaders
   -------------------------------------------------------------------------- */
const SUN_VERTEX = /* glsl */ `
  varying vec3 vPos;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  void main() {
    vPos = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const SUN_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vPos;
  varying vec3 vNormalV;
  varying vec3 vViewV;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 p = normalize(vPos);
    float t = uTime * 0.055;
    float n1 = fbm(p * 3.2 + vec3(0.0, t, 0.0));
    float n2 = fbm(p * 7.4 - vec3(t * 0.7, 0.0, t * 0.45));
    float heat = 0.48 + 0.52 * n1 + 0.2 * n2;

    vec3 deep = vec3(0.3, 0.02, 0.001);
    vec3 mid = vec3(0.92, 0.16, 0.004);
    vec3 hot = vec3(1.0, 0.38, 0.03);
    vec3 col = mix(deep, mid, smoothstep(0.16, 0.62, heat));
    col = mix(col, hot, smoothstep(0.58, 0.98, heat));
    col = mix(col, vec3(1.0, 0.72, 0.32), smoothstep(0.88, 1.16, heat) * 0.2);

    float rim = pow(1.0 - max(dot(normalize(vNormalV), normalize(vViewV)), 0.0), 2.3);
    col += vec3(1.0, 0.38, 0.03) * rim * 0.3;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const SUN_CORONA_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  void main() {
    float rim = pow(1.0 - max(dot(normalize(vNormalV), normalize(vViewV)), 0.0), 1.55);
    float alpha = rim * uOpacity;
    gl_FragColor = vec4(uColor * (0.52 + 1.15 * rim), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const ATMO_VERTEX = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vViewV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const ATMO_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormalV;
  varying vec3 vViewV;
  void main() {
    float rim = pow(1.0 - max(dot(normalize(vNormalV), normalize(vViewV)), 0.0), 2.7);
    float alpha = rim * uOpacity;
    gl_FragColor = vec4(uColor * (0.5 + 1.5 * rim), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

/* --------------------------------------------------------------------------
   Target selection helpers
   -------------------------------------------------------------------------- */
const UNSAFE_CLICK = [
  'a',
  'button',
  'input',
  'textarea',
  'select',
  'label',
  'summary',
  '[role="button"]',
  '[contenteditable="true"]',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'li',
  'blockquote',
  'figcaption',
  'span',
  'img',
  'svg',
  'video',
  'canvas',
  '[data-tilt-target]',
  '.flt-service-card',
  '.flt-empower-card',
  '.flt-why-card',
  '.flt-home-card-slot',
].join(',')

function isSafeTarget(target) {
  if (!target || target === document.body || target === document.documentElement) return true
  if (typeof target.closest !== 'function') return false
  if (target.closest(UNSAFE_CLICK)) return false
  return true
}

/* --------------------------------------------------------------------------
   Scene factory
   -------------------------------------------------------------------------- */
export function create(api, _config, group) {
  const glowTex = api.textures.glow
  const settings = api.settings
  const compact = settings.compact
  const lowPower = settings.lowPower
  const shadowsEnabled = !compact && !lowPower && api.renderer?.shadowMap?.enabled

  const ownedTextures = []
  const track = (tex) => {
    ownedTextures.push(tex)
    return tex
  }

  const coronaTex = track(createCoronaTexture())

  /* ---------------- Deep space backdrop ---------------- */
  const sceneRoot = group.parent
  if (sceneRoot) {
    sceneRoot.background = new THREE.Color(0x060403)
    sceneRoot.fog = new THREE.FogExp2(0x060403, 0.008)
  }

  /* ---------------- Star field & nebula ---------------- */
  const stars = createSphereDots({
    count: lowPower ? 260 : compact ? 460 : 900,
    radius: 36,
    jitter: 0.1,
    colorA: 0xfff3d6,
    colorB: 0xffd76a,
    size: lowPower ? 130 : 180,
    opacity: 0.95,
    seed: 5,
  })
  group.add(stars.points)

  const starsFar = createSphereDots({
    count: lowPower ? 120 : compact ? 200 : 360,
    radius: 48,
    jitter: 0.14,
    colorA: 0xcfe4ff,
    colorB: 0xffe6b0,
    size: lowPower ? 85 : 125,
    opacity: 0.72,
    seed: 19,
  })
  group.add(starsFar.points)

  const nebula = new THREE.Group()
  group.add(nebula)
  const nebulaDefs = [
    { p: [-18, 6, -27], s: [34, 20], color: C.orange, o: 0.1 },
    { p: [15, -5, -31], s: [30, 18], color: C.gold, o: 0.08 },
    { p: [4, 13, -35], s: [24, 15], color: 0x2a6a8a, o: 0.07 },
    { p: [-9, -11, -24], s: [22, 13], color: C.ember, o: 0.06 },
    { p: [22, 9, -22], s: [18, 11], color: C.amber, o: 0.05 },
  ]
  const nebulaSprites = nebulaDefs.map((def, i) => {
    const sprite = createGlowSprite(glowTex, { color: def.color, size: 1, opacity: def.o })
    sprite.position.set(def.p[0], def.p[1], def.p[2])
    sprite.scale.set(def.s[0], def.s[1], 1)
    sprite.userData.baseOpacity = def.o
    sprite.userData.phase = i * 1.7
    nebula.add(sprite)
    return sprite
  })

  const dust = createParticleField({
    count: lowPower ? 26 : compact ? 48 : 84,
    bounds: { x: 9, y: 5.5, zMin: -7, zMax: 4 },
    colorA: C.gold,
    colorB: C.orange,
    size: 20,
    opacity: 0.3,
    seed: 61,
    minSize: 0.35,
    maxSize: 1.1,
  })
  group.add(dust.points)

  /* ---------------- The Sun ---------------- */
  const sunGroup = new THREE.Group()
  group.add(sunGroup)

  const sunGeo = new THREE.SphereGeometry(
    SUN_RADIUS,
    lowPower ? 28 : compact ? 34 : 52,
    lowPower ? 20 : compact ? 24 : 36,
  )
  const sunMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: SUN_VERTEX,
    fragmentShader: SUN_FRAGMENT,
    fog: false,
  })
  const sunMesh = new THREE.Mesh(sunGeo, sunMat)
  sunMesh.castShadow = false
  sunMesh.receiveShadow = false
  sunGroup.add(sunMesh)

  const sunGlow = createGlowSprite(coronaTex, { color: 0xffd08a, size: 4.4, opacity: 0.95 })
  sunGroup.add(sunGlow)

  const sunCorona = new THREE.Mesh(
    new THREE.SphereGeometry(SUN_RADIUS * 1.1, lowPower ? 24 : 40, lowPower ? 16 : 28),
    new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xff9a30) },
        uOpacity: { value: 0.85 },
      },
      vertexShader: ATMO_VERTEX,
      fragmentShader: SUN_CORONA_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
      fog: false,
      toneMapped: true,
    }),
  )
  sunGroup.add(sunCorona)

  const sunHaze = createGlowSprite(glowTex, { color: C.orange, size: 9.4, opacity: 0.13 })
  sunGroup.add(sunHaze)
  const sunOuter = createGlowSprite(glowTex, { color: C.ember, size: 13.5, opacity: 0.055 })
  sunGroup.add(sunOuter)

  const sunRings = [
    { mesh: createOrbitRing({ radius: 1.22, tube: 0.009, color: C.gold, opacity: 0.32 }), rx: 1.2, rz: 0.2, speed: 0.14 },
    { mesh: createOrbitRing({ radius: 1.48, tube: 0.007, color: C.pale, opacity: 0.2 }), rx: -0.8, rz: 0.5, speed: -0.1 },
  ]
  sunRings.forEach((r) => {
    r.mesh.rotation.set(r.rx, 0, r.rz)
    sunGroup.add(r.mesh)
  })

  const flares = []
  for (let i = 0; i < 4; i++) {
    const sprite = createGlowSprite(glowTex, { color: i % 2 ? C.pale : C.gold, size: 0.7, opacity: 0.5 })
    sunGroup.add(sprite)
    flares.push({ sprite, phase: i * 1.57, radius: 1.06 + (i % 2) * 0.1, speed: 0.35 + i * 0.09 })
  }

  const shock = createOrbitRing({ radius: 1, tube: 0.022, color: C.pale, opacity: 0 })
  shock.rotation.x = Math.PI / 2
  sunGroup.add(shock)

  /* ---------------- Lighting ---------------- */
  const sunLight = new THREE.PointLight(0xffd2a2, 2.9, 0, 0)
  sunLight.position.set(0, 0, 0)
  sunLight.castShadow = shadowsEnabled
  if (shadowsEnabled) {
    sunLight.shadow.mapSize.set(compact ? 256 : 512, compact ? 256 : 512)
    sunLight.shadow.camera.near = 0.4
    sunLight.shadow.camera.far = 13
    sunLight.shadow.bias = -0.0008
    sunLight.shadow.normalBias = 0.02
  }
  group.add(sunLight)

  const ambient = new THREE.AmbientLight(0x4a3222, 0.72)
  group.add(ambient)
  const hemi = new THREE.HemisphereLight(0xffc06a, 0x0a1020, 0.4)
  group.add(hemi)
  const fill = new THREE.DirectionalLight(0x7a92b8, 0.45)
  fill.position.set(-6, 4, 6)
  group.add(fill)

  /* ---------------- Shared geometry / textures ---------------- */
  const planetGeo = new THREE.SphereGeometry(1, lowPower ? 24 : compact ? 30 : 44, lowPower ? 16 : compact ? 20 : 30)
  const atmoGeo = new THREE.SphereGeometry(1, lowPower ? 18 : compact ? 22 : 32, lowPower ? 12 : compact ? 16 : 22)
  const moonGeo = new THREE.SphereGeometry(1, lowPower ? 10 : 14, lowPower ? 8 : 10)

  const moonTex = track(toTexture(createMoonCanvas(lowPower ? 96 : 128)))
  const moonMatA = new THREE.MeshStandardMaterial({ map: moonTex, color: 0xd8d0c2, roughness: 1, metalness: 0 })
  const moonMatB = new THREE.MeshStandardMaterial({ map: moonTex, color: 0xa8a49c, roughness: 1, metalness: 0 })

  const ringCanvas = createRingCanvas()
  const ringTex = track(
    toTexture(ringCanvas, {
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
    }),
  )
  ringTex.generateMipmaps = false
  ringTex.minFilter = THREE.LinearFilter

  const ringGeo = new THREE.RingGeometry(1.35, 2.28, lowPower ? 48 : 96, 1)
  const ringGeoOuter = new THREE.RingGeometry(2.38, 2.68, lowPower ? 40 : 72, 1)
  const radialiseRing = (geo, inner, outer) => {
    const pos = geo.attributes.position
    const uv = geo.attributes.uv
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const r = Math.sqrt(x * x + y * y)
      uv.setXY(i, clamp01((r - inner) / (outer - inner)), 0.5)
    }
    uv.needsUpdate = true
  }
  radialiseRing(ringGeo, 1.35, 2.28)
  radialiseRing(ringGeoOuter, 2.38, 2.68)

  const ringMat = new THREE.MeshBasicMaterial({
    map: ringTex,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: true,
  })
  const ringMatOuter = new THREE.MeshBasicMaterial({
    map: ringTex,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: true,
  })
  const ringMatFaint = new THREE.MeshBasicMaterial({
    map: ringTex,
    color: 0x9fe0e8,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: true,
  })
  const ringMatFaintOuter = new THREE.MeshBasicMaterial({
    map: ringTex,
    color: 0x9fe0e8,
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: true,
  })

  /* ---------------- Planets ---------------- */
  const planets = []
  const tmpVec = new THREE.Vector3()
  const tmpVec2 = new THREE.Vector3()
  const tmpCenter = new THREE.Vector3()
  const hitPoint = new THREE.Vector3()
  const hitSphere = new THREE.Sphere()
  const sunSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), SUN_RADIUS)
  const raycaster = new THREE.Raycaster()
  const pointerNdc = new THREE.Vector2()

  PLANET_DEFS.forEach((def, index) => {
    const orbitPlane = new THREE.Group()
    orbitPlane.rotation.x = def.inclineX
    orbitPlane.rotation.z = def.inclineZ
    group.add(orbitPlane)

    const orbitRing = createOrbitRing({
      radius: def.orbit,
      tube: 0.011,
      color: index % 2 === 0 ? C.gold : C.amber,
      opacity: 0.24,
      radialSegments: 3,
      tubularSegments: lowPower ? 96 : 150,
    })
    orbitRing.rotation.x = Math.PI / 2
    orbitRing.userData.baseOpacity = 0.24
    orbitPlane.add(orbitRing)

    const pivot = new THREE.Group()
    pivot.rotation.y = def.phase
    orbitPlane.add(pivot)

    const holder = new THREE.Group()
    holder.position.x = def.orbit
    pivot.add(holder)

    const tiltGroup = new THREE.Group()
    tiltGroup.rotation.z = def.tilt
    holder.add(tiltGroup)

    /* Surface texture */
    const size = lowPower ? 256 : compact ? 320 : 512
    const { canvas, ctx } = makeCanvas(size, size / 2)
    const rnd = makeRng(def.seed)
    if (def.type === 'bands') drawBands(ctx, canvas.width, canvas.height, def, rnd)
    else if (def.type === 'terra') drawTerra(ctx, canvas.width, canvas.height, def, rnd)
    else if (def.type === 'ice') drawIce(ctx, canvas.width, canvas.height, def, rnd)
    else drawRock(ctx, canvas.width, canvas.height, def, rnd)
    const surfaceTex = track(toTexture(canvas))

    const planetMat = new THREE.MeshStandardMaterial({
      map: surfaceTex,
      roughness: def.roughness ?? 0.92,
      metalness: def.metalness ?? 0,
    })
    const planetMesh = new THREE.Mesh(planetGeo, planetMat)
    planetMesh.scale.setScalar(def.radius)
    planetMesh.castShadow = shadowsEnabled
    planetMesh.receiveShadow = shadowsEnabled
    planetMesh.rotation.y = def.phase * 0.6
    tiltGroup.add(planetMesh)

    /* Cloud shell for Earth */
    let cloudMesh = null
    if (def.clouds) {
      const cloudTex = track(toTexture(createCloudCanvas(def, lowPower ? 256 : 384)))
      const cloudMat = new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.62,
        roughness: 1,
        metalness: 0,
        depthWrite: false,
      })
      cloudMesh = new THREE.Mesh(planetGeo, cloudMat)
      cloudMesh.scale.setScalar(def.radius * 1.012)
      cloudMesh.castShadow = false
      cloudMesh.receiveShadow = false
      tiltGroup.add(cloudMesh)
    }

    /* Atmosphere rim */
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(def.atmosphere) },
        uOpacity: { value: def.atmo },
      },
      vertexShader: ATMO_VERTEX,
      fragmentShader: ATMO_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
      fog: false,
    })
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat)
    atmoMesh.scale.setScalar(def.radius * 1.055)
    tiltGroup.add(atmoMesh)

    /* Rings */
    let ringGroup = null
    if (def.ring) {
      ringGroup = new THREE.Group()
      ringGroup.rotation.x = -Math.PI / 2
      const ring = new THREE.Mesh(ringGeo, def.ringFaint ? ringMatFaint : ringMat)
      ring.scale.setScalar(def.radius)
      ringGroup.add(ring)
      const outer = new THREE.Mesh(ringGeoOuter, def.ringFaint ? ringMatFaintOuter : ringMatOuter)
      outer.scale.setScalar(def.radius)
      ringGroup.add(outer)
      tiltGroup.add(ringGroup)
    }

    /* Soft halo */
    const glow = createGlowSprite(glowTex, {
      color: def.glow,
      size: def.radius * 5.2,
      opacity: 0.18,
    })
    glow.userData.baseSize = def.radius * 5.2
    glow.userData.baseOpacity = 0.18
    holder.add(glow)

    /* Moons */
    const moonPlane = new THREE.Group()
    moonPlane.rotation.x = 0.22
    moonPlane.rotation.z = 0.08
    holder.add(moonPlane)

    const moons = []
    if (def.moons > 0) {
      const moonOrbit = def.radius * 2.1
      const moonRing = createOrbitRing({
        radius: moonOrbit,
        tube: 0.004,
        color: C.pale,
        opacity: 0.18,
        radialSegments: 3,
        tubularSegments: 48,
      })
      moonRing.rotation.x = Math.PI / 2
      moonRing.userData.baseOpacity = 0.18
      moonPlane.add(moonRing)

      for (let m = 0; m < def.moons; m++) {
        const orbitRadius = moonOrbit + m * def.radius * 0.95
        const moonPivot = new THREE.Group()
        moonPivot.rotation.y = (m * 2.4 + index * 1.1) % (Math.PI * 2)
        moonPlane.add(moonPivot)

        const moon = new THREE.Mesh(moonGeo, m % 2 ? moonMatB : moonMatA)
        const mr = def.radius * (0.16 + (m % 2) * 0.04)
        moon.scale.setScalar(mr)
        moon.position.x = orbitRadius
        moon.castShadow = shadowsEnabled
        moon.receiveShadow = shadowsEnabled
        moonPivot.add(moon)

        moons.push({
          pivot: moonPivot,
          mesh: moon,
          orbitRadius,
          speed: (0.75 + m * 0.3 + index * 0.03) * (m % 2 ? -1 : 1),
          radius: mr,
        })
      }
    }

    /* A small satellite around Earth */
    let satellite = null
    if (def.id === 'earth' && !lowPower) {
      const satPivot = new THREE.Group()
      satPivot.rotation.y = 1.2
      moonPlane.add(satPivot)
      const sat = new THREE.Group()
      sat.position.x = def.radius * 3.4
      satPivot.add(sat)

      const gold = new THREE.MeshStandardMaterial({ color: 0xffc107, roughness: 0.35, metalness: 0.7, emissive: 0x5a3200, emissiveIntensity: 0.4 })
      const panelMat = new THREE.MeshStandardMaterial({ color: 0x223a58, roughness: 0.4, metalness: 0.6, emissive: 0x0a1a2a, emissiveIntensity: 0.5 })
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.055, 0.075), gold)
      body.castShadow = shadowsEnabled
      sat.add(body)
      const panelA = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.006, 0.06), panelMat)
      panelA.position.x = 0.115
      sat.add(panelA)
      const panelB = panelA.clone()
      panelB.position.x = -0.115
      sat.add(panelB)
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.11, 4), gold)
      antenna.position.y = 0.075
      sat.add(antenna)
      const beacon = createGlowSprite(glowTex, { color: 0x8fd4ff, size: 0.16, opacity: 0.85 })
      beacon.position.y = 0.13
      sat.add(beacon)
      satellite = { pivot: satPivot, group: sat, beacon, speed: 0.55 }
    }

    const spin = def.spin ?? 0.3
    const glowBase = 0.18
    planets.push({
      index,
      def,
      orbitPlane,
      orbitRing,
      pivot,
      holder,
      tiltGroup,
      planetMesh,
      planetMat,
      cloudMesh,
      atmoMesh,
      atmoMat,
      ringGroup,
      glow,
      glowBase,
      moonPlane,
      moonRing: def.moons > 0 ? moonPlane.children[0] : null,
      moons,
      satellite,
      spin,
      reveal: 0,
      hover: 0,
      hoverTarget: 0,
      worldRadius: def.radius,
    })
  })

  /* ---------------- Asteroid belt ---------------- */
  const beltGroup = new THREE.Group()
  group.add(beltGroup)
  const beltCount = lowPower ? 36 : compact ? 68 : 132
  const beltGeo = new THREE.IcosahedronGeometry(0.028, 0)
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x9a7a5a, roughness: 1, metalness: 0.04 })
  const belt = new THREE.InstancedMesh(beltGeo, beltMat, beltCount)
  belt.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  belt.frustumCulled = false
  belt.castShadow = false
  belt.receiveShadow = false
  beltGroup.add(belt)
  const beltRocks = []
  {
    const rnd = makeRng(151)
    for (let i = 0; i < beltCount; i++) {
      beltRocks.push({
        angle: rnd() * Math.PI * 2,
        radius: 3.55 + rnd() * 0.34,
        y: (rnd() - 0.5) * 0.18,
        speed: 0.075 + rnd() * 0.045,
        scale: 0.5 + rnd() * 1.25,
        rx: rnd() * Math.PI,
        ry: rnd() * Math.PI,
        spin: (rnd() - 0.5) * 1.4,
      })
    }
  }
  const beltDust = createOrbitRing({
    radius: 3.72,
    tube: 0.016,
    color: C.amber,
    opacity: 0.1,
    radialSegments: 3,
    tubularSegments: 120,
  })
  beltDust.rotation.x = Math.PI / 2
  beltGroup.add(beltDust)
  const beltDummy = new THREE.Object3D()

  /* ---------------- Local state ---------------- */
  let awakenStart = null
  let beatFloat = 0
  let lastBeat = -1
  let hovered = -1
  let focusIndex = -1
  let focusBlend = 0
  let focusBeat = -2
  let raycastTick = 0
  let shadowTimer = 0

  const camPos = new THREE.Vector3()
  const camTarget = new THREE.Vector3()
  const focusCam = new THREE.Vector3()
  const focusTarget = new THREE.Vector3()
  const beatCam = new THREE.Vector3()
  const beatTarget = new THREE.Vector3()

  function keyAt(keys, i) {
    return keys[Math.max(0, Math.min(keys.length - 1, i))]
  }

  function pickPlanet(ray) {
    let best = -1
    let bestDist = Infinity

    // The Sun occludes anything directly behind it.
    let sunDist = Infinity
    if (ray.intersectSphere(sunSphere, hitPoint)) sunDist = ray.origin.distanceTo(hitPoint)

    for (let i = 0; i < planets.length; i++) {
      const p = planets[i]
      if (p.reveal < 0.35) continue
      p.holder.getWorldPosition(tmpCenter)
      const r = Math.max(0.055, p.def.radius * p.tiltGroup.scale.x * 1.12)
      hitSphere.set(tmpCenter, r)
      if (!ray.intersectSphere(hitSphere, hitPoint)) continue
      const d = ray.origin.distanceTo(hitPoint)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    }

    if (best >= 0 && sunDist < bestDist) return -1
    return best
  }

  function focusPlanetAt(index) {
    focusIndex = index
    focusBeat = index >= 0 ? lastBeat : -2
  }

  function onPointerDown(event, f) {
    if (!event || event.button > 0) return
    if (f && !(f.beat < 0 || f.beat === 0 || f.beat === 4 || f.beat === 9)) return
    if (window.getSelection && String(window.getSelection()).length > 0) return
    if (!isSafeTarget(event.target)) {
      if (focusIndex >= 0) focusPlanetAt(-1)
      return
    }

    const rect = api.renderer?.domElement?.getBoundingClientRect?.()
    if (!rect || rect.width === 0) return
    pointerNdc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(pointerNdc, api.camera)
    const hit = pickPlanet(raycaster.ray)
    focusPlanetAt(hit)
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && focusIndex >= 0) focusPlanetAt(-1)
  }

  window.addEventListener('keydown', onKeyDown)

  /* ---------------- Update ---------------- */
  function update(f) {
    const compactNow = f.compact
    const visible = f.beat < 0 || f.beat === 0 || f.beat === 4 || f.beat === 9
    lastBeat = f.beat
    const wide = !compactNow && typeof window !== 'undefined' && window.innerWidth > 1024
    const keys = compactNow ? CAM_KEYS_COMPACT : wide ? CAM_KEYS_WIDE : CAM_KEYS

    /* 1. Awakening after the Earth intro -------------------------------- */
    let aw = 0
    if (f.introActive) {
      awakenStart = null
    } else {
      if (awakenStart === null) awakenStart = f.elapsed
      aw = easeOutCubic(clamp01((f.elapsed - awakenStart) / AWAKEN_DURATION))
    }

    /* 2. Continuous beat float ----------------------------------------- */
    const rawBeat =
      f.beat >= 0
        ? clamp01((f.beat + f.beatProgress - 0.5) / (ORBIT_COUNT - 1)) * (ORBIT_COUNT - 1)
        : f.scrollProgress * (ORBIT_COUNT - 1)
    beatFloat = damp(beatFloat, Math.max(0, Math.min(ORBIT_COUNT - 1, rawBeat)), 3.4, f.dt)

    const i0 = Math.floor(beatFloat)
    const i1 = Math.min(ORBIT_COUNT - 1, i0 + 1)
    const frac = smoothstep(0, 1, beatFloat - i0)
    const k0 = keyAt(keys, i0)
    const k1 = keyAt(keys, i1)

    beatCam.set(
      lerp(k0.p[0], k1.p[0], frac),
      lerp(k0.p[1], k1.p[1], frac),
      lerp(k0.p[2], k1.p[2], frac),
    )
    beatTarget.set(
      lerp(k0.t[0], k1.t[0], frac),
      lerp(k0.t[1], k1.t[1], frac),
      lerp(k0.t[2], k1.t[2], frac),
    )

    /* 3. Sun ------------------------------------------------------------ */
    sunMat.uniforms.uTime.value = f.t
    sunMesh.rotation.y = f.t * 0.018
    const sunScale = lerp(0.18, 1, easeOutCubic(clamp01(aw / 0.55)))
    sunGroup.scale.setScalar(sunScale)
    sunGroup.visible = aw > 0.002

    const pulse = 0.94 + 0.06 * Math.sin(f.t * 1.6)
    sunGlow.scale.setScalar(4.4 * pulse * (0.7 + 0.3 * aw))
    sunGlow.material.opacity = 0.78 * aw + 0.2
    sunCorona.material.uniforms.uOpacity.value = 0.85 * aw
    sunHaze.scale.setScalar(9.4 * (0.9 + 0.1 * pulse))
    sunHaze.material.opacity = 0.13 * aw
    sunOuter.scale.setScalar(13.5 * (0.92 + 0.08 * pulse))
    sunOuter.material.opacity = 0.055 * aw

    for (let i = 0; i < sunRings.length; i++) {
      const r = sunRings[i]
      r.mesh.rotation.z += f.dt * r.speed
      r.mesh.material.opacity = r.mesh.userData.baseOpacity * smoothstep(0.2, 0.8, aw)
    }

    for (let i = 0; i < flares.length; i++) {
      const fl = flares[i]
      const a = f.t * fl.speed + fl.phase
      fl.sprite.position.set(Math.cos(a) * fl.radius, Math.sin(a * 0.8) * fl.radius * 0.55, Math.sin(a) * fl.radius)
      fl.sprite.scale.setScalar(0.62 + 0.24 * Math.sin(f.t * 2.1 + fl.phase))
      fl.sprite.material.opacity = (0.2 + 0.3 * Math.abs(Math.sin(f.t * 1.4 + fl.phase))) * smoothstep(0.2, 0.9, aw)
    }

    const shockT = smoothstep(0.03, 0.28, aw) * (1 - smoothstep(0.3, 0.62, aw))
    shock.visible = shockT > 0.01
    if (shock.visible) {
      shock.scale.setScalar(0.7 + smoothstep(0.03, 0.62, aw) * 7.5)
      shock.material.opacity = shockT * 0.7
      shock.rotation.z = f.t * 0.2
    }

    /* 4. Planets -------------------------------------------------------- */
    for (let i = 0; i < planets.length; i++) {
      const p = planets[i]
      const def = p.def

      // Orbit + spin always advance, so the system is alive even while the
      // page is over a light section (the render is skipped there).
      p.pivot.rotation.y += f.dt * def.speed
      p.planetMesh.rotation.y += f.dt * p.spin
      if (p.cloudMesh) p.cloudMesh.rotation.y += f.dt * (p.spin * 1.28)

      const reveal = smoothstep(0.16 + i * 0.055, 0.46 + i * 0.055, aw)
      p.reveal = reveal

      // Hover / focus state
      p.hoverTarget = focusIndex === i || hovered === i ? 1 : 0
      p.hover = damp(p.hover, p.hoverTarget, 9, f.dt)
      const scale = reveal * (1 + p.hover * 0.07)
      p.tiltGroup.scale.setScalar(scale)
      p.tiltGroup.visible = reveal > 0.002
      p.holder.visible = reveal > 0.002

      p.atmoMat.uniforms.uOpacity.value = def.atmo * (1 + p.hover * 0.65)
      p.glow.scale.setScalar(p.glow.userData.baseSize * (1 + p.hover * 0.35) * (0.8 + 0.2 * reveal))
      p.glow.material.opacity = p.glowBase * reveal * (1 + p.hover * 0.85)
      p.planetMat.emissiveIntensity = (p.planetMat.emissiveMap ? 0.9 : 0) + p.hover * 0.12

      // Orbit path fades in with the world.
      p.orbitRing.material.opacity = p.orbitRing.userData.baseOpacity * smoothstep(0.08 + i * 0.045, 0.5 + i * 0.045, aw)

      // Moons
      if (p.moons.length) {
        if (p.moonRing) p.moonRing.material.opacity = p.moonRing.userData.baseOpacity * reveal
        p.moonPlane.scale.setScalar(reveal)
        for (let m = 0; m < p.moons.length; m++) {
          const moon = p.moons[m]
          moon.pivot.rotation.y += f.dt * moon.speed
          moon.mesh.visible = reveal > 0.15
        }
      }

      // Satellite
      if (p.satellite) {
        p.satellite.pivot.rotation.y += f.dt * p.satellite.speed
        p.satellite.group.scale.setScalar(reveal)
        p.satellite.beacon.material.opacity = (0.35 + 0.55 * Math.abs(Math.sin(f.t * 2.6))) * reveal
      }
    }

    /* 5. Asteroid belt -------------------------------------------------- */
    beltGroup.visible = aw > 0.05
    beltGroup.scale.setScalar(easeOutCubic(smoothstep(0.2, 0.9, aw)))
    if (visible && aw > 0.1) {
      for (let i = 0; i < beltRocks.length; i++) {
        const rock = beltRocks[i]
        rock.angle += f.dt * rock.speed
        beltDummy.position.set(Math.cos(rock.angle) * rock.radius, rock.y, Math.sin(rock.angle) * rock.radius)
        beltDummy.rotation.set(rock.rx + f.t * rock.spin * 0.2, rock.ry + f.t * rock.spin * 0.3, 0)
        beltDummy.scale.setScalar(rock.scale)
        beltDummy.updateMatrix()
        belt.setMatrixAt(i, beltDummy.matrix)
      }
      belt.instanceMatrix.needsUpdate = true
    }
    beltDust.material.opacity = 0.1 * smoothstep(0.2, 0.9, aw)

    /* 6. Stars / nebula / dust ----------------------------------------- */
    stars.update(f.t, f.pixelRatio, 1)
    stars.points.rotation.y = f.t * 0.004 + f.pointerX * 0.018
    starsFar.update(f.t, f.pixelRatio, 0.75)
    starsFar.points.rotation.y = -f.t * 0.003 + f.pointerX * 0.01
    starsFar.points.rotation.x = f.pointerY * 0.008

    for (let i = 0; i < nebulaSprites.length; i++) {
      const s = nebulaSprites[i]
      s.material.opacity = s.userData.baseOpacity * (0.85 + 0.15 * Math.sin(f.t * 0.18 + s.userData.phase))
    }
    nebula.rotation.y = f.t * 0.002 + f.pointerX * 0.012
    nebula.rotation.x = f.pointerY * 0.006

    dust.update(f.t, f.pixelRatio, smoothstep(0.1, 0.8, aw) * 0.9)
    dust.points.rotation.y = f.t * 0.01 + f.pointerX * 0.03

    /* 7. Picking / focus ------------------------------------------------ */
    if (visible && aw > 0.5 && !f.introActive) {
      raycastTick++
      const every = f.lowPower ? 8 : f.compact ? 5 : 3
      if (raycastTick % every === 0) {
        pointerNdc.set(f.pointerX, f.pointerY)
        raycaster.setFromCamera(pointerNdc, api.camera)
        hovered = pickPlanet(raycaster.ray)
      }
    } else {
      hovered = -1
    }

    if (focusIndex >= 0) {
      const moved = Math.abs(f.scrollVel) > 42
      const beatChanged = focusBeat >= 0 && f.beat !== focusBeat
      if (moved || beatChanged) focusPlanetAt(-1)
    }
    focusBlend = damp(focusBlend, focusIndex >= 0 ? 1 : 0, 2.4, f.dt)
    const focusK = easeOutCubic(focusBlend)

    if (focusIndex >= 0) {
      const p = planets[focusIndex]
      p.holder.getWorldPosition(tmpCenter)
      tmpVec.copy(tmpCenter).normalize() // outward from the Sun
      tmpVec2.set(-tmpVec.z, 0, tmpVec.x) // horizontal tangent
      const inward = Math.min(p.def.radius * 4.4, p.def.orbit - SUN_RADIUS - 0.16)
      focusCam.copy(tmpCenter).addScaledVector(tmpVec, -inward).addScaledVector(tmpVec2, p.def.radius * 1.8)
      focusCam.y += p.def.radius * 1.5
      focusTarget.copy(tmpCenter)
    }

    /* 8. Camera --------------------------------------------------------- */
    const px = f.pointerX
    const py = f.pointerY
    const parallax = compactNow ? 0.22 : 0.42

    camPos.copy(beatCam)
    camTarget.copy(beatTarget)

    if (focusK > 0.001) {
      camPos.lerp(focusCam, focusK)
      camTarget.lerp(focusTarget, focusK)
    }

    camPos.x += px * parallax
    camPos.y += py * parallax * 0.55
    camTarget.x += px * parallax * 0.32
    camTarget.y += py * parallax * 0.22

    const velBoost = Math.min(1, Math.abs(f.scrollVel) / 2200)
    api.cameraSet(
      camPos.x,
      camPos.y + Math.sin(f.t * 0.32) * 0.04,
      camPos.z - velBoost * 0.18,
      camTarget.x,
      camTarget.y,
      camTarget.z,
      focusK > 0.01 ? 3.2 : 2.1,
    )

    /* 9. Throttled shadow map ------------------------------------------ */
    if (visible && shadowsEnabled) {
      shadowTimer += f.dt
      if (shadowTimer > 0.45) {
        shadowTimer = 0
        if (api.renderer?.shadowMap?.enabled) api.renderer.shadowMap.needsUpdate = true
      }
    }
  }

  const debug = import.meta.env.DEV
    ? {
        group,
        planets,
        camera: api.camera,
        focus: (index) => focusPlanetAt(typeof index === 'number' ? index : -1),
        state: () => ({
          beatFloat,
          hovered,
          focusIndex,
          focusBlend,
          camera: api.camera.position.toArray(),
          planets: planets.map((p) => ({
            id: p.def.id,
            reveal: p.reveal,
            orbit: p.def.orbit,
            angle: p.pivot.rotation.y,
            radius: p.def.radius,
            world: p.holder.getWorldPosition(new THREE.Vector3()).toArray(),
          })),
        }),
      }
    : null
  if (debug && typeof window !== 'undefined') window.__fltHome = debug

  return {
    update,
    onPointerDown,
    isVisible(f) {
      return f.beat < 0 || f.beat === 0 || f.beat === 4 || f.beat === 9
    },
    dispose() {
      window.removeEventListener('keydown', onKeyDown)
      if (debug && typeof window !== 'undefined' && window.__fltHome === debug) delete window.__fltHome
      for (let i = 0; i < ownedTextures.length; i++) {
        try {
          ownedTextures[i].dispose()
        } catch {
          /* ignore */
        }
      }
      ownedTextures.length = 0
      disposeTree(group)
      if (sceneRoot) {
        sceneRoot.fog = null
        sceneRoot.background = null
      }
    },
  }
}
