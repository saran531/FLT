import * as THREE from 'three'
import {
  C,
  clamp01,
  damp,
  easeOutCubic,
  createParticleField,
  createSphereDots,
  createGlowSprite,
  createOrbitRing,
  createWireMesh,
  createEnergyStream,
  disposeTree,
} from './shared.js'

/** Service-card order on the Services page → matching 3D form index. */
const CARD_FORMS = [2, 1, 3, 5, 4, 6]

const BEAT_TARGETS = [
  { x: 3.5, y: 0.1, z: -0.3, s: 1.0, mx: 0, my: 1.0, mz: -3.3, ms: 0.72 }, // hero
  { x: 0, y: 0.1, z: -2.7, s: 1.22, mx: 0, my: 0.1, mz: -3.4, ms: 0.86 }, // six core services
  { x: 3.35, y: 0.0, z: -1.9, s: 1.0, mx: 0, my: 0.55, mz: -3.2, ms: 0.72 }, // connected vision
  { x: 0, y: -0.1, z: -2.5, s: 1.1, mx: 0, my: 0.2, mz: -3.4, ms: 0.8 }, // process
  { x: 3.3, y: 0.0, z: -0.8, s: 1.05, mx: 0, my: 0.9, mz: -2.8, ms: 0.78 }, // consultation CTA
]

function wire(geo, color, opacity) {
  return createWireMesh(geo, color, opacity)
}

function glow(glowTex, color, size, opacity, x = 0, y = 0, z = 0) {
  const s = createGlowSprite(glowTex, { color, size, opacity })
  s.position.set(x, y, z)
  s.userData.baseSize = size
  return s
}

function lineFrom(pts, color, opacity) {
  const geo = new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])))
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  return new THREE.Line(geo, mat)
}

/* ==========================================================================
   Form builders – each returns { group, update(t, dt, f) }
   ========================================================================== */

// 0 – Integrated service ecosystem (hero / closing CTA)
function buildEcosystem(glowTex) {
  const g = new THREE.Group()
  const halo = glow(glowTex, C.orange, 5.4, 0.34)
  const flare = glow(glowTex, C.warm, 1.9, 0.9)
  g.add(halo, flare)

  const core = wire(new THREE.IcosahedronGeometry(0.66, 1), C.gold, 0.55)
  const inner = wire(new THREE.OctahedronGeometry(0.32, 0), C.pale, 0.85)
  g.add(core, inner)

  const ringA = createOrbitRing({ radius: 1.55, tube: 0.014, color: C.amber, opacity: 0.5 })
  ringA.rotation.x = 1.2
  const ringB = createOrbitRing({ radius: 2.3, tube: 0.011, color: C.gold, opacity: 0.38 })
  ringB.rotation.x = 1.42
  ringB.rotation.y = 0.3
  g.add(ringA, ringB)

  const sats = []
  const linkGroup = new THREE.Group()
  g.add(linkGroup)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    const x = Math.cos(a) * 1.95
    const z = Math.sin(a) * 1.95
    const sat = new THREE.Group()
    const sp = glow(glowTex, i % 2 ? C.gold : C.amber, 0.62, 0.9)
    const oct = wire(new THREE.OctahedronGeometry(0.2, 0), C.pale, 0.55)
    sat.add(sp, oct)
    sat.position.set(x, 0, z)
    g.add(sat)
    linkGroup.add(lineFrom([[0, 0, 0], [x, 0, z]], C.amber, 0.3))
    sats.push({ grp: sat, sp, oct, phase: i * 1.1 })
  }

  return {
    group: g,
    update(t, dt) {
      g.rotation.y = t * 0.2
      g.rotation.x = Math.sin(t * 0.3) * 0.08
      core.rotation.y += dt * 0.35
      core.rotation.x += dt * 0.12
      inner.rotation.y -= dt * 0.55
      ringA.rotation.z += dt * 0.25
      ringB.rotation.z -= dt * 0.18
      for (let i = 0; i < sats.length; i++) {
        const s = sats[i]
        s.grp.position.y = Math.sin(t * 1.3 + s.phase) * 0.16
        s.oct.rotation.y += dt * 0.7
        s.sp.scale.setScalar(0.62 * (0.86 + 0.14 * Math.sin(t * 2 + s.phase)))
      }
      halo.scale.setScalar(5.4 * (0.94 + 0.06 * Math.sin(t * 1.5)))
    },
  }
}

