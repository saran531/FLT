import * as THREE from 'three'

/* ==========================================================================
   Living Digital Universe – shared procedural scene helpers
   All helpers are allocation-light and register nothing globally; every
   geometry / material is owned by the scene that created it so disposeTree()
   can release GPU memory deterministically when a route changes.
   ========================================================================== */

export const C = {
  orange: 0xff6b00,
  amber: 0xff8c00,
  gold: 0xffc107,
  pale: 0xffd76a,
  warm: 0xfff3d6,
  ember: 0xd94f00,
}

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const lerp = (a, b, t) => a + (b - a) * t
export const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt))
export const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const easeOutCubic = (x) => {
  const t = 1 - clamp01(x)
  return 1 - t * t * t
}

/** Small deterministic PRNG so scenes look identical on every visit. */
export function makeRng(seed = 1) {
  let s = Math.abs(Math.floor(seed)) % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/* --------------------------------------------------------------------------
   Shared glow texture (owned by the engine, re-used by every scene)
   -------------------------------------------------------------------------- */
export function createGlowTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 250, 232, 1)')
  g.addColorStop(0.16, 'rgba(255, 222, 138, 0.96)')
  g.addColorStop(0.36, 'rgba(255, 160, 36, 0.52)')
  g.addColorStop(0.64, 'rgba(255, 107, 0, 0.18)')
  g.addColorStop(1, 'rgba(255, 90, 0, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = false
  return tex
}

/* --------------------------------------------------------------------------
   Additive soft-glow particle shader
   -------------------------------------------------------------------------- */
const POINT_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vTwinkle;
  varying float vMix;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.62 + 0.38 * sin(uTime * aSpeed + aPhase);
    vTwinkle = twinkle;
    vMix = fract(aPhase * 0.613 + 0.5);
    float dist = max(2.0, -mv.z);
    gl_PointSize = clamp(aSize * uSize * uPixelRatio / dist, 1.0, 46.0 * uPixelRatio) * (0.75 + 0.25 * twinkle);
    gl_Position = projectionMatrix * mv;
  }
`

const POINT_FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vTwinkle;
  varying float vMix;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    float glow = pow(soft, 2.1);
    vec3 col = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(col, glow * vTwinkle * uOpacity);
  }
`

function buildPoints(positions, sizes, phases, speeds, { colorA, colorB, size, opacity }) {
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1))

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uSize: { value: size },
    uOpacity: { value: opacity },
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
  }
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: POINT_VERTEX,
    fragmentShader: POINT_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(geo, material)
  points.frustumCulled = false
  return { points, material, uniforms, baseOpacity: opacity }
}

/**
 * Drifting depth dust / star particles inside a box volume.
 */
export function createParticleField({
  count = 120,
  bounds = { x: 13, y: 8, zMin: -12, zMax: 2.6 },
  colorA = C.gold,
  colorB = C.orange,
  size = 42,
  opacity = 0.7,
  seed = 7,
  minSize = 0.5,
  maxSize = 1.45,
}) {
  const rnd = makeRng(seed)
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const phases = new Float32Array(count)
  const speeds = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rnd() * 2 - 1) * bounds.x
    positions[i * 3 + 1] = (rnd() * 2 - 1) * bounds.y
    positions[i * 3 + 2] = lerp(bounds.zMin, bounds.zMax, rnd())
    sizes[i] = lerp(minSize, maxSize, rnd())
    phases[i] = rnd() * Math.PI * 2
    speeds[i] = 0.5 + rnd() * 1.6
  }

  const field = buildPoints(positions, sizes, phases, speeds, { colorA, colorB, size, opacity })
  return {
    points: field.points,
    material: field.material,
    update(t, pixelRatio, opacityMul = 1) {
      field.uniforms.uTime.value = t
      field.uniforms.uPixelRatio.value = pixelRatio
      field.uniforms.uOpacity.value = field.baseOpacity * opacityMul
    },
  }
}

/**
 * Points distributed over a Fibonacci sphere (globe landmass / digital dust).
 */
export function createSphereDots({
  count = 480,
  radius = 2.08,
  jitter = 0.035,
  colorA = C.gold,
  colorB = C.pale,
  size = 34,
  opacity = 0.9,
  seed = 11,
}) {
  const rnd = makeRng(seed)
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const phases = new Float32Array(count)
  const speeds = new Float32Array(count)
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i
    const rr = radius * (1 + (rnd() - 0.5) * 2 * jitter)
    positions[i * 3] = Math.cos(theta) * r * rr
    positions[i * 3 + 1] = y * rr
    positions[i * 3 + 2] = Math.sin(theta) * r * rr
    sizes[i] = 0.55 + rnd() * 0.7
    phases[i] = rnd() * Math.PI * 2
    speeds[i] = 0.6 + rnd() * 1.4
  }

  const field = buildPoints(positions, sizes, phases, speeds, { colorA, colorB, size, opacity })
  return {
    points: field.points,
    material: field.material,
    update(t, pixelRatio, opacityMul = 1) {
      field.uniforms.uTime.value = t
      field.uniforms.uPixelRatio.value = pixelRatio
      field.uniforms.uOpacity.value = field.baseOpacity * opacityMul
    },
  }
}

