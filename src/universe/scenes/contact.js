import * as THREE from 'three'
import {
  C,
  clamp01,
  damp,
  createParticleField,
  createGlowSprite,
  createOrbitRing,
  createWireMesh,
  createEnergyStream,
  disposeTree,
} from './shared.js'

const BEAT_TARGETS = [
  { x: 3.4, y: 0.15, z: -0.6, s: 0.98, mx: 0, my: 0.95, mz: -3.2, ms: 0.72 }, // hero
  { x: -3.1, y: 0.0, z: -2.4, s: 0.92, mx: 0, my: 0.2, mz: -3.4, ms: 0.7 }, // info
  { x: 3.1, y: 0.0, z: -2.4, s: 0.92, mx: 0, my: 0.2, mz: -3.4, ms: 0.7 }, // form
  { x: 0.0, y: 0.05, z: -1.6, s: 0.9, mx: 0, my: 0.5, mz: -3.2, ms: 0.7 }, // closing
]

/**
 * CONTACT – "The Convergence".
 * Streams of golden energy from every corner of the universe curve into a
 * single central orb. As the visitor reaches the form, the environment calms,
 * becomes symmetric, and holds still around the core so the form is the focus.
 */
export function create(api, _config, group) {
  const glowTex = api.textures.glow
  const compact = api.settings.compact

  const convergence = new THREE.Group()
  group.add(convergence)

  /* ---------------- Central orb ---------------- */
  const halo = createGlowSprite(glowTex, { color: C.orange, size: 7.4, opacity: 0.36 })
  const haloInner = createGlowSprite(glowTex, { color: C.gold, size: 4.2, opacity: 0.22 })
  const flare = createGlowSprite(glowTex, { color: C.warm, size: 2.3, opacity: 0.95 })
  convergence.add(halo, haloInner, flare)

  const orbCore = createWireMesh(new THREE.IcosahedronGeometry(0.92, 1), C.gold, 0.5)
  const orbInner = createWireMesh(new THREE.OctahedronGeometry(0.42, 0), C.pale, 0.86)
  convergence.add(orbCore, orbInner)

  const rings = [
    { mesh: createOrbitRing({ radius: 1.7, tube: 0.014, color: C.gold, opacity: 0.46 }), rx: 1.2, ry: 0.25, speed: 0.16 },
    { mesh: createOrbitRing({ radius: 2.25, tube: 0.011, color: C.amber, opacity: 0.36 }), rx: 1.45, ry: -0.4, speed: -0.12 },
    { mesh: createOrbitRing({ radius: 2.9, tube: 0.009, color: C.orange, opacity: 0.26 }), rx: 0.7, ry: 0.9, speed: 0.09 },
  ]
  rings.forEach((r) => {
    r.mesh.rotation.set(r.rx, r.ry, 0)
    convergence.add(r.mesh)
  })

  /* ---------------- Incoming golden streams ---------------- */
  const STREAMS = [
    { pts: [[-9.5, 4.8, -5.5], [-5.6, 3.0, -3.2], [-2.3, 1.35, -1.2], [-0.55, 0.35, -0.1]], color: C.orange, speed: 0.09 },
    { pts: [[9.5, 4.5, -5.5], [5.8, 2.8, -3.2], [2.4, 1.3, -1.2], [0.55, 0.35, -0.1]], color: C.gold, speed: 0.085 },
    { pts: [[-9.2, -4.6, -5.2], [-5.4, -2.8, -3.0], [-2.2, -1.3, -1.2], [-0.55, -0.35, -0.1]], color: C.amber, speed: 0.095 },
    { pts: [[9.4, -4.8, -5.4], [5.6, -3.0, -3.1], [2.3, -1.4, -1.2], [0.55, -0.35, -0.1]], color: C.orange, speed: 0.08 },
    { pts: [[-4.5, 6.8, -4.8], [-2.6, 4.2, -2.8], [-1.0, 2.0, -1.1], [-0.25, 0.55, -0.06]], color: C.gold, speed: 0.1 },
    { pts: [[4.5, -6.8, -4.8], [2.6, -4.2, -2.8], [1.0, -2.0, -1.1], [0.25, -0.55, -0.06]], color: C.pale, speed: 0.09 },
  ]
  const streams = STREAMS.map((def, i) => {
    const s = createEnergyStream({
      glowTex,
      points: def.pts,
      color: def.color,
      radius: 0.024,
      opacity: 0.48,
      comets: 3,
      cometColor: i % 2 === 0 ? C.gold : C.pale,
      cometSize: 0.42,
      speed: def.speed,
      tubularSegments: 42,
      reverse: i % 2 === 1,
    })
    convergence.add(s.group)
    return s
  })

  /* ---------------- Arriving spark particles (converge to core) ---------------- */
  const VALUE_COUNT = compact ? 30 : 56
  const positions = new Float32Array(VALUE_COUNT * 3)
  const sizes = new Float32Array(VALUE_COUNT)
  const phases = new Float32Array(VALUE_COUNT)
  const speeds = new Float32Array(VALUE_COUNT)
  const seeds = []
  let seed = 131
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let i = 0; i < VALUE_COUNT; i++) {
    const angle = rnd() * Math.PI * 2
    const elevation = (rnd() - 0.5) * Math.PI
    seeds.push({
      angle,
      elevation,
      radius: 4.2 + rnd() * 3.8,
      speed: 0.12 + rnd() * 0.16,
      offset: rnd(),
      z: -0.8 - rnd() * 3.6,
    })
    sizes[i] = 0.4 + rnd() * 0.6
    phases[i] = rnd() * Math.PI * 2
    speeds[i] = 0.7 + rnd() * 1.3
  }

  const sparkGeo = new THREE.BufferGeometry()
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  sparkGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  sparkGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  sparkGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1))
  const sparkMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: 0.82 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      attribute float aSpeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float twinkle = 0.6 + 0.4 * sin(uTime * aSpeed + aPhase);
        vTwinkle = twinkle;
        float dist = max(2.0, -mv.z);
        gl_PointSize = clamp(aSize * 34.0 * uPixelRatio / dist, 1.0, 30.0 * uPixelRatio) * (0.75 + 0.25 * twinkle);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vTwinkle;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.0, d);
        float a = pow(soft, 2.0) * vTwinkle * uOpacity;
        gl_FragColor = vec4(1.0, 0.82, 0.42, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const sparks = new THREE.Points(sparkGeo, sparkMat)
  sparks.frustumCulled = false
  convergence.add(sparks)

  /* ---------------- Ambient dust ---------------- */
  const dust = createParticleField({
    count: api.settings.lowPower ? 45 : compact ? 75 : 130,
    seed: 137,
    opacity: 0.6,
    colorA: C.gold,
    colorB: C.orange,
    bounds: { x: 13.5, y: 8, zMin: -12, zMax: 2.2 },
  })
  group.add(dust.points)

  const pos = { x: 3.4, y: 0.15, z: -0.6, s: 0.98 }
  let calm = 0

  function update(f) {
    const velBoost = Math.min(1, Math.abs(f.scrollVel) / 1800)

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

    // Calm increases on the form beat, softening motion amplitude
    const calmTarget = beat === 2 ? 1 : beat === 3 ? 0.55 : 0.15
    calm = damp(calm, calmTarget, 2.2, f.dt)
    const motion = 1 - calm * 0.55

    convergence.position.set(
      pos.x + f.pointerX * (0.26 * motion),
      pos.y - f.pointerY * (0.2 * motion) + Math.sin(f.t * 0.5 * motion) * 0.08,
      pos.z,
    )
    convergence.scale.setScalar(pos.s)
    convergence.rotation.y = f.pointerX * 0.14 + Math.sin(f.t * 0.18 * motion) * 0.04
    convergence.rotation.x = f.pointerY * 0.07

    /* Orb */
    const pulse = 0.92 + 0.08 * Math.sin(f.t * 1.8)
    const breathe = 1 + Math.sin(f.t * 1.3) * 0.05 * motion
    halo.scale.setScalar(7.4 * pulse * breathe)
    halo.material.opacity = (0.3 + 0.06 * Math.sin(f.t * 1.4)) * (1 - calm * 0.18)
    haloInner.scale.setScalar(4.2 * pulse)
    haloInner.material.opacity = 0.2 + 0.04 * Math.sin(f.t * 2.1)
    flare.scale.setScalar(2.3 * (0.94 + 0.06 * Math.sin(f.t * 2.4)) * (1 - calm * 0.12))
    flare.material.opacity = 0.88 + 0.08 * Math.sin(f.t * 2.2)

    orbCore.rotation.y += f.dt * (0.3 - calm * 0.14)
    orbCore.rotation.x += f.dt * (0.12 - calm * 0.05)
    orbCore.material.opacity = 0.5
    orbInner.rotation.y -= f.dt * (0.5 - calm * 0.22)
    orbInner.rotation.z += f.dt * 0.18
    orbInner.material.opacity = 0.86

    for (let i = 0; i < rings.length; i++) {
      const r = rings[i]
      r.mesh.rotation.z += f.dt * r.speed * motion * (1 + velBoost * 0.4)
      r.mesh.material.opacity = r.mesh.userData.baseOpacity * (0.86 + 0.14 * Math.sin(f.t * 1.1 + i))
    }

    /* Streams (speed slows with calm, intensity stays warm) */
    const streamIntensity = 0.92 + 0.08 * Math.sin(f.t * 0.9)
    for (let i = 0; i < streams.length; i++) {
      streams[i].update(f.t, streamIntensity, motion * (1 + velBoost * 0.5))
    }

    /* Converging sparks */
    for (let i = 0; i < VALUE_COUNT; i++) {
      const s = seeds[i]
      const u = (s.offset + f.t * s.speed * motion) % 1
      // travel from outer radius to the core, with a spiral angle
      const r = s.radius * Math.pow(1 - u, 1.7) + 0.18
      const a = s.angle + u * 1.4
      positions[i * 3] = Math.cos(a) * Math.cos(s.elevation) * r
      positions[i * 3 + 1] = Math.sin(s.elevation) * r * 0.8
      positions[i * 3 + 2] = s.z * (1 - u * 0.75) + Math.sin(a) * r * 0.4
    }
    sparkGeo.attributes.position.needsUpdate = true
    sparkMat.uniforms.uTime.value = f.t
    sparkMat.uniforms.uPixelRatio.value = f.pixelRatio
    sparkMat.uniforms.uOpacity.value = 0.72 * motion

    /* Dust */
    dust.update(f.t, f.pixelRatio, (0.82 + velBoost * 0.18) * (1 - calm * 0.12))
    dust.points.rotation.y = f.t * 0.012 * motion + f.scrollProgress * 0.8 + f.pointerX * 0.05
    dust.points.rotation.x = f.pointerY * 0.03

    api.cameraSet(
      f.pointerX * 0.68 + Math.sin(f.scrollProgress * 2.8) * 0.36,
      0.24 + f.pointerY * 0.36,
      (compact ? 12.8 : 11.0) - f.scrollProgress * 0.5,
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