// 1 – AI processing core
function buildAiCore(glowTex, compact) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 5.0, 0.32), glow(glowTex, C.warm, 2.0, 0.92))

  const shell = wire(new THREE.IcosahedronGeometry(0.96, 1), C.amber, 0.5)
  const core = wire(new THREE.OctahedronGeometry(0.5, 0), C.gold, 0.88)
  g.add(shell, core)

  const rings = [
    { m: createOrbitRing({ radius: 1.35, tube: 0.016, color: C.gold, opacity: 0.55 }), rx: 1.15, ry: 0.2, sp: 0.5 },
    { m: createOrbitRing({ radius: 1.72, tube: 0.013, color: C.amber, opacity: 0.45 }), rx: 1.42, ry: -0.4, sp: -0.36 },
    { m: createOrbitRing({ radius: 2.1, tube: 0.011, color: C.orange, opacity: 0.36 }), rx: 0.7, ry: 0.9, sp: 0.28 },
  ]
  rings.forEach((r) => {
    r.m.rotation.set(r.rx, r.ry, 0)
    g.add(r.m)
  })

  const dataDots = createSphereDots({
    count: compact ? 36 : 64,
    radius: 1.52,
    colorA: C.gold,
    colorB: C.pale,
    size: 32,
    opacity: 0.85,
    seed: 71,
  })
  g.add(dataDots.points)

  const pulses = [0, 1, 2].map((i) => {
    const sp = glow(glowTex, i === 1 ? C.pale : C.gold, 0.4, 0.95)
    g.add(sp)
    return { sp, phase: (i * Math.PI * 2) / 3, radius: 1.35 + i * 0.375 }
  })

  return {
    group: g,
    update(t, dt, f) {
      shell.rotation.y += dt * 0.42
      shell.rotation.x += dt * 0.16
      core.rotation.y -= dt * 0.6
      core.rotation.z += dt * 0.2
      for (let i = 0; i < rings.length; i++) rings[i].m.rotation.z += dt * rings[i].sp
      dataDots.update(t, f ? f.pixelRatio : 1, 0.8 + 0.15 * Math.sin(t * 1.8))
      dataDots.points.rotation.y -= dt * 0.2
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i]
        const a = t * (0.7 + i * 0.15) + p.phase
        p.sp.position.set(Math.cos(a) * p.radius, Math.sin(a * 1.4) * 0.55, Math.sin(a) * p.radius * 0.8)
      }
    },
  }
}

// 2 – Floating digital architecture (websites & applications)
function buildArchitecture(glowTex) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 4.6, 0.26), glow(glowTex, C.warm, 1.3, 0.7))

  const slabs = []
  const defs = [
    { y: -1.15, x: 0, ry: 0.12, color: C.amber, op: 0.55 },
    { y: -0.4, x: 0.16, ry: -0.1, color: C.gold, op: 0.48 },
    { y: 0.35, x: -0.12, ry: 0.14, color: C.orange, op: 0.4 },
    { y: 1.1, x: 0.06, ry: -0.08, color: C.amber, op: 0.34 },
  ]
  for (let i = 0; i < defs.length; i++) {
    const d = defs[i]
    const slab = new THREE.Group()
    const plate = wire(new THREE.BoxGeometry(2.9, 0.07, 1.65), d.color, d.op)
    const fill = new THREE.Mesh(
      new THREE.BoxGeometry(2.84, 0.05, 1.6),
      new THREE.MeshBasicMaterial({ color: 0x2c1709, transparent: true, opacity: 0.34, depthWrite: false, fog: false }),
    )
    const dot = glow(glowTex, C.pale, 0.46, 0.85, d.x, 0.16, 0)
    slab.add(plate, fill, dot)
    slab.position.set(d.x, d.y, 0)
    slab.rotation.y = d.ry
    g.add(slab)
    slabs.push({ slab, plate, dot, y: d.y, phase: i * 1.2 })
  }

  const struts = []
  const corners = [
    [-1.3, 0, -0.72],
    [1.3, 0, -0.72],
    [-1.3, 0, 0.72],
    [1.3, 0, 0.72],
  ]
  for (let i = 0; i < corners.length; i++) {
    const c = corners[i]
    const strut = wire(new THREE.BoxGeometry(0.035, 2.95, 0.035), i % 2 ? C.amber : C.gold, 0.36)
    strut.position.set(c[0], 0, c[2])
    g.add(strut)
    struts.push(strut)
  }

  return {
    group: g,
    update(t) {
      g.rotation.y = t * 0.18
      g.rotation.x = 0.12 + Math.sin(t * 0.35) * 0.05
      for (let i = 0; i < slabs.length; i++) {
        const s = slabs[i]
        s.slab.position.y = s.y + Math.sin(t * 0.85 + s.phase) * 0.1
        s.plate.rotation.y = Math.sin(t * 0.5 + s.phase) * 0.08
        s.dot.scale.setScalar(0.46 * (0.85 + 0.15 * Math.sin(t * 2.2 + s.phase)))
      }
    },
  }
}

