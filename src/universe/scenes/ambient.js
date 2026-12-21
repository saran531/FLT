import * as THREE from 'three'
import {
  C,
  clamp01,
  damp,
  createParticleField,
  createGlowSprite,
  createOrbitRing,
  createWireMesh,
  createSphereDots,
  disposeTree,
} from './shared.js'

/**
 * AMBIENT – calm continuous "digital universe" backdrop for all remaining
 * routes (resources, legal, consultation etc.) so every page still lives in
 * the same connected world. Very light: 3 rings, a glow core, a small satellite
 * constellation and one dust point cloud.
 */
export function create(api, _config, group) {
  const glowTex = api.textures.glow
  const compact = api.settings.compact

  const cluster = new THREE.Group()
  group.add(cluster)

  const halo = createGlowSprite(glowTex, { color: C.orange, size: 6.4, opacity: 0.32 })
  cluster.add(halo)
  const flare = createGlowSprite(glowTex, { color: C.pale, size: 2.1, opacity: 0.75 })
  cluster.add(flare)

  const core = createWireMesh(new THREE.IcosahedronGeometry(0.62, 1), C.gold, 0.42)
  cluster.add(core)
  const inner = createWireMesh(new THREE.OctahedronGeometry(0.3, 0), C.pale, 0.7)
  cluster.add(inner)

  const rings = [
    { mesh: createOrbitRing({ radius: 1.9, tube: 0.014, color: C.amber, opacity: 0.5 }), rx: 1.15, ry: 0.35, speed: 0.16 },
    { mesh: createOrbitRing({ radius: 2.65, tube: 0.011, color: C.gold, opacity: 0.42 }), rx: 1.42, ry: -0.4, speed: -0.11 },
    { mesh: createOrbitRing({ radius: 3.45, tube: 0.009, color: C.orange, opacity: 0.3 }), rx: 0.65, ry: 0.85, speed: 0.08 },
  ]
  rings.forEach((r) => {
    r.mesh.rotation.set(r.rx, r.ry, 0)
    cluster.add(r.mesh)
  })

  const shellDots = createSphereDots({
    count: compact ? 34 : 64,
    radius: 1.95,
    colorA: C.gold,
    colorB: C.orange,
    size: 30,
    opacity: 0.8,
    seed: 23,
  })
  cluster.add(shellDots.points)

  const satellites = []
  const satCount = compact ? 4 : 6
  for (let i = 0; i < satCount; i++) {
    const sat = createGlowSprite(glowTex, {
      color: i % 2 ? C.gold : C.ember,
      size: 0.46,
      opacity: 0.85,
    })
    cluster.add(sat)
    satellites.push({ sprite: sat, angle: (i / satCount) * Math.PI * 2, radius: 2.5 + (i % 3) * 0.55, speed: 0.12 + (i % 2) * 0.05, yAmp: 0.5 + (i % 3) * 0.25 })
  }

  const dust = createParticleField({
    count: compact ? 50 : 110,
    seed: 31,
    opacity: 0.62,
    colorA: C.gold,
    colorB: C.orange,
  })
  group.add(dust.points)

  const pos = { x: 3.1, y: 0.15, z: -1.4 }
  const scale = { value: compact ? 0.62 : 0.92 }
  const rotY = { value: 0 }

  function update(f) {
    const tx = f.compact ? 0 : 3.15
    const ty = f.compact ? 1.5 : 0.15
    const tz = -1.6 - f.scrollProgress * 1.2
    const ts = f.compact ? 0.64 : 0.92

    pos.x = damp(pos.x, tx, 1.6, f.dt)
    pos.y = damp(pos.y, ty, 1.6, f.dt)
    pos.z = damp(pos.z, tz, 1.6, f.dt)
    scale.value = damp(scale.value, ts, 1.8, f.dt)

    cluster.position.set(
      pos.x + f.pointerX * 0.28,
      pos.y - f.pointerY * 0.22 + Math.sin(f.t * 0.5) * 0.12,
      pos.z,
    )
    cluster.scale.setScalar(scale.value)

    rotY.value += f.dt * 0.12 + f.scrollVel * 0.012
    cluster.rotation.y = rotY.value + f.pointerX * 0.18
    cluster.rotation.x = f.pointerY * 0.12

    core.rotation.y += f.dt * 0.32
    core.rotation.x += f.dt * 0.11
    inner.rotation.y -= f.dt * 0.5
    inner.rotation.z += f.dt * 0.22

    for (let i = 0; i < rings.length; i++) {
      const r = rings[i]
      r.mesh.rotation.z += f.dt * r.speed * (1 + Math.min(1, Math.abs(f.scrollVel) * 0.08))
    }

    for (let i = 0; i < satellites.length; i++) {
      const s = satellites[i]
      const a = s.angle + f.t * s.speed
      s.sprite.position.set(
        Math.cos(a) * s.radius,
        Math.sin(a * 1.3 + i) * s.yAmp,
        Math.sin(a) * s.radius * 0.72,
      )
      s.sprite.material.opacity = 0.55 + 0.35 * Math.sin(f.t * 1.8 + i * 1.3)
    }

    const pulse = 0.9 + 0.1 * Math.sin(f.t * 1.7)
    halo.scale.setScalar(6.4 * pulse)
    halo.material.opacity = 0.3 + 0.05 * Math.sin(f.t * 1.3)
    flare.material.opacity = 0.65 + 0.15 * Math.sin(f.t * 2.1)

    shellDots.update(f.t, f.pixelRatio)
    dust.update(f.t, f.pixelRatio, 0.85)
    dust.points.rotation.y = f.t * 0.012 + f.scrollProgress * 0.6 + f.pointerX * 0.04
    dust.points.rotation.x = f.pointerY * 0.03

    api.cameraSet(
      f.pointerX * 0.7 + Math.sin(f.scrollProgress * 2.4) * 0.35,
      0.25 + f.pointerY * 0.4,
      (f.compact ? 12.8 : 11.0) + (1 - clamp01(f.scrollProgress * 1.4)) * 0,
      pos.x * 0.14,
      pos.y * 0.12,
      0,
      1.8,
    )
  }

  return {
    update,
    dispose() {
      disposeTree(group)
    },
  }
}