/* --------------------------------------------------------------------------
   Glow sprite, additive ring, wireframe mesh
   -------------------------------------------------------------------------- */
export function createGlowSprite(glowTex, { color = C.gold, size = 1, opacity = 0.9, depthTest = true } = {}) {
  const material = new THREE.SpriteMaterial({
    map: glowTex,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest,
    fog: false,
  })
  const sprite = new THREE.Sprite(material)
  sprite.scale.setScalar(size)
  sprite.userData.baseSize = size
  sprite.userData.baseOpacity = opacity
  return sprite
}

export function createOrbitRing({
  radius = 2,
  tube = 0.012,
  color = C.gold,
  opacity = 0.5,
  radialSegments = 4,
  tubularSegments = 96,
  additive = true,
} = {}) {
  const geometry = new THREE.TorusGeometry(radius, tube, radialSegments, tubularSegments)
  const material = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    depthWrite: false,
    fog: false,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.userData.baseOpacity = opacity
  return mesh
}

export function createWireMesh(geometry, color = C.gold, opacity = 0.5, { wireframe = true, additive = true, fog = false } = {}) {
  const material = new THREE.MeshBasicMaterial({
    color,
    wireframe,
    transparent: true,
    opacity,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    depthWrite: false,
    fog,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.userData.baseOpacity = opacity
  return mesh
}

/**
 * Thick additive tube along a smooth curve with glowing "comet" sprites
 * travelling along it. Used for all golden energy streams in the universe.
 */
export function createEnergyStream({
  glowTex,
  points,
  color = C.orange,
  radius = 0.018,
  opacity = 0.45,
  comets = 2,
  cometColor = C.gold,
  cometSize = 0.34,
  speed = 0.14,
  tubularSegments = 36,
  radialSegments = 4,
  reverse = false,
  cometAlpha = 1,
  curveType = 'catmullrom',
  tension = 0.5,
} = {}) {
  const group = new THREE.Group()
  const vectors = points.map((p) => (p.isVector3 ? p.clone() : new THREE.Vector3(p[0], p[1], p[2])))
  const curve = new THREE.CatmullRomCurve3(vectors, false, curveType, tension)

  const tubeGeo = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false)
  const tubeMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  })
  const tube = new THREE.Mesh(tubeGeo, tubeMat)
  tube.frustumCulled = false
  group.add(tube)

  const cometList = []
  const tmp = new THREE.Vector3()
  for (let i = 0; i < comets; i++) {
    const sprite = createGlowSprite(glowTex, { color: cometColor, size: cometSize, opacity: cometAlpha })
    group.add(sprite)
    cometList.push({
      sprite,
      offset: comets > 1 ? i / comets : 0.15 + (i * 0.23) % 0.5,
      speedMul: 0.85 + ((i * 37) % 10) * 0.03,
      phase: i * 1.7,
    })
  }

  const baseOpacity = opacity
  const handle = {
    group,
    curve,
    tube,
    tubeMat,
    comets: cometList,
    setIntensity(k) {
      const v = clamp01(k)
      group.visible = v > 0.008
      tubeMat.opacity = baseOpacity * v
      for (let i = 0; i < cometList.length; i++) {
        cometList[i].sprite.material.opacity = v * cometAlpha
      }
    },
    update(t, intensity = 1, speedMul = 1) {
      const v = intensity < 0 ? 0 : intensity > 1.25 ? 1.25 : intensity
      group.visible = v > 0.008
      tubeMat.opacity = baseOpacity * (v > 1 ? 1 : v)
      for (let i = 0; i < cometList.length; i++) {
        const c = cometList[i]
        let u = (c.offset + t * speed * speedMul * c.speedMul) % 1
        if (u < 0) u += 1
        const flow = reverse ? 1 - u : u
        curve.getPointAt(flow, tmp)
        c.sprite.position.copy(tmp)
        const edge = Math.sin(Math.PI * u)
        const pulse = 0.82 + 0.18 * Math.sin(t * 3.1 + c.phase)
        c.sprite.material.opacity = Math.min(1, v) * cometAlpha * (0.3 + 0.7 * Math.sqrt(edge)) * pulse
        c.sprite.scale.setScalar(cometSize * (0.78 + 0.26 * edge))
      }
    },
  }
  return handle
}

/** Release every geometry + material owned by a scene group. */
export function disposeTree(root) {
  if (!root) return
  root.traverse((obj) => {
    if (obj.geometry) {
      try {
        obj.geometry.dispose()
      } catch {
        /* ignore */
      }
    }
    const mat = obj.material
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        try {
          m?.dispose?.()
        } catch {
          /* ignore */
        }
      })
    } else if (mat) {
      try {
        mat.dispose?.()
      } catch {
        /* ignore */
      }
    }
  })
}