// 3 – Interconnected digital network (marketing & SEO)
function buildNetwork(glowTex, glow, rngSeed) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 4.6, 0.3), glow(glowTex, C.warm, 1.4, 0.8))

  let s = rngSeed
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  const nodes = []
  const count = 11
  for (let i = 0; i < count; i++) {
    const theta = rnd() * Math.PI * 2
    const phi = Math.acos(2 * rnd() - 1)
    const r = 1.45 + rnd() * 0.75
    const x = Math.sin(phi) * Math.cos(theta) * r
    const y = Math.cos(phi) * r
    const z = Math.sin(phi) * Math.sin(theta) * r
    const sp = glow(glowTex, i % 3 === 0 ? C.pale : i % 3 === 1 ? C.gold : C.amber, 0.48, 0.92, x, y, z)
    g.add(sp)
    const node = { sp, x, y, z, phase: rnd() * Math.PI * 2 }
    if (i % 2 === 0) {
      const oct = wire(new THREE.OctahedronGeometry(0.16, 0), C.gold, 0.5)
      oct.position.set(x, y, z)
      g.add(oct)
      node.mesh = oct
    }
    nodes.push(node)
  }

  // Batched edge segments
  const edgePos = []
  for (let i = 0; i < count; i++) {
    const a = nodes[i]
    const b = nodes[(i + 1) % count]
    const c = nodes[(i + 4) % count]
    edgePos.push(a.x, a.y, a.z, b.x, b.y, b.z)
    edgePos.push(a.x, a.y, a.z, c.x, c.y, c.z)
  }
  const edgeGeo = new THREE.BufferGeometry()
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePos, 3))
  const edgeMat = new THREE.LineBasicMaterial({ color: C.amber, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  g.add(new THREE.LineSegments(edgeGeo, edgeMat))

  const streamDefs = [
    [0, 5],
    [2, 8],
    [3, 10],
  ]
  const streams = streamDefs.map(([a, b], i) => {
    const na = nodes[a]
    const nb = nodes[b]
    const start = new THREE.Vector3(na.x, na.y, na.z)
    const end = new THREE.Vector3(nb.x, nb.y, nb.z)
    const mid = start.clone().add(end).multiplyScalar(0.5).multiplyScalar(1.45)
    return createEnergyStream({
      glowTex,
      points: [start, mid, end],
      color: i === 1 ? C.gold : C.orange,
      radius: 0.022,
      opacity: 0.55,
      comets: 2,
      cometColor: C.pale,
      cometSize: 0.4,
      speed: 0.2 + i * 0.03,
      tubularSegments: 26,
    })
  })
  streams.forEach((st) => g.add(st.group))

  return {
    group: g,
    update(t, dt) {
      g.rotation.y = t * 0.16
      g.rotation.x = 0.22 + Math.sin(t * 0.3) * 0.08
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const p = 0.86 + 0.16 * Math.sin(t * 1.9 + n.phase)
        n.sp.scale.setScalar(0.48 * p)
        if (n.mesh) {
          n.mesh.rotation.y += dt * 0.6
          n.mesh.rotation.x += dt * 0.3
        }
      }
      for (let i = 0; i < streams.length; i++) streams[i].update(t, 1, 1)
    },
  }
}

