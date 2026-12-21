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

const BRANCH_COUNT = 5

const BEAT_TARGETS = [
  { x: 3.4, y: 0.1, z: -1.0, s: 0.95, mx: 0, my: 1.0, mz: -3.2, ms: 0.62 }, // hero
  { x: 0, y: 0.0, z: -2.6, s: 1.18, mx: 0, my: 0.0, mz: -3.4, ms: 0.82 }, // industry cards
  { x: 0, y: 0.1, z: -2.3, s: 1.08, mx: 0, my: 0.1, mz: -3.4, ms: 0.8 }, // connected ecosystem
  { x: 3.2, y: 0.0, z: -0.9, s: 0.98, mx: 0, my: 1.0, mz: -3.0, ms: 0.7 }, // final CTA
]

/**
 * INDUSTRIES – "The Connection".
 * A central golden energy stream runs vertically through the environment while
 * five network branches (one per existing industry category) extend outward.
 * Nodes ignite sequentially as the user scrolls, then close into a connected
 * orbital ecosystem.
 */
export function create(api, _config, group) {
  const glowTex = api.textures.glow
  const compact = api.settings.compact

  const branchRoot = new THREE.Group()
  group.add(branchRoot)

  /* ---------------- Central golden energy stream ---------------- */
  const mainStream = createEnergyStream({
    glowTex,
    points: [
      [0, -6.4, 0],
      [0.28, -3.1, 0.35],
      [-0.22, 0, 0.3],
      [0.22, 3.1, 0.35],
      [0, 6.4, 0],
    ],
    color: C.orange,
    radius: 0.052,
    opacity: 0.5,
    comets: 8,
    cometColor: C.gold,
    cometSize: 0.52,
    speed: 0.12,
    tubularSegments: 54,
  })
  branchRoot.add(mainStream.group)

  const sideStream = createEnergyStream({
    glowTex,
    points: [
      [0.42, -6.2, -0.35],
      [0.1, -2.8, -0.15],
      [0.52, 0.2, -0.2],
      [-0.08, 3.0, -0.1],
      [0.38, 6.2, -0.3],
    ],
    color: C.gold,
    radius: 0.022,
    opacity: 0.42,
    comets: 4,
    cometColor: C.pale,
    cometSize: 0.36,
    speed: 0.17,
    tubularSegments: 48,
  })
  branchRoot.add(sideStream.group)

  // Soft vertical glow column (3 large cheap sprites)
  const column = [-2.9, 0, 2.9].map((y, i) => {
    const sp = createGlowSprite(glowTex, { color: C.amber, size: 3.4, opacity: 0.13 })
    sp.position.set(0, y, -0.4)
    branchRoot.add(sp)
    return { sp, y, phase: i * 1.4, baseSize: 3.4 }
  })

  /* ---------------- Five industry branches ---------------- */
  const spreadX = compact ? 0.7 : 1
  const branches = []
  for (let i = 0; i < BRANCH_COUNT; i++) {
    const side = i % 2 === 0 ? -1 : 1
    const yEnd = 2.35 - i * 1.15
    const xEnd = side * (3.55 + (i % 3) * 0.25) * spreadX
    const zEnd = -0.55 - (i % 3) * 0.35
    const start = [0, yEnd * 0.42, 0.12]
    const ctrl = [side * 1.55 * spreadX, yEnd * 0.72, 0.45]
    const end = [xEnd, yEnd, zEnd]

    const stream = createEnergyStream({
      glowTex,
      points: [start, ctrl, end],
      color: i % 2 === 0 ? C.amber : C.gold,
      radius: 0.02,
      opacity: 0.5,
      comets: 2,
      cometColor: C.pale,
      cometSize: 0.36,
      speed: 0.15 + i * 0.014,
      tubularSegments: 28,
    })
    branchRoot.add(stream.group)

    const nodeGrp = new THREE.Group()
    const nodeGlow = createGlowSprite(glowTex, { color: i % 2 === 0 ? C.gold : C.pale, size: 1.05, opacity: 0.95 })
    const nodeMesh = createWireMesh(new THREE.OctahedronGeometry(0.27, 0), i % 2 === 0 ? C.gold : C.amber, 0.58)
    nodeGrp.add(nodeGlow, nodeMesh)
    nodeGrp.position.set(xEnd, yEnd, zEnd)
    branchRoot.add(nodeGrp)

    // Two smaller sub-nodes along the branch path
    const subSprites = [0.52, 0.78].map((u, k) => {
      const tmp = stream.curve.getPointAt(u, new THREE.Vector3())
      const sp = createGlowSprite(glowTex, { color: k === 0 ? C.amber : C.gold, size: 0.34 + k * 0.08, opacity: 0.8 })
      sp.position.copy(tmp)
      branchRoot.add(sp)
      return { sp, baseSize: 0.34 + k * 0.08 }
    })

    branches.push({
      stream,
      nodeGrp,
      nodeGlow,
      nodeMesh,
      subSprites,
      threshold: 0.12 + i * 0.16,
      phase: i * 1.27,
      yEnd,
    })
  }

  /* ---------------- Ecosystem ring (all industries connected) ---------------- */
  const ringA = createOrbitRing({ radius: 3.95, tube: 0.015, color: C.gold, opacity: 0 })
  ringA.rotation.set(1.34, 0.22, 0.1)
  const ringB = createOrbitRing({ radius: 4.55, tube: 0.01, color: C.orange, opacity: 0 })
  ringB.rotation.set(1.52, -0.28, 0.3)
  branchRoot.add(ringA, ringB)

  const orbiters = []
  for (let i = 0; i < 6; i++) {
    const sp = createGlowSprite(glowTex, { color: i % 2 ? C.gold : C.pale, size: 0.42, opacity: 0 })
    branchRoot.add(sp)
    orbiters.push({ sp, phase: (i / 6) * Math.PI * 2, radius: 4.2 + (i % 2) * 0.55 })
  }

  /* ---------------- Depth dust ---------------- */
  const dust = createParticleField({
    count: api.settings.lowPower ? 45 : compact ? 75 : 135,
    seed: 101,
    opacity: 0.64,
    colorA: C.gold,
    colorB: C.orange,
    bounds: { x: 13.5, y: 8, zMin: -12, zMax: 2.2 },
  })
  group.add(dust.points)

  const pos = { x: 3.4, y: 0.1, z: -1.0, s: 0.95 }
  let activation = 0.05

  function computeActivation(f) {
    if (f.beat < 0) return clamp01(0.3 + f.scrollProgress * 0.65)
    if (f.beat === 0) return 0.05 + clamp01(f.beatProgress) * 0.15
    if (f.beat === 1) return 0.2 + clamp01(f.beatProgress) * 0.55
    if (f.beat === 2) return 0.75 + clamp01(f.beatProgress) * 0.2
    return 0.95 + clamp01(f.beatProgress) * 0.05
  }

  function update(f) {
    const velBoost = Math.min(1, Math.abs(f.scrollVel) / 1800)

    const beat = f.beat >= 0 ? Math.min(BEAT_TARGETS.length - 1, f.beat) : 0
    const progress = f.beat >= 0 ? f.beatProgress : clamp01(f.scrollProgress * 4)
    const t = BEAT_TARGETS[beat]
    const drift = (progress - 0.5) * 0.45
    const tx = compact ? t.mx : t.x + drift
    const ty = compact ? t.my : t.y - drift * 0.3
    const tz = compact ? t.mz : t.z
    const ts = compact ? t.ms : t.s

    pos.x = damp(pos.x, tx, 1.8, f.dt)
    pos.y = damp(pos.y, ty, 1.8, f.dt)
    pos.z = damp(pos.z, tz, 1.8, f.dt)
    pos.s = damp(pos.s, ts, 1.9, f.dt)

    branchRoot.position.set(
      pos.x + f.pointerX * 0.24,
      pos.y - f.pointerY * 0.18 + Math.sin(f.t * 0.45) * 0.08,
      pos.z,
    )
    branchRoot.scale.setScalar(pos.s)
    branchRoot.rotation.y = f.pointerX * 0.14 + Math.sin(f.t * 0.2) * 0.06
    branchRoot.rotation.x = f.pointerY * 0.07

    activation = damp(activation, computeActivation(f), 3.2, f.dt)

    /* Streams */
    mainStream.update(f.t, 0.8 + activation * 0.25, 1 + velBoost * 0.7)
    sideStream.update(f.t, 0.7 + activation * 0.3, 1 + velBoost * 0.7)
    for (let i = 0; i < column.length; i++) {
      const c = column[i]
      c.sp.scale.setScalar(c.baseSize * (0.94 + 0.06 * Math.sin(f.t * 1.1 + c.phase)))
      c.sp.material.opacity = 0.1 + 0.04 * Math.sin(f.t * 1.3 + c.phase) + activation * 0.06
    }

    /* Branches activate sequentially */
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i]
      const k = smoothstep(b.threshold, b.threshold + 0.14, activation)
      b.stream.update(f.t, k, 1 + velBoost * 0.6)
      b.nodeGrp.visible = k > 0.01
      if (b.nodeGrp.visible) {
        const pulse = 0.86 + 0.14 * Math.sin(f.t * 2.2 + b.phase)
        b.nodeGlow.scale.setScalar(k * 1.05 * pulse)
        b.nodeGlow.material.opacity = 0.95 * k
        b.nodeMesh.scale.setScalar(k)
        b.nodeMesh.material.opacity = 0.58 * k
        b.nodeMesh.rotation.y += f.dt * 0.6
        b.nodeMesh.rotation.x += f.dt * 0.25
        b.nodeGrp.position.y = b.yEnd + Math.sin(f.t * 1.1 + b.phase) * 0.09
      }
      for (let j = 0; j < b.subSprites.length; j++) {
        const s = b.subSprites[j]
        s.sp.visible = k > 0.02
        s.sp.scale.setScalar(s.baseSize * k * (0.85 + 0.15 * Math.sin(f.t * 2.6 + j + b.phase)))
        s.sp.material.opacity = 0.75 * k
      }
    }

    /* Ecosystem ring fades in as all industries connect */
    const ringK = smoothstep(0.68, 0.95, activation)
    ringA.material.opacity = 0.42 * ringK
    ringB.material.opacity = 0.28 * ringK
    ringA.rotation.z += f.dt * (0.1 + velBoost * 0.25)
    ringB.rotation.z -= f.dt * (0.08 + velBoost * 0.2)
    for (let i = 0; i < orbiters.length; i++) {
      const o = orbiters[i]
      const a = f.t * 0.24 + o.phase
      o.sp.position.set(
        Math.cos(a) * o.radius,
        Math.sin(a) * 0.95,
        Math.sin(a) * o.radius * 0.62 - 0.5,
      )
      o.sp.material.opacity = ringK * 0.85
      o.sp.scale.setScalar(0.42 * ringK)
    }

    /* Dust */
    dust.update(f.t, f.pixelRatio, 0.82 + velBoost * 0.18)
    dust.points.rotation.y = f.t * 0.011 + f.scrollProgress * 0.75 + f.pointerX * 0.05
    dust.points.rotation.x = f.pointerY * 0.03

    api.cameraSet(
      f.pointerX * 0.65 + Math.sin(f.scrollProgress * 2.8) * 0.4,
      0.22 + f.pointerY * 0.36,
      (compact ? 12.8 : 11.0) - f.scrollProgress * 0.5,
      pos.x * 0.12,
      pos.y * 0.1,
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
