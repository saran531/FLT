import * as THREE from 'three'
import {
  C,
  clamp01,
  damp,
  smoothstep,
  createParticleField,
  createGlowSprite,
  createOrbitRing,
  createWireMesh,
  createEnergyStream,
  disposeTree,
} from './shared.js'

const BEAT_TARGETS = [
  { x: 3.45, y: 0.12, z: -0.4, s: 1.0, mx: 0, my: 1.0, mz: -3.2, ms: 0.74 }, // hero
  { x: 0, y: 0.0, z: -2.5, s: 1.16, mx: 0, my: 0.0, mz: -3.4, ms: 0.82 }, // project categories
  { x: 0, y: 0.05, z: -2.1, s: 1.08, mx: 0, my: 0.1, mz: -3.4, ms: 0.8 }, // showcase
  { x: 3.25, y: 0.0, z: -1.0, s: 0.98, mx: 0, my: 1.0, mz: -3.0, ms: 0.72 }, // bottom CTA
]

const FRAME_DEFS = [
  { x: -2.15, y: 1.35, z: -0.2, ry: 0.42, rx: -0.08, w: 2.05, h: 1.25, color: C.gold, op: 0.62 },
  { x: 2.25, y: 1.1, z: -0.5, ry: -0.4, rx: 0.06, w: 2.2, h: 1.35, color: C.amber, op: 0.56 },
  { x: -1.95, y: -1.25, z: -0.4, ry: 0.34, rx: 0.1, w: 2.3, h: 1.4, color: C.orange, op: 0.5 },
  { x: 2.05, y: -1.4, z: -0.7, ry: -0.46, rx: -0.06, w: 1.95, h: 1.2, color: C.gold, op: 0.54 },
  { x: 0.1, y: 0.05, z: -1.4, ry: 0.04, rx: 0.02, w: 2.55, h: 1.6, color: C.pale, op: 0.46 },
]

/**
 * WORK – "The Creation".
 * Floating golden 3D frames arranged like a cinematic gallery around a central
 * glowing projector core. Frames gently orient to the pointer and the gallery
 * opens / rotates as the user journeys through the showcase.
 */