// 4 – Interconnected automation structures
function buildAutomation(glowTex) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 4.4, 0.28), glow(glowTex, C.warm, 1.4, 0.75))

  const gears = []
  const gearDefs = [
    { x: -0.92, y: 0.15, z: 0, color: C.gold, speed: 0.85, r: 0.78 },
    { x: 0.92, y: 0.15, z: 0, color: C.amber, speed: -0.85, r: 0.78 },
    { x: 0, y: 1.6, z: 0, color: C.orange, speed: 0.85, r: 0.66 },
  ]
  for (let i = 0; i < gearDefs.length; i++) {
    const d = gearDefs[i]
    const grp = new THREE.Group()
    grp.add(createOrbitRing({ radius: d.r, tube: 0.055, color: d.color, opacity: 0.62, radialSegments: 6, tubularSegments: 48 }))
    const spokeGeo = new THREE.BoxGeometry(0.045, d.r * 1.72, 0.045)
    const s1 = wire(spokeGeo, d.color, 0.5)
    const s2 = wire(spokeGeo, d.color, 0.5)
    s2.rotation.z = Math.PI / 2
    grp.add(s1, s2)
    const hub = glow(glowTex, C.pale, 0.34, 0.85)
    grp.add(hub)
    grp.position.set(d.x, d.y, d.z)
    g.add(grp)
    gears.push({ grp, speed: d.speed, hub })
  }

  const pipePts = [
    [-2.35, -1.05, 0],
    [-1.2, -1.5, 0.2],
    [0, -1.68, 0.1],
    [1.2, -1.5, 0.2],
    [2.35, -1.05, 0],
  ]
  const boxes = pipePts.map((p, i) => {
    const box = wire(new THREE.BoxGeometry(0.3, 0.3, 0.3), i % 2 ? C.amber : C.gold, 0.55)
    box.position.set(p[0], p[1], p[2])
    g.add(box)
    const dot = glow(glowTex, C.pale, 0.28, 0.8, p[0], p[1] + 0.28, p[2])
    g.add(dot)
    return { box, dot, baseY: p[1], phase: i * 1.05 }
  })
  const flow = createEnergyStream({
    glowTex,
    points: pipePts,
    color: C.gold,
    radius: 0.02,
    opacity: 0.5,
    comets: 3,
    cometColor: C.pale,
    cometSize: 0.4,
    speed: 0.19,
    tubularSegments: 32,
  })
  g.add(flow.group)

  return {
    group: g,
    update(t, dt) {
      g.rotation.y = t * 0.14
      g.rotation.x = 0.1
      for (let i = 0; i < gears.length; i++) {
        const gr = gears[i]
        gr.grp.rotation.z += dt * gr.speed
        gr.hub.scale.setScalar(0.34 * (0.85 + 0.15 * Math.sin(t * 2.4 + i)))
      }
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i]
        b.box.position.y = b.baseY + Math.sin(t * 1.2 + b.phase) * 0.08
        b.box.rotation.y += dt * 0.5
        b.box.rotation.x += dt * 0.25
        b.dot.position.y = b.baseY + 0.28 + Math.sin(t * 1.2 + b.phase) * 0.08
      }
      flow.update(t, 1, 1)
    },
  }
}

// 5 – Branding & creative transforming visual forms
function buildBranding(glowTex) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 4.4, 0.28), glow(glowTex, C.warm, 1.5, 0.82))

  const shapes = []
  const defs = [
    { geo: new THREE.TorusGeometry(0.6, 0.075, 6, 26), color: C.gold, op: 0.62, angle: 0 },
    { geo: new THREE.BoxGeometry(0.95, 0.95, 0.95), color: C.amber, op: 0.5, angle: (Math.PI * 2) / 3 },
    { geo: new THREE.OctahedronGeometry(0.72, 0), color: C.pale, op: 0.62, angle: (Math.PI * 4) / 3 },
  ]
  defs.forEach((d, i) => {
    const mesh = wire(d.geo, d.color, d.op)
    mesh.position.set(Math.cos(d.angle) * 1.38, 0, Math.sin(d.angle) * 1.38)
    g.add(mesh)
    shapes.push({ mesh, phase: i * 1.5 })
  })
  const ring = createOrbitRing({ radius: 1.38, tube: 0.013, color: C.amber, opacity: 0.42 })
  ring.rotation.x = Math.PI / 2
  g.add(ring)

  return {
    group: g,
    update(t, dt) {
      g.rotation.y = t * 0.22
      g.rotation.x = 0.24 + Math.sin(t * 0.4) * 0.08
      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i]
        const morph = 0.82 + 0.22 * Math.sin(t * 1.5 + s.phase)
        s.mesh.scale.setScalar(morph)
        s.mesh.rotation.x += dt * (0.35 + i * 0.1)
        s.mesh.rotation.y += dt * (0.5 - i * 0.08)
        s.mesh.rotation.z += dt * 0.2
      }
      ring.rotation.z += dt * 0.25
    },
  }
}

// 6 – Cloud, email & security (floating cloud + faceted shield)
function buildCloudShield(glowTex) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 4.6, 0.3), glow(glowTex, C.warm, 1.5, 0.85))

  const shield = wire(new THREE.ConeGeometry(1.28, 1.9, 6, 2, true), C.gold, 0.58)
  shield.rotation.x = Math.PI
  shield.position.y = -0.18
  g.add(shield)
  const shieldInner = wire(new THREE.ConeGeometry(0.86, 1.3, 6, 1, true), C.amber, 0.34)
  shieldInner.rotation.x = Math.PI
  shieldInner.position.y = -0.12
  g.add(shieldInner)
  const core = wire(new THREE.OctahedronGeometry(0.4, 0), C.pale, 0.85)
  g.add(core)

  const cloudPuffs = [
    { x: -1.0, y: 0.75, s: 1.9, o: 0.15 },
    { x: -0.2, y: 1.05, s: 2.3, o: 0.16 },
    { x: 0.65, y: 0.95, s: 2.0, o: 0.14 },
    { x: 1.25, y: 0.62, s: 1.5, o: 0.12 },
    { x: 0.25, y: 0.58, s: 1.7, o: 0.12 },
  ].map((p, i) => {
    const sp = createGlowSprite(glowTex, { color: 0xffd08a, size: p.s, opacity: p.o })
    sp.position.set(p.x, p.y, -0.35 - i * 0.01)
    g.add(sp)
    return { sp, baseOp: p.o, baseSize: p.s, phase: i * 1.3 }
  })

  const orbit = createOrbitRing({ radius: 2.05, tube: 0.013, color: C.amber, opacity: 0.45 })
  orbit.rotation.x = 1.3
  orbit.rotation.y = 0.25
  g.add(orbit)
  const sats = [0, 1, 2].map((i) => {
    const sp = createGlowSprite(glowTex, { color: i === 1 ? C.pale : C.gold, size: 0.36, opacity: 0.9 })
    g.add(sp)
    return { sp, phase: (i * Math.PI * 2) / 3 }
  })

  return {
    group: g,
    update(t, dt) {
      g.rotation.y = t * 0.2
      g.rotation.x = 0.1 + Math.sin(t * 0.35) * 0.05
      shield.rotation.y += dt * 0.3
      shieldInner.rotation.y -= dt * 0.42
      core.rotation.y += dt * 0.5
      core.rotation.x += dt * 0.25
      orbit.rotation.z += dt * 0.22
      for (let i = 0; i < sats.length; i++) {
        const a = t * 0.55 + sats[i].phase
        sats[i].sp.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05 * Math.sin(1.3) * 0.5, Math.sin(a) * 2.05 * 0.72)
      }
      for (let i = 0; i < cloudPuffs.length; i++) {
        const p = cloudPuffs[i]
        p.sp.material.opacity = p.baseOp
        p.sp.scale.setScalar(p.baseSize * (0.96 + 0.04 * Math.sin(t * 0.9 + p.phase)))
      }
    },
  }
}