export function create(api, _config, group) {
  const glowTex = api.textures.glow
  const compact = api.settings.compact

  const gallery = new THREE.Group()
  group.add(gallery)

  /* ---------------- Projector core ---------------- */
  const halo = createGlowSprite(glowTex, { color: C.orange, size: 5.6, opacity: 0.34 })
  gallery.add(halo)
  const flare = createGlowSprite(glowTex, { color: C.warm, size: 1.9, opacity: 0.9 })
  gallery.add(flare)
  const core = createWireMesh(new THREE.IcosahedronGeometry(0.58, 1), C.gold, 0.5)
  const inner = createWireMesh(new THREE.OctahedronGeometry(0.28, 0), C.pale, 0.82)
  gallery.add(core, inner)

  const coreRing = createOrbitRing({ radius: 1.7, tube: 0.014, color: C.gold, opacity: 0.45 })
  coreRing.rotation.x = 1.2
  const coreRing2 = createOrbitRing({ radius: 2.45, tube: 0.01, color: C.orange, opacity: 0.3 })
  coreRing2.rotation.x = 1.45
  coreRing2.rotation.y = 0.35
  gallery.add(coreRing, coreRing2)

  /* ---------------- Floating gallery frames ---------------- */
  const frames = FRAME_DEFS.map((def, i) => {
    const grp = new THREE.Group()
    const w = def.w
    const h = def.h

    // Neon outline built from 4 thin boxes (wireframe box would show diagonals)
    const border = 0.045
    const matColor = def.color
    const barGeoV = new THREE.BoxGeometry(border, h, border)
    const barGeoH = new THREE.BoxGeometry(w, border, border)
    const left = createWireMesh(barGeoV, matColor, def.op)
    const right = createWireMesh(barGeoV, matColor, def.op)
    const top = createWireMesh(barGeoH, matColor, def.op)
    const bottom = createWireMesh(barGeoH, matColor, def.op)
    left.position.x = -w / 2
    right.position.x = w / 2
    top.position.y = h / 2
    bottom.position.y = -h / 2
    grp.add(left, right, top, bottom)

    // Subtle glass pane (cheap additive plane) + inner mini golden preview
    const paneGeo = new THREE.PlaneGeometry(w - border, h - border)
    const paneMat = new THREE.MeshBasicMaterial({
      color: 0x2b1508,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    })
    grp.add(new THREE.Mesh(paneGeo, paneMat))

    // Inner "artwork" wireform
    let art
    if (i % 3 === 0) art = createWireMesh(new THREE.TorusKnotGeometry(0.24, 0.06, 32, 5, 2, 3), C.gold, 0.62)
    else if (i % 3 === 1) art = createWireMesh(new THREE.IcosahedronGeometry(0.34, 0), C.pale, 0.58)
    else art = createWireMesh(new THREE.OctahedronGeometry(0.38, 0), C.amber, 0.6)
    grp.add(art)

    // Corner accent sprites
    const cornerA = createGlowSprite(glowTex, { color: C.pale, size: 0.42, opacity: 0.85 })
    cornerA.position.set(-w / 2, h / 2, 0.05)
    const cornerB = createGlowSprite(glowTex, { color: C.gold, size: 0.34, opacity: 0.75 })
    cornerB.position.set(w / 2, -h / 2, 0.05)
    grp.add(cornerA, cornerB)

    grp.position.set(def.x, def.y, def.z)
    grp.rotation.set(def.rx, def.ry, 0)
    gallery.add(grp)

    return {
      grp,
      mat: [left.material, right.material, top.material, bottom.material],
      paneMat,
      art,
      cornerA,
      cornerB,
      def,
      baseOp: def.op,
      phase: i * 1.37,
      appear: 0.06 + i * 0.14,
    }
  })

  /* ---------------- Light trails between frames ---------------- */
  const trails = [
    [[-2.15, 1.35, -0.2], [-0.9, 1.1, -0.7], [0.1, 0.05, -1.4]],
    [[2.25, 1.1, -0.5], [1.2, 0.9, -0.8], [0.1, 0.05, -1.4]],
    [[-1.95, -1.25, -0.4], [-0.8, -0.8, -0.8], [0.1, 0.05, -1.4]],
    [[2.05, -1.4, -0.7], [0.9, -0.8, -0.9], [0.1, 0.05, -1.4]],
  ].map((pts, i) => {
    const s = createEnergyStream({
      glowTex,
      points: pts,
      color: i % 2 === 0 ? C.orange : C.gold,
      radius: 0.018,
      opacity: 0.46,
      comets: 2,
      cometColor: C.pale,
      cometSize: 0.34,
      speed: 0.13 + i * 0.02,
      tubularSegments: 22,
    })
    gallery.add(s.group)
    s.setIntensity(0)
    return s
  })

  /* ---------------- Ambient dust ---------------- */
  const dust = createParticleField({
    count: api.settings.lowPower ? 45 : compact ? 75 : 130,
    seed: 113,
    opacity: 0.64,
    colorA: C.gold,
    colorB: C.orange,
    bounds: { x: 13.5, y: 8, zMin: -12, zMax: 2.2 },
  })
  group.add(dust.points)

  const pos = { x: 3.45, y: 0.12, z: -0.4, s: 1.0 }
  let introReveal = 0.2
  let lastScroll = 0

  function update(f) {
    const velBoost = Math.min(1, Math.abs(f.scrollVel) / 1800)
    introReveal = damp(introReveal, 1, 1.8, f.dt)

    const beat = f.beat >= 0 ? Math.min(BEAT_TARGETS.length - 1, f.beat) : 0
    const progress = f.beat >= 0 ? f.beatProgress : clamp01(f.scrollProgress * 4)
    const t = BEAT_TARGETS[beat]
    const drift = (progress - 0.5) * 0.5
    const tx = compact ? t.mx : t.x + drift
    const ty = compact ? t.my : t.y - drift * 0.32
    const tz = compact ? t.mz : t.z
    const ts = compact ? t.ms : t.s

    pos.x = damp(pos.x, tx, 1.8, f.dt)
    pos.y = damp(pos.y, ty, 1.8, f.dt)
    pos.z = damp(pos.z, tz, 1.8, f.dt)
    pos.s = damp(pos.s, ts, 1.9, f.dt)

    gallery.position.set(
      pos.x + f.pointerX * 0.24,
      pos.y - f.pointerY * 0.18 + Math.sin(f.t * 0.45) * 0.07,
      pos.z,
    )
    gallery.scale.setScalar(pos.s * (compact ? 0.86 : 1))

    const dScroll = f.scrollProgress - lastScroll
    lastScroll = f.scrollProgress
    gallery.rotation.y = f.pointerX * 0.16 + f.scrollProgress * 0.35 + dScroll * 2.2 + Math.sin(f.t * 0.22) * 0.05
    gallery.rotation.x = f.pointerY * 0.08

    /* Core */
    core.rotation.y += f.dt * 0.35
    core.rotation.x += f.dt * 0.12
    inner.rotation.y -= f.dt * 0.55
    inner.rotation.z += f.dt * 0.2
    coreRing.rotation.z += f.dt * (0.16 + velBoost * 0.25)
    coreRing2.rotation.z -= f.dt * (0.12 + velBoost * 0.2)
    const pulse = 0.92 + 0.08 * Math.sin(f.t * 1.7)
    halo.scale.setScalar(5.6 * pulse * (0.8 + 0.2 * introReveal))
    halo.material.opacity = (0.22 + 0.12 * introReveal) * pulse
    flare.scale.setScalar(1.9 * (0.9 + 0.1 * Math.sin(f.t * 2.1)))

    /* Frames appear progressively as the user explores */
    const globalReveal = clamp01(0.18 + introReveal * 0.3 + f.scrollProgress * 0.8)
    const spread = compact ? 0.56 : 1
    for (let i = 0; i < frames.length; i++) {
      const fr = frames[i]
      const k = smoothstep(fr.appear, fr.appear + 0.24, globalReveal)
      const d = fr.def
      fr.grp.visible = k > 0.01
      if (!fr.grp.visible) continue

      const depth = 1 + (i % 3) * 0.45
      const bob = Math.sin(f.t * (0.55 + (i % 3) * 0.12) + fr.phase) * 0.11
      fr.grp.position.set(
        d.x * spread * (0.66 + 0.34 * k) - f.pointerX * 0.2 * depth,
        d.y * spread - f.pointerY * 0.16 * depth + bob - (1 - k) * 0.6,
        d.z + Math.cos(f.t * 0.4 + fr.phase) * 0.08,
      )
      fr.grp.scale.setScalar(0.72 + 0.28 * k)
      // Billboard-ish pointer tilt so the gallery feels responsive
      fr.grp.rotation.y = d.ry * k + f.pointerX * 0.18 * (i % 2 === 0 ? 1 : -1)
      fr.grp.rotation.x = d.rx * k - f.pointerY * 0.1
      fr.paneMat.opacity = 0.36 * k

      for (let m = 0; m < fr.mat.length; m++) {
        fr.mat[m].opacity = fr.baseOp * k
      }
      fr.art.rotation.y += f.dt * (0.4 + i * 0.05)
      fr.art.rotation.x += f.dt * 0.18
      fr.art.material.opacity = 0.58 * k * (0.85 + 0.15 * Math.sin(f.t * 1.8 + fr.phase))
      fr.art.scale.setScalar(0.8 + 0.25 * Math.sin(f.t * 1.2 + fr.phase) * 0.4 + 0.2)
      fr.cornerA.scale.setScalar(0.42 * k * (0.85 + 0.15 * Math.sin(f.t * 2.6 + fr.phase)))
      fr.cornerB.scale.setScalar(0.34 * k * (0.85 + 0.15 * Math.sin(f.t * 2.2 + fr.phase + 1)))
      fr.cornerA.material.opacity = 0.85 * k
      fr.cornerB.material.opacity = 0.75 * k
    }

    /* Light trails */
    const trailK = smoothstep(0.28, 0.8, globalReveal)
    for (let i = 0; i < trails.length; i++) {
      trails[i].update(f.t, trailK, 1 + velBoost * 0.6)
    }

    /* Dust */
    dust.update(f.t, f.pixelRatio, 0.82 + velBoost * 0.18)
    dust.points.rotation.y = f.t * 0.012 + f.scrollProgress * 0.8 + f.pointerX * 0.05
    dust.points.rotation.x = f.pointerY * 0.03

    api.cameraSet(
      f.pointerX * 0.75 + Math.sin(f.scrollProgress * 3.0) * 0.42,
      0.24 + f.pointerY * 0.38,
      (compact ? 12.8 : 11.0) - f.scrollProgress * 0.55,
      pos.x * 0.14,
      pos.y * 0.12,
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