// 7 – Training & consulting digital knowledge environment
function buildKnowledge(glowTex) {
  const g = new THREE.Group()
  g.add(glow(glowTex, C.orange, 4.4, 0.28), glow(glowTex, C.warm, 1.6, 0.85))

  const pages = []
  for (let i = 0; i < 3; i++) {
    const y = -0.8 + i * 0.62
    const grp = new THREE.Group()
    const left = wire(new THREE.BoxGeometry(0.98, 0.055, 1.3), i === 1 ? C.gold : C.amber, 0.46)
    const right = wire(new THREE.BoxGeometry(0.98, 0.055, 1.3), i === 1 ? C.gold : C.amber, 0.46)
    left.position.x = -0.5
    right.position.x = 0.5
    left.rotation.z = 0.2
    right.rotation.z = -0.2
    grp.add(left, right)
    grp.position.set((i - 1) * 0.12, y, (i - 1) * 0.1)
    grp.rotation.y = (i - 1) * 0.34
    g.add(grp)
    pages.push({ grp, left, right, baseY: y, phase: i * 1.2 })
  }

  const rings = [
    { m: createOrbitRing({ radius: 1.85, tube: 0.014, color: C.gold, opacity: 0.5 }), rx: 1.2, ry: 0.2, sp: 0.3 },
    { m: createOrbitRing({ radius: 2.35, tube: 0.011, color: C.orange, opacity: 0.36 }), rx: 1.45, ry: -0.35, sp: -0.22 },
  ]
  rings.forEach((r) => {
    r.m.rotation.set(r.rx, r.ry, 0)
    g.add(r.m)
  })

  const sparks = []
  for (let i = 0; i < 7; i++) {
    const sp = glow(glowTex, i % 2 ? C.pale : C.gold, 0.34, 0.85)
    g.add(sp)
    sparks.push({ sp, phase: (i / 7) * Math.PI * 2, radius: 1.5 + (i % 3) * 0.4, speed: 0.35 + (i % 2) * 0.14, yOff: ((i % 3) - 1) * 0.55 })
  }

  return {
    group: g,
    update(t, dt) {
      g.rotation.y = t * 0.2
      g.rotation.x = 0.14
      for (let i = 0; i < pages.length; i++) {
        const p = pages[i]
        p.grp.position.y = p.baseY + Math.sin(t * 0.9 + p.phase) * 0.09
        p.grp.rotation.y = (i - 1) * 0.34 + Math.sin(t * 0.5 + p.phase) * 0.08
      }
      for (let i = 0; i < rings.length; i++) rings[i].m.rotation.z += dt * rings[i].sp
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i]
        const a = t * s.speed + s.phase
        s.sp.position.set(Math.cos(a) * s.radius, s.yOff + Math.sin(t * 1.4 + s.phase) * 0.25, Math.sin(a) * s.radius * 0.7)
      }
    },
  }
}

/**
 * SERVICES – "The Transformation".
 * One persistent golden environment morphs through eight relevant technology
 * forms as the Services sections / cards enter the viewport.
 */
export function create(api, config, group) {
  const glowTex = api.textures.glow
  const compact = api.settings.compact

  const formRoot = new THREE.Group()
  group.add(formRoot)

  // Persistent framing rings & halo for visual continuity between forms
  const halo = glow(glowTex, C.orange, 7.2, 0.2, 0, 0, -0.8)
  formRoot.add(halo)
  const frameA = createOrbitRing({ radius: 2.9, tube: 0.01, color: C.amber, opacity: 0.3 })
  frameA.rotation.set(1.25, 0.2, 0)
  const frameB = createOrbitRing({ radius: 3.6, tube: 0.008, color: C.gold, opacity: 0.22 })
  frameB.rotation.set(1.45, -0.3, 0)
  formRoot.add(frameA, frameB)

  const formsGroup = new THREE.Group()
  formRoot.add(formsGroup)

  const builders = [
    () => buildEcosystem(glowTex),
    () => buildAiCore(glowTex, compact),
    () => buildArchitecture(glowTex),
    () => buildNetwork(glowTex, glow, 97),
    () => buildAutomation(glowTex),
    () => buildBranding(glowTex),
    () => buildCloudShield(glowTex),
    () => buildKnowledge(glowTex),
  ]

  const forms = builders.map((build) => {
    const built = build()
    built.group.visible = false
    formsGroup.add(built.group)
    // Capture base opacities so visibility cross-fades scale every element
    const seen = new Set()
    const entries = []
    built.group.traverse((obj) => {
      const mat = obj.material
      if (!mat || Array.isArray(mat) || seen.has(mat)) return
      seen.add(mat)
      entries.push({ mat, base: mat.opacity })
    })
    return { ...built, entries, vis: 0 }
  })

  const dust = createParticleField({
    count: api.settings.lowPower ? 45 : compact ? 75 : 135,
    seed: 83,
    opacity: 0.66,
    colorA: C.gold,
    colorB: C.orange,
    bounds: { x: 13.5, y: 8, zMin: -12, zMax: 2.2 },
  })
  group.add(dust.points)

  const pos = { x: 3.5, y: 0.1, z: -0.3, s: 1.0 }

  function resolveTargetForm(f) {
    if (config.fixedForm !== null && config.fixedForm !== undefined) return config.fixedForm
    if (f.beat < 0 || f.beat === 0) return 0
    if (f.beat === 1) {
      const idx = Math.min(5, Math.floor(clamp01(f.beatProgress) * 6))
      return CARD_FORMS[idx]
    }
    if (f.beat === 2) return 3
    if (f.beat === 3) return 4
    return 0
  }

  function update(f) {
    const velBoost = Math.min(1, Math.abs(f.scrollVel) / 1800)

    /* Focal framing */
    const beat = f.beat >= 0 && !config.fixedForm ? Math.min(BEAT_TARGETS.length - 1, f.beat) : 0
    const progress = f.beat >= 0 && !config.fixedForm ? f.beatProgress : clamp01(f.scrollProgress * 4)
    const t = BEAT_TARGETS[beat]
    const drift = (progress - 0.5) * 0.55
    const tx = compact ? t.mx : t.x + drift
    const ty = compact ? t.my : t.y - drift * 0.35
    const tz = compact ? t.mz : t.z
    const ts = compact ? t.ms : t.s

    pos.x = damp(pos.x, tx, 1.8, f.dt)
    pos.y = damp(pos.y, ty, 1.8, f.dt)
    pos.z = damp(pos.z, tz, 1.8, f.dt)
    pos.s = damp(pos.s, ts, 1.9, f.dt)

    formRoot.position.set(
      pos.x + f.pointerX * 0.3,
      pos.y - f.pointerY * 0.22 + Math.sin(f.t * 0.5) * 0.08,
      pos.z,
    )
    formRoot.scale.setScalar(pos.s)
    formRoot.rotation.y = f.pointerX * 0.16
    formRoot.rotation.x = f.pointerY * 0.08

    frameA.rotation.z += f.dt * (0.12 + velBoost * 0.3)
    frameB.rotation.z -= f.dt * (0.09 + velBoost * 0.24)
    halo.material.opacity = 0.18 + 0.05 * Math.sin(f.t * 1.4) + velBoost * 0.04

    /* Morph active form */
    const target = resolveTargetForm(f)
    for (let i = 0; i < forms.length; i++) {
      const fm = forms[i]
      const goal = i === target ? 1 : 0
      fm.vis = damp(fm.vis, goal, goal > fm.vis ? 3.2 : 4.2, f.dt)
      const v = fm.vis
      if (v < 0.012) {
        fm.group.visible = false
        continue
      }
      fm.group.visible = true
      const ease = easeOutCubic(clamp01(v))
      fm.group.scale.setScalar(0.6 + 0.4 * ease)
      fm.group.rotation.y = (1 - ease) * 0.8
      for (let j = 0; j < fm.entries.length; j++) {
        const e = fm.entries[j]
        e.mat.opacity = e.base * Math.min(1, v)
      }
      fm.update(f.t, f.dt, f)
    }

    /* Dust */
    dust.update(f.t, f.pixelRatio, 0.82 + velBoost * 0.18)
    dust.points.rotation.y = f.t * 0.012 + f.scrollProgress * 0.85 + f.pointerX * 0.05
    dust.points.rotation.x = f.pointerY * 0.03

    api.cameraSet(
      f.pointerX * 0.8 + Math.sin(f.scrollProgress * 3.2) * 0.45,
      0.24 + f.pointerY * 0.4,
      (compact ? 12.7 : 11.0) - f.scrollProgress * 0.5,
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
