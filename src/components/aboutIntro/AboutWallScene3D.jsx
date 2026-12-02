import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function lerp(a, b, t) {
  return a + (b - a) * clamp01(t)
}

function easeOutCubic(t) {
  const x = clamp01(t)
  return 1 - (1 - x) ** 3
}

function easeInOutCubic(t) {
  const x = clamp01(t)
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}

// Deterministic PRNG for procedural textures and organic fractures
function createSeededRng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/**
 * Generates realistic architectural plaster/concrete color & bump textures.
 */
function createPlasterTextures(trackTex) {
  const size = 512
  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = size
  colorCanvas.height = size
  const cCtx = colorCanvas.getContext('2d')

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = size
  bumpCanvas.height = size
  const bCtx = bumpCanvas.getContext('2d')

  cCtx.fillStyle = '#EFE7DA'
  cCtx.fillRect(0, 0, size, size)
  bCtx.fillStyle = '#808080'
  bCtx.fillRect(0, 0, size, size)

  const rng = createSeededRng(4207)

  // Subtle trowel limewash clouds
  for (let i = 0; i < 95; i += 1) {
    const x = rng() * size
    const y = rng() * size
    const r = 24 + rng() * 68
    const shade = rng() > 0.5 ? 'rgba(255,251,244,0.14)' : 'rgba(182,167,145,0.11)'
    const grad = cCtx.createRadialGradient(x, y, 2, x, y, r)
    grad.addColorStop(0, shade)
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    cCtx.fillStyle = grad
    cCtx.fillRect(x - r, y - r, r * 2, r * 2)

    const bShade = rng() > 0.5 ? 'rgba(165,165,165,0.15)' : 'rgba(95,95,95,0.15)'
    const bGrad = bCtx.createRadialGradient(x, y, 2, x, y, r)
    bGrad.addColorStop(0, bShade)
    bGrad.addColorStop(1, 'rgba(128,128,128,0)')
    bCtx.fillStyle = bGrad
    bCtx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  // Fine mineral grain & micro-pitting
  for (let i = 0; i < 3600; i += 1) {
    const x = rng() * size
    const y = rng() * size
    const s = 0.7 + rng() * 1.6
    const dark = rng() > 0.45
    cCtx.fillStyle = dark ? 'rgba(130,118,100,0.09)' : 'rgba(255,253,248,0.12)'
    cCtx.fillRect(x, y, s, s)
    bCtx.fillStyle = dark ? 'rgba(92,92,92,0.22)' : 'rgba(164,164,164,0.18)'
    bCtx.fillRect(x, y, s, s)
  }

  // Subtle architectural formwork seam lines
  cCtx.strokeStyle = 'rgba(148,134,114,0.16)'
  cCtx.lineWidth = 1.5
  bCtx.strokeStyle = 'rgba(85,85,85,0.35)'
  bCtx.lineWidth = 2
  ;[170, 342].forEach((pos) => {
    cCtx.beginPath()
    cCtx.moveTo(0, pos)
    cCtx.lineTo(size, pos)
    cCtx.stroke()
    bCtx.beginPath()
    bCtx.moveTo(0, pos)
    bCtx.lineTo(size, pos)
    bCtx.stroke()
  })

  const map = trackTex(new THREE.CanvasTexture(colorCanvas))
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.repeat.set(3.2, 1.8)
  map.colorSpace = THREE.SRGBColorSpace

  const bumpMap = trackTex(new THREE.CanvasTexture(bumpCanvas))
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.wrapT = THREE.RepeatWrapping
  bumpMap.repeat.set(3.2, 1.8)

  return { map, bumpMap }
}

/**
 * Generates coarse broken concrete/mortar aggregate texture for exposed wall thickness & rubble.
 */
function createConcreteCoreTexture(trackTex) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#9D9384'
  ctx.fillRect(0, 0, size, size)

  const rng = createSeededRng(8191)
  for (let i = 0; i < 2200; i += 1) {
    const x = rng() * size
    const y = rng() * size
    const r = 0.8 + rng() * 2.8
    const tone = rng()
    if (tone < 0.35) ctx.fillStyle = 'rgba(82,75,66,0.38)'
    else if (tone < 0.7) ctx.fillStyle = 'rgba(186,176,162,0.32)'
    else ctx.fillStyle = 'rgba(125,116,104,0.28)'
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  const tex = trackTex(new THREE.CanvasTexture(canvas))
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Generates woven high-vis fabric texture for safety vest & canvas work trousers.
 */
function createFabricTexture(trackTex, baseHex, weaveAlpha = 0.1) {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = baseHex
  ctx.fillRect(0, 0, size, size)

  ctx.fillStyle = `rgba(0,0,0,${weaveAlpha})`
  for (let y = 0; y < size; y += 4) {
    ctx.fillRect(0, y, size, 1.5)
  }
  ctx.fillStyle = `rgba(255,255,255,${weaveAlpha * 0.6})`
  for (let x = 0; x < size; x += 4) {
    ctx.fillRect(x, 0, 1.5, size)
  }

  const tex = trackTex(new THREE.CanvasTexture(canvas))
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(4, 4)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Generates an asymmetrical, organic plaster fracture texture (color + bump)
 * radiating from the hammer contact point with no symmetrical starbursts or yellow circles.
 */
function createAsymmetricalFractureTexture(trackTex, severity = 1) {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.clearRect(0, 0, size, size)
  const cx = size / 2
  const cy = size / 2
  const rng = createSeededRng(severity === 1 ? 1319 : 9941)

  // Local bruised plaster indentation around contact point
  const bruiseRadius = severity === 1 ? 26 : 64
  const bruise = ctx.createRadialGradient(cx, cy, 2, cx, cy, bruiseRadius)
  bruise.addColorStop(0, 'rgba(66, 56, 44, 0.72)')
  bruise.addColorStop(0.45, 'rgba(138, 126, 110, 0.38)')
  bruise.addColorStop(1, 'rgba(165, 152, 134, 0)')
  ctx.fillStyle = bruise
  ctx.beginPath()
  ctx.arc(cx, cy, bruiseRadius, 0, Math.PI * 2)
  ctx.fill()

  const drawOrganicBranch = (startX, startY, angle, length, width, depth) => {
    if (depth > 2 || length < 14) return
    const segments = Math.max(5, Math.floor(length / 18))
    let px = startX
    let py = startY
    let curAngle = angle

    const pts = [{ x: px, y: py }]
    for (let i = 0; i < segments; i += 1) {
      curAngle += (rng() - 0.5) * 0.52
      const step = (length / segments) * (0.72 + rng() * 0.55)
      px += Math.cos(curAngle) * step
      py += Math.sin(curAngle) * step
      pts.push({ x: px, y: py })

      if (depth < 2 && i > 0 && i < segments - 1 && rng() > 0.58) {
        const branchSide = rng() > 0.5 ? 1 : -1
        const subAngle = curAngle + branchSide * (0.42 + rng() * 0.52)
        drawOrganicBranch(px, py, subAngle, length * (0.42 + rng() * 0.25), width * 0.56, depth + 1)
      }
    }

    // Sunlit plaster edge lip for 3D crack depth
    ctx.strokeStyle = 'rgba(255, 252, 246, 0.45)'
    ctx.lineWidth = width + 1.4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(pts[0].x + 1.2, pts[0].y + 1.4)
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x + 1.2, pts[i].y + 1.4)
    ctx.stroke()

    // Inner grey-brown mortar edge
    ctx.strokeStyle = 'rgba(116, 104, 88, 0.65)'
    ctx.lineWidth = width + 0.9
    ctx.beginPath()
    ctx.moveTo(pts[0].x, pts[0].y)
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y)
    ctx.stroke()

    // Deep recessed fissure core
    ctx.strokeStyle = `rgba(38, 31, 24, ${depth === 0 ? 0.88 : 0.66})`
    ctx.lineWidth = Math.max(0.7, width)
    ctx.beginPath()
    ctx.moveTo(pts[0].x, pts[0].y)
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y)
    ctx.stroke()
  }

  if (severity === 1) {
    // Minor asymmetrical surface hairline cracks after punch 1
    const baseAngles = [-2.45, -0.35, 1.32, 2.75]
    baseAngles.forEach((ang, idx) => {
      drawOrganicBranch(
        cx + (rng() - 0.5) * 6,
        cy + (rng() - 0.5) * 6,
        ang + (rng() - 0.5) * 0.25,
        42 + idx * 14 + rng() * 24,
        1.9,
        1,
      )
    })
  } else {
    // Realistic asymmetrical structural fracture network after punch 2
    const primaryAngles = [-2.68, -1.78, -0.72, 0.18, 1.08, 2.08, 2.95]
    primaryAngles.forEach((ang, idx) => {
      const len = 180 + (idx % 3) * 65 + rng() * 95
      const thick = 3.2 + rng() * 1.4
      drawOrganicBranch(cx, cy, ang + (rng() - 0.5) * 0.22, len, thick, 0)
    })

    // Fine chipped plaster flakes near cavity rim
    for (let i = 0; i < 26; i += 1) {
      const a = rng() * Math.PI * 2
      const dist = 54 + rng() * 68
      const fx = cx + Math.cos(a) * dist
      const fy = cy + Math.sin(a) * dist
      ctx.fillStyle = rng() > 0.45 ? 'rgba(136,125,109,0.58)' : 'rgba(218,208,192,0.72)'
      ctx.beginPath()
      ctx.moveTo(fx, fy)
      ctx.lineTo(fx + (rng() - 0.5) * 18, fy + (rng() - 0.5) * 14)
      ctx.lineTo(fx + (rng() - 0.5) * 16, fy + (rng() - 0.5) * 18)
      ctx.closePath()
      ctx.fill()
    }
  }

  const tex = trackTex(new THREE.CanvasTexture(canvas))
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Generates soft radial dust texture for realistic 3D plaster dust dispersion.
 */
function createDustSpriteTexture(trackTex) {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(246, 239, 226, 0.78)')
  grad.addColorStop(0.45, 'rgba(226, 214, 196, 0.36)')
  grad.addColorStop(1, 'rgba(226, 214, 196, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const tex = trackTex(new THREE.CanvasTexture(canvas))
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createBacklightTexture(trackTex) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, 18, size * 0.5, size * 0.5, size * 0.48)
  grad.addColorStop(0, '#FFFDF7')
  grad.addColorStop(0.28, '#FFE8B8')
  grad.addColorStop(0.58, '#F59A28')
  grad.addColorStop(0.85, '#B84D08')
  grad.addColorStop(1, '#3D1A06')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const tex = trackTex(new THREE.CanvasTexture(canvas))
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Builds an irregular, asymmetrical jagged opening shape in the wall slab.
 */
function createOrganicBreachPoints() {
  const rng = createSeededRng(7713)
  const count = 28
  const pts = []
  for (let i = 0; i < count; i += 1) {
    const theta = (i / count) * Math.PI * 2
    const rx = 0.58 + (rng() - 0.5) * 0.24 + Math.cos(theta * 3) * 0.06
    const ry = 0.44 + (rng() - 0.5) * 0.18 + Math.sin(theta * 2) * 0.05
    pts.push({
      x: Math.cos(theta) * rx,
      y: Math.sin(theta) * ry,
    })
  }
  return pts
}

/**
 * Helper to create anatomical LatheGeometry limbs/torso profiles.
 */
function createAnatomicalLathe(profilePairs, radialSegs = 22) {
  const vectors = profilePairs.map(([r, y]) => new THREE.Vector2(r, y))
  return new THREE.LatheGeometry(vectors, radialSegs)
}

/**
 * Unified photorealistic 3D architectural scene:
 * - Anatomically proportioned miniature construction worker with PBR textures
 * - Realistic 3D plaster/concrete wall + floor with cast shadows
 * - Physical hammer impact indentation, asymmetrical fractures, falling 3D rubble, & warm light
 */
function AboutWallScene3D({ startTimeRef, isPausedRef, onImpactPoint, onFallback }) {
  const containerRef = useRef(null)
  const onImpactRef = useRef(onImpactPoint)

  useEffect(() => {
    onImpactRef.current = onImpactPoint
  }, [onImpactPoint])

  useEffect(() => {
    const host = containerRef.current
    if (!host) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      onFallback?.()
      return undefined
    }

    if (!renderer.getContext()) {
      renderer.dispose()
      onFallback?.()
      return undefined
    }

    const disposables = []
    const track = (obj) => {
      disposables.push(obj)
      return obj
    }

    const scene = new THREE.Scene()

    const width = host.clientWidth || 1000
    const height = host.clientHeight || 640
    const isNarrow = width < 640

    const camera = new THREE.PerspectiveCamera(isNarrow ? 39 : 33, width / height, 0.1, 40)
    const baseCamPos = new THREE.Vector3(0.05, 1.18, isNarrow ? 5.15 : 4.15)
    const baseLookAt = new THREE.Vector3(-0.02, 0.96, -0.15)
    camera.position.copy(baseCamPos)
    camera.lookAt(baseLookAt)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.02

    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    // Studio PBR environment reflection (optional enhancement)
    try {
      const pmrem = new THREE.PMREMGenerator(renderer)
      const roomEnv = new RoomEnvironment()
      const envRT = pmrem.fromScene(roomEnv, 0.04)
      scene.environment = envRT.texture
      scene.environmentIntensity = 0.55
      roomEnv.dispose()
      pmrem.dispose()
      track(envRT)
    } catch {
      // Proceed with direct three-point lighting if PMREM is unavailable
    }

    // Architectural Three-Point Lighting
    const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xbcae98, 0.85)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.2)
    keyLight.position.set(-2.6, 4.2, 3.8)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(isNarrow ? 1024 : 2048, isNarrow ? 1024 : 2048)
    keyLight.shadow.camera.near = 0.8
    keyLight.shadow.camera.far = 14
    keyLight.shadow.camera.left = -3.4
    keyLight.shadow.camera.right = 3.4
    keyLight.shadow.camera.top = 3.2
    keyLight.shadow.camera.bottom = -0.6
    keyLight.shadow.bias = -0.0004
    keyLight.shadow.normalBias = 0.018
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xeef4ff, 0.55)
    fillLight.position.set(3.2, 2.0, 2.4)
    scene.add(fillLight)

    // Warm golden-orange light spilling through the broken wall opening
    const breachBackLight = new THREE.PointLight(0xff9426, 0, 6.5, 1.45)
    breachBackLight.position.set(0.06, 1.06, -0.78)
    scene.add(breachBackLight)

    const breachRimLight = new THREE.SpotLight(0xffb838, 0, 6, Math.PI * 0.38, 0.65, 1.4)
    breachRimLight.position.set(0.06, 1.08, -1.1)
    breachRimLight.target.position.set(-0.35, 0.9, 0.45)
    scene.add(breachRimLight)
    scene.add(breachRimLight.target)

    // Textures & PBR Materials
    const plasterTex = createPlasterTextures(track)
    const concreteCoreTex = createConcreteCoreTexture(track)
    const vestTex = createFabricTexture(track, '#EA5E00', 0.14)
    const trouserTex = createFabricTexture(track, '#1F252F', 0.12)
    const shirtTex = createFabricTexture(track, '#2D3644', 0.1)
    const crack1Tex = createAsymmetricalFractureTexture(track, 1)
    const crack2Tex = createAsymmetricalFractureTexture(track, 2)
    const dustTex = createDustSpriteTexture(track)

    const plasterMat = track(
      new THREE.MeshStandardMaterial({
        map: plasterTex.map,
        bumpMap: plasterTex.bumpMap,
        bumpScale: 0.015,
        roughness: 0.88,
        metalness: 0.02,
      }),
    )

    const concreteEdgeMat = track(
      new THREE.MeshStandardMaterial({
        map: concreteCoreTex,
        bumpMap: concreteCoreTex,
        bumpScale: 0.035,
        roughness: 0.95,
        metalness: 0.02,
      }),
    )

    // Architectural Concrete Studio Floor
    const floorMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd9d0c1,
        map: plasterTex.map,
        bumpMap: plasterTex.bumpMap,
        bumpScale: 0.006,
        roughness: 0.78,
        metalness: 0.04,
      }),
    )
    const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(16, 10)), floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0, 1.5)
    floor.receiveShadow = true
    scene.add(floor)

    // Architectural Baseboard Plinth
    const plinth = new THREE.Mesh(
      track(new THREE.BoxGeometry(14, 0.14, 0.06)),
      track(new THREE.MeshStandardMaterial({ color: 0xd0c5b4, roughness: 0.82 })),
    )
    plinth.position.set(0, 0.07, -0.22)
    plinth.receiveShadow = true
    scene.add(plinth)

    // Wall Position Constants: front surface at z = -0.23, center contact at (0.04, 1.05, -0.23)
    const WALL_Z_FRONT = -0.23
    const WALL_THICKNESS = 0.24
    const CONTACT_X = 0.04
    const CONTACT_Y = 1.05

    // Warm sunlit architectural glow backdrop behind the broken wall
    const backBackdropTex = createBacklightTexture(track)
    const backBackdropMat = track(
      new THREE.MeshBasicMaterial({
        map: backBackdropTex,
      }),
    )
    const backBackdrop = new THREE.Mesh(track(new THREE.PlaneGeometry(3.2, 2.4)), backBackdropMat)
    backBackdrop.position.set(CONTACT_X, CONTACT_Y, -0.95)
    scene.add(backBackdrop)

    // 1. Intact Wall Slab (active before punch 2)
    const intactWall = new THREE.Mesh(
      track(new THREE.BoxGeometry(14, 5.2, WALL_THICKNESS)),
      plasterMat,
    )
    intactWall.position.set(0, 2.6, WALL_Z_FRONT - WALL_THICKNESS / 2)
    intactWall.receiveShadow = true
    scene.add(intactWall)

    // 2. Fractured Wall Slab with real extruded 3D organic hole (swapped in at punch 2)
    const breachPts = createOrganicBreachPoints()
    const wallShape = new THREE.Shape()
    wallShape.moveTo(-7, 0)
    wallShape.lineTo(7, 0)
    wallShape.lineTo(7, 5.2)
    wallShape.lineTo(-7, 5.2)
    wallShape.closePath()

    const holePath = new THREE.Path()
    breachPts.forEach((pt, idx) => {
      const hx = CONTACT_X + pt.x
      const hy = CONTACT_Y + pt.y
      if (idx === 0) holePath.moveTo(hx, hy)
      else holePath.lineTo(hx, hy)
    })
    holePath.closePath()
    wallShape.holes.push(holePath)

    const fracturedGeo = track(
      new THREE.ExtrudeGeometry(wallShape, {
        depth: WALL_THICKNESS,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.012,
        bevelSegments: 2,
      }),
    )
    // Material group 0 = front/back plaster, group 1 = extruded inner concrete thickness
    const fracturedWall = new THREE.Mesh(fracturedGeo, [plasterMat, concreteEdgeMat])
    fracturedWall.position.set(0, 0, WALL_Z_FRONT - WALL_THICKNESS)
    fracturedWall.receiveShadow = true
    fracturedWall.castShadow = true
    fracturedWall.visible = false
    scene.add(fracturedWall)

    // Fracture Decal Planes flush on wall surface
    const crack1Plane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1.1, 1.1)),
      track(
        new THREE.MeshStandardMaterial({
          map: crack1Tex,
          transparent: true,
          opacity: 0,
          roughness: 0.9,
          depthWrite: false,
        }),
      ),
    )
    crack1Plane.position.set(CONTACT_X, CONTACT_Y, WALL_Z_FRONT + 0.004)
    crack1Plane.visible = false
    scene.add(crack1Plane)

    const crack2Plane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(2.6, 2.6)),
      track(
        new THREE.MeshStandardMaterial({
          map: crack2Tex,
          transparent: true,
          opacity: 0,
          roughness: 0.9,
          depthWrite: false,
        }),
      ),
    )
    crack2Plane.position.set(CONTACT_X, CONTACT_Y, WALL_Z_FRONT + 0.006)
    crack2Plane.visible = false
    scene.add(crack2Plane)

    // 3D Physics Rubble Chunks (spawn inside broken cavity & fall to floor)
    const rubbleCount = isNarrow ? 8 : 14
    const rubbleRng = createSeededRng(5051)
    const rubbleItems = []
    for (let i = 0; i < rubbleCount; i += 1) {
      const rShape = new THREE.Shape()
      const rad = 0.045 + rubbleRng() * 0.065
      const sides = 5 + Math.floor(rubbleRng() * 3)
      for (let s = 0; s < sides; s += 1) {
        const a = (s / sides) * Math.PI * 2
        const rr = rad * (0.65 + rubbleRng() * 0.55)
        const px = Math.cos(a) * rr
        const py = Math.sin(a) * rr
        if (s === 0) rShape.moveTo(px, py)
        else rShape.lineTo(px, py)
      }
      rShape.closePath()
      const chunkGeo = track(
        new THREE.ExtrudeGeometry(rShape, {
          depth: 0.035 + rubbleRng() * 0.045,
          bevelEnabled: false,
        }),
      )
      chunkGeo.center()
      const chunkMesh = new THREE.Mesh(chunkGeo, [plasterMat, concreteEdgeMat])
      chunkMesh.castShadow = true
      chunkMesh.receiveShadow = true
      chunkMesh.visible = false
      scene.add(chunkMesh)

      const spreadAngle = rubbleRng() * Math.PI * 2
      rubbleItems.push({
        mesh: chunkMesh,
        pos: new THREE.Vector3(
          CONTACT_X + Math.cos(spreadAngle) * (0.04 + rubbleRng() * 0.25),
          CONTACT_Y + Math.sin(spreadAngle) * (0.04 + rubbleRng() * 0.2),
          WALL_Z_FRONT + 0.03,
        ),
        vel: new THREE.Vector3(
          Math.cos(spreadAngle) * (0.45 + rubbleRng() * 0.95),
          0.35 + rubbleRng() * 1.1,
          0.65 + rubbleRng() * 1.15,
        ),
        rotVel: new THREE.Vector3(
          (rubbleRng() - 0.5) * 9,
          (rubbleRng() - 0.5) * 9,
          (rubbleRng() - 0.5) * 9,
        ),
        radius: rad * 0.65,
        settled: false,
      })
    }

    // Lightweight 3D Dust Sprites
    const dustCount = isNarrow ? 10 : 18
    const dustRng = createSeededRng(3119)
    const dustItems = []
    for (let i = 0; i < dustCount; i += 1) {
      const spriteMat = track(
        new THREE.SpriteMaterial({
          map: dustTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        }),
      )
      const sprite = new THREE.Sprite(spriteMat)
      sprite.visible = false
      scene.add(sprite)
      const angle = dustRng() * Math.PI * 2
      dustItems.push({
        sprite,
        mat: spriteMat,
        origin: new THREE.Vector3(CONTACT_X, CONTACT_Y, WALL_Z_FRONT + 0.08),
        dir: new THREE.Vector3(
          Math.cos(angle) * (0.4 + dustRng() * 0.9),
          Math.sin(angle) * (0.3 + dustRng() * 0.7) - 0.15,
          0.25 + dustRng() * 0.6,
        ),
        baseScale: 0.16 + dustRng() * 0.26,
        forPunch1: i < 5,
      })
    }

    // =========================================================================
    // Realistic Sculpted Miniature Human Construction Worker (1:7.8 Proportions)
    // =========================================================================
    const skinMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xd9a782,
        roughness: 0.56,
        metalness: 0.01,
        sheen: 0.35,
        sheenRoughness: 0.75,
        sheenColor: new THREE.Color(0xffe1cb),
      }),
    )
    const hairMat = track(new THREE.MeshStandardMaterial({ color: 0x221d1a, roughness: 0.88 }))
    const eyeDarkMat = track(new THREE.MeshStandardMaterial({ color: 0x1b1917, roughness: 0.28 }))
    const lipMat = track(new THREE.MeshStandardMaterial({ color: 0xb5795b, roughness: 0.65 }))
    const helmetMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe6ac12,
        roughness: 0.3,
        metalness: 0.04,
        clearcoat: 0.38,
        clearcoatRoughness: 0.24,
      }),
    )
    const harnessMat = track(new THREE.MeshStandardMaterial({ color: 0x262a31, roughness: 0.76 }))
    const shirtMat = track(new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.86 }))
    const vestMat = track(new THREE.MeshStandardMaterial({ map: vestTex, roughness: 0.76 }))
    const reflectiveMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd9e0e6,
        roughness: 0.26,
        metalness: 0.48,
      }),
    )
    const trouserMat = track(new THREE.MeshStandardMaterial({ map: trouserTex, roughness: 0.88 }))
    const kneePadMat = track(new THREE.MeshStandardMaterial({ color: 0x141820, roughness: 0.74 }))
    const gloveMat = track(new THREE.MeshStandardMaterial({ color: 0x32373f, roughness: 0.68 }))
    const bootMat = track(new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.54 }))
    const soleMat = track(new THREE.MeshStandardMaterial({ color: 0x0e1014, roughness: 0.92 }))
    const hickoryMat = track(new THREE.MeshStandardMaterial({ color: 0x8f633e, roughness: 0.7 }))
    const steelMat = track(
      new THREE.MeshStandardMaterial({ color: 0xbac2ca, roughness: 0.26, metalness: 0.88 }),
    )

    const makePart = (geo, mat) => {
      const m = new THREE.Mesh(geo, mat)
      m.castShadow = true
      m.receiveShadow = true
      return m
    }

    const workerRoot = new THREE.Group()
    scene.add(workerRoot)

    // Pelvis / Hips (y = 0.84)
    const pelvis = new THREE.Group()
    pelvis.position.set(0, 0.84, 0)
    workerRoot.add(pelvis)

    const pelvisGeo = track(
      createAnatomicalLathe([
        [0.125, -0.06],
        [0.145, 0.0],
        [0.142, 0.07],
        [0.132, 0.1],
      ]),
    )
    const pelvisMesh = makePart(pelvisGeo, trouserMat)
    pelvisMesh.scale.set(1.08, 1, 0.76)
    pelvis.add(pelvisMesh)

    const belt = makePart(track(new THREE.CylinderGeometry(0.144, 0.144, 0.036, 22)), soleMat)
    belt.scale.set(1.08, 1, 0.78)
    belt.position.y = 0.08
    pelvis.add(belt)

    const buckle = makePart(track(new THREE.BoxGeometry(0.048, 0.038, 0.02)), steelMat)
    buckle.position.set(0, 0.08, 0.112)
    pelvis.add(buckle)

    // Anatomical Torso
    const torso = new THREE.Group()
    torso.position.set(0, 0.09, 0)
    pelvis.add(torso)

    const torsoGeo = track(
      createAnatomicalLathe([
        [0.132, 0.0],
        [0.142, 0.12],
        [0.168, 0.28],
        [0.186, 0.39],
        [0.16, 0.46],
        [0.085, 0.49],
      ]),
    )
    const shirtBody = makePart(torsoGeo, shirtMat)
    shirtBody.scale.set(1.12, 1, 0.74)
    torso.add(shirtBody)

    // High-vis vest body wrapping torso
    const vestGeo = track(
      createAnatomicalLathe([
        [0.139, 0.02],
        [0.149, 0.12],
        [0.176, 0.28],
        [0.191, 0.39],
        [0.164, 0.44],
      ]),
    )
    const vestBody = makePart(vestGeo, vestMat)
    vestBody.scale.set(1.12, 1, 0.77)
    torso.add(vestBody)

    // Center zipper & reflective strips
    const zipper = makePart(track(new THREE.BoxGeometry(0.014, 0.41, 0.014)), harnessMat)
    zipper.position.set(0, 0.23, 0.138)
    torso.add(zipper)

    const stripeLow = makePart(track(new THREE.CylinderGeometry(0.156, 0.151, 0.034, 24)), reflectiveMat)
    stripeLow.scale.set(1.13, 1, 0.79)
    stripeLow.position.y = 0.11
    torso.add(stripeLow)

    const stripeMid = makePart(track(new THREE.CylinderGeometry(0.175, 0.169, 0.034, 24)), reflectiveMat)
    stripeMid.scale.set(1.13, 1, 0.79)
    stripeMid.position.y = 0.24
    torso.add(stripeMid)

    ;[-0.09, 0.09].forEach((xPos) => {
      const shoulderStripe = makePart(track(new THREE.BoxGeometry(0.034, 0.16, 0.248)), reflectiveMat)
      shoulderStripe.position.set(xPos, 0.355, 0)
      torso.add(shoulderStripe)
    })

    // Sculpted Neck & Realistic Head (1:7.8 scale)
    const neckGeo = track(
      createAnatomicalLathe([
        [0.062, 0.0],
        [0.052, 0.045],
        [0.054, 0.095],
      ]),
    )
    const neck = makePart(neckGeo, skinMat)
    neck.position.y = 0.48
    torso.add(neck)

    const headGroup = new THREE.Group()
    headGroup.position.set(0, 0.565, 0.008)
    torso.add(headGroup)

    // Sculpted Cranium + Tapered Jaw
    const headGeo = track(
      createAnatomicalLathe([
        [0.0, 0.0],
        [0.058, 0.02],
        [0.088, 0.068],
        [0.096, 0.122],
        [0.092, 0.172],
        [0.064, 0.208],
        [0.0, 0.22],
      ], 26),
    )
    const cranium = makePart(headGeo, skinMat)
    cranium.scale.set(0.92, 1, 1.04)
    headGroup.add(cranium)

    // Neat dark hair at temples and back
    const hairCap = makePart(
      track(new THREE.SphereGeometry(0.095, 22, 16, 0, Math.PI * 2, 0.38, Math.PI * 0.58)),
      hairMat,
    )
    hairCap.scale.set(0.94, 0.98, 1.05)
    hairCap.position.set(0, 0.118, -0.012)
    headGroup.add(hairCap)

    // Realistic sculpted ears
    ;[-0.088, 0.088].forEach((xPos) => {
      const ear = makePart(track(new THREE.SphereGeometry(0.018, 12, 10)), skinMat)
      ear.scale.set(0.42, 1.15, 0.78)
      ear.position.set(xPos, 0.104, -0.006)
      headGroup.add(ear)
    })

    // Subtle nose bridge & tip
    const noseBridge = makePart(track(new THREE.CylinderGeometry(0.008, 0.013, 0.036, 10)), skinMat)
    noseBridge.position.set(0, 0.098, 0.095)
    noseBridge.rotation.x = -0.26
    headGroup.add(noseBridge)

    // Realistic deep-set eyes & natural brow ridge (NO cartoon white circles or boxes)
    ;[-0.03, 0.03].forEach((xPos) => {
      const iris = makePart(track(new THREE.SphereGeometry(0.0075, 10, 10)), eyeDarkMat)
      iris.position.set(xPos, 0.116, 0.087)
      headGroup.add(iris)

      const brow = makePart(track(new THREE.CapsuleGeometry(0.004, 0.02, 4, 8)), hairMat)
      brow.rotation.z = Math.PI / 2 + (xPos < 0 ? 0.08 : -0.08)
      brow.position.set(xPos, 0.132, 0.088)
      headGroup.add(brow)
    })

    // Natural determined mouth line
    const mouth = makePart(track(new THREE.CapsuleGeometry(0.0032, 0.022, 4, 8)), lipMat)
    mouth.rotation.z = Math.PI / 2
    mouth.position.set(0, 0.056, 0.086)
    headGroup.add(mouth)

    // Realistic Molded Safety Helmet
    const helmetGroup = new THREE.Group()
    helmetGroup.position.set(0, 0.146, -0.002)
    headGroup.add(helmetGroup)

    const shellGeo = track(
      createAnatomicalLathe([
        [0.108, 0.0],
        [0.111, 0.024],
        [0.106, 0.058],
        [0.084, 0.092],
        [0.044, 0.114],
        [0.0, 0.12],
      ], 26),
    )
    const helmetShell = makePart(shellGeo, helmetMat)
    helmetShell.scale.set(0.96, 1, 1.07)
    helmetGroup.add(helmetShell)

    const helmetRidge = makePart(track(new THREE.BoxGeometry(0.022, 0.02, 0.185)), helmetMat)
    helmetRidge.position.set(0, 0.112, 0.004)
    helmetGroup.add(helmetRidge)

    const helmetBrim = makePart(
      track(new THREE.CylinderGeometry(0.114, 0.122, 0.01, 24, 1, false, -Math.PI * 0.42, Math.PI * 0.84)),
      helmetMat,
    )
    helmetBrim.position.set(0, 0.002, 0.032)
    helmetBrim.rotation.x = 0.08
    helmetGroup.add(helmetBrim)

    const helmetRim = makePart(track(new THREE.CylinderGeometry(0.109, 0.109, 0.016, 26)), harnessMat)
    helmetRim.scale.set(0.96, 1, 1.07)
    helmetRim.position.y = -0.002
    helmetGroup.add(helmetRim)

    // Sculpted Arms & Gloved Hands
    function createHumanArm(side) {
      const shoulder = new THREE.Group()
      shoulder.position.set(side * 0.215, 0.4, 0)
      torso.add(shoulder)

      const deltoid = makePart(track(new THREE.SphereGeometry(0.052, 16, 14)), shirtMat)
      deltoid.scale.set(0.96, 1.1, 0.96)
      shoulder.add(deltoid)

      const upperArmGeo = track(
        createAnatomicalLathe([
          [0.042, -0.24],
          [0.047, -0.14],
          [0.052, -0.04],
          [0.048, 0.0],
        ]),
      )
      const upperArm = makePart(upperArmGeo, shirtMat)
      shoulder.add(upperArm)

      const elbow = new THREE.Group()
      elbow.position.set(0, -0.245, 0)
      shoulder.add(elbow)

      const elbowBlend = makePart(track(new THREE.SphereGeometry(0.039, 14, 12)), skinMat)
      elbow.add(elbowBlend)

      const forearmGeo = track(
        createAnatomicalLathe([
          [0.028, -0.22],
          [0.035, -0.11],
          [0.04, -0.02],
          [0.036, 0.0],
        ]),
      )
      const forearm = makePart(forearmGeo, skinMat)
      elbow.add(forearm)

      const cuff = makePart(track(new THREE.CylinderGeometry(0.034, 0.032, 0.045, 16)), harnessMat)
      cuff.position.y = -0.21
      elbow.add(cuff)

      const palm = makePart(track(new THREE.BoxGeometry(0.038, 0.068, 0.052)), gloveMat)
      palm.position.set(0, -0.258, 0.008)
      elbow.add(palm)

      const fingers = makePart(track(new THREE.CapsuleGeometry(0.017, 0.035, 4, 10)), gloveMat)
      fingers.rotation.x = Math.PI * 0.35
      fingers.position.set(side * -0.004, -0.285, 0.022)
      elbow.add(fingers)

      return { shoulder, elbow }
    }

    const leftArm = createHumanArm(-1)
    const rightArm = createHumanArm(1)

    // Forged Steel Construction Hammer gripped naturally by right gloved hand
    const hammerGroup = new THREE.Group()
    hammerGroup.position.set(-0.008, -0.268, 0.024)
    hammerGroup.rotation.x = Math.PI * 0.47
    rightArm.elbow.add(hammerGroup)

    const shaft = makePart(track(new THREE.CylinderGeometry(0.013, 0.015, 0.33, 14)), hickoryMat)
    shaft.position.y = 0.09
    hammerGroup.add(shaft)

    const rubberGrip = makePart(track(new THREE.CylinderGeometry(0.017, 0.018, 0.13, 14)), harnessMat)
    rubberGrip.position.y = -0.015
    hammerGroup.add(rubberGrip)

    // Forged claw hammer head via ExtrudeGeometry
    const headShape = new THREE.Shape()
    headShape.moveTo(-0.024, -0.02)
    headShape.lineTo(0.06, -0.02)
    headShape.lineTo(0.072, -0.026)
    headShape.lineTo(0.072, 0.026)
    headShape.lineTo(0.06, 0.02)
    headShape.lineTo(-0.02, 0.02)
    headShape.lineTo(-0.056, 0.006)
    headShape.lineTo(-0.052, -0.012)
    headShape.closePath()
    const forgedHeadGeo = track(
      new THREE.ExtrudeGeometry(headShape, {
        depth: 0.036,
        bevelEnabled: true,
        bevelThickness: 0.004,
        bevelSize: 0.004,
        bevelSegments: 2,
      }),
    )
    forgedHeadGeo.center()
    const forgedHead = makePart(forgedHeadGeo, steelMat)
    forgedHead.rotation.y = Math.PI / 2
    forgedHead.position.set(0, 0.258, 0.012)
    hammerGroup.add(forgedHead)

    // Strike-face target marker at front tip of forged hammer head
    const strikeTip = new THREE.Object3D()
    strikeTip.position.set(0, 0.258, 0.088)
    hammerGroup.add(strikeTip)

    // Sculpted Legs & Contoured Work Boots
    function createHumanLeg(side) {
      const hip = new THREE.Group()
      hip.position.set(side * 0.092, -0.04, 0)
      pelvis.add(hip)

      const thighGeo = track(
        createAnatomicalLathe([
          [0.054, -0.37],
          [0.064, -0.2],
          [0.075, -0.04],
          [0.068, 0.0],
        ]),
      )
      const thigh = makePart(thighGeo, trouserMat)
      hip.add(thigh)

      const knee = new THREE.Group()
      knee.position.set(0, -0.375, 0)
      hip.add(knee)

      const kneePad = makePart(track(new THREE.CylinderGeometry(0.062, 0.059, 0.095, 16)), kneePadMat)
      kneePad.scale.set(0.95, 1, 1.06)
      knee.add(kneePad)

      const shinGeo = track(
        createAnatomicalLathe([
          [0.044, -0.36],
          [0.054, -0.18],
          [0.058, -0.06],
          [0.054, 0.0],
        ]),
      )
      const shin = makePart(shinGeo, trouserMat)
      knee.add(shin)

      const ankle = new THREE.Group()
      ankle.position.set(0, -0.365, 0)
      knee.add(ankle)

      // Contoured leather work boot
      const bootShape = new THREE.Shape()
      bootShape.moveTo(-0.048, -0.055)
      bootShape.lineTo(0.115, -0.055)
      bootShape.quadraticCurveTo(0.135, -0.05, 0.132, -0.022)
      bootShape.quadraticCurveTo(0.11, 0.008, 0.055, 0.015)
      bootShape.lineTo(0.036, 0.065)
      bootShape.lineTo(-0.042, 0.065)
      bootShape.closePath()

      const bootGeo = track(
        new THREE.ExtrudeGeometry(bootShape, {
          depth: 0.078,
          bevelEnabled: true,
          bevelThickness: 0.008,
          bevelSize: 0.006,
          bevelSegments: 2,
        }),
      )
      bootGeo.translate(0, 0, -0.039)
      bootGeo.rotateY(Math.PI / 2)
      const bootUpper = makePart(bootGeo, bootMat)
      ankle.add(bootUpper)

      const sole = makePart(track(new THREE.BoxGeometry(0.092, 0.022, 0.195)), soleMat)
      sole.position.set(0, -0.058, 0.04)
      ankle.add(sole)

      return { hip, knee, ankle }
    }

    const leftLeg = createHumanLeg(-1)
    const rightLeg = createHumanLeg(1)

    // Animation loop synced with elapsed time
    let rafId = 0
    let lastTime = performance.now()
    let reportedImpact1 = false
    let reportedImpact2 = false
    let rubbleLaunched = false
    const impactVec = new THREE.Vector3()

    const reportExactWallOrigin = () => {
      impactVec.set(CONTACT_X, CONTACT_Y, WALL_Z_FRONT)
      impactVec.project(camera)
      const xPct = Math.max(25, Math.min(75, (impactVec.x + 1) * 50))
      const yPct = Math.max(25, Math.min(75, (-impactVec.y + 1) * 50))
      onImpactRef.current?.({ xPct, yPct })
    }

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)

      const now = performance.now()
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      if (isPausedRef.current) {
        renderer.render(scene, camera)
        return
      }

      const tMs = Math.max(0, now - startTimeRef.current)

      // Defaults: realistic walking stance on floor
      let posX = -3.8
      let posZ = 0.05
      let rotY = 1.24
      let pelvisY = 0.84
      let torsoRotX = 0
      let torsoRotY = 0
      let headRotX = 0
      let headRotY = 0

      let lHipX = 0
      let rHipX = 0
      let lKneeX = 0
      let rKneeX = 0

      let lShX = 0.06
      let lShZ = -0.1
      let lElbX = -0.22

      let rShX = -0.1
      let rShZ = 0.1
      let rElbX = -0.38

      let camShakeX = 0
      let camShakeY = 0
      let breachGlow = 0

      if (tMs < 480) {
        // Wall introduction
      } else if (tMs < 1700) {
        // Worker enters with realistic weight transfer & natural stride
        const walkProgress = easeOutCubic((tMs - 480) / 1160)
        posX = lerp(-3.15, -0.46, walkProgress)

        const strideFade = tMs < 1440 ? 1 : 1 - easeInOutCubic((tMs - 1440) / 260)
        const phase = ((tMs - 480) / 1000) * 9.4

        lHipX = Math.sin(phase) * 0.42 * strideFade
        rHipX = -Math.sin(phase) * 0.42 * strideFade
        lKneeX = Math.max(0, -Math.cos(phase)) * 0.48 * strideFade
        rKneeX = Math.max(0, Math.cos(phase)) * 0.48 * strideFade

        lShX = -Math.sin(phase) * 0.3 * strideFade + 0.06
        rShX = Math.sin(phase) * 0.2 * strideFade - 0.12
        lElbX = -0.22 - Math.abs(Math.sin(phase)) * 0.15 * strideFade
        rElbX = -0.38 - Math.abs(Math.cos(phase)) * 0.12 * strideFade

        pelvisY = 0.84 + Math.abs(Math.sin(phase)) * 0.026 * strideFade
        torsoRotY = Math.cos(phase) * 0.06 * strideFade

        if (tMs > 1440) {
          const turnT = easeInOutCubic((tMs - 1440) / 260)
          rotY = lerp(1.24, 1.46, turnT)
          headRotX = lerp(0, -0.12, turnT)
        }
      } else if (tMs < 2260) {
        // First Strike: Hammer makes direct contact with wall at z = -0.23
        posX = -0.46
        rotY = 1.46
        headRotX = -0.1

        if (tMs < 1920) {
          const p = easeOutCubic((tMs - 1700) / 220)
          pelvisY = lerp(0.84, 0.8, p)
          torsoRotY = lerp(0, -0.46, p)
          rShX = lerp(-0.12, -1.88, p)
          rShZ = lerp(0.1, -0.24, p)
          rElbX = lerp(-0.38, -1.02, p)
          lShX = lerp(0.06, -0.28, p)
        } else if (tMs < 2015) {
          const p = easeInOutCubic((tMs - 1920) / 95)
          pelvisY = lerp(0.8, 0.82, p)
          torsoRotY = lerp(-0.46, 0.45, p)
          torsoRotX = lerp(0, 0.08, p)
          rShX = lerp(-1.88, -1.32, p)
          rShZ = lerp(-0.24, 0.04, p)
          rElbX = lerp(-1.02, -0.1, p)
          lShX = lerp(-0.28, 0.2, p)
        } else {
          const p = easeOutCubic((tMs - 2015) / 245)
          pelvisY = lerp(0.82, 0.84, p)
          torsoRotY = lerp(0.45, 0.04, p)
          torsoRotX = lerp(0.08, 0, p)
          rShX = lerp(-1.32, -0.32, p)
          rElbX = lerp(-0.1, -0.54, p)
          lShX = lerp(0.2, 0.08, p)
        }
      } else if (tMs < 2650) {
        // Brief pause inspecting impact dent
        const p = Math.sin(((tMs - 2260) / 390) * Math.PI)
        posX = -0.46
        rotY = 1.46
        torsoRotY = 0.04
        headRotX = -0.08 - p * 0.05
        rShX = -0.32
        rElbX = -0.54
      } else if (tMs < 3850) {
        // Second Strike: Stronger impact at exact same location -> wall fractures open
        if (tMs < 2955) {
          const p = easeOutCubic((tMs - 2650) / 305)
          posX = -0.46
          rotY = 1.46
          pelvisY = lerp(0.84, 0.77, p)
          torsoRotY = lerp(0.04, -0.7, p)
          torsoRotX = lerp(0, -0.08, p)
          headRotX = lerp(-0.08, -0.14, p)
          rShX = lerp(-0.32, -2.24, p)
          rShZ = lerp(0.1, -0.32, p)
          rElbX = lerp(-0.54, -1.18, p)
          lShX = lerp(0.08, -0.48, p)
        } else if (tMs < 3045) {
          const p = easeInOutCubic((tMs - 2955) / 90)
          posX = lerp(-0.46, -0.4, p)
          rotY = 1.46
          pelvisY = lerp(0.77, 0.81, p)
          torsoRotY = lerp(-0.7, 0.56, p)
          torsoRotX = lerp(-0.08, 0.14, p)
          rShX = lerp(-2.24, -1.34, p)
          rShZ = lerp(-0.32, 0.03, p)
          rElbX = lerp(-1.18, -0.08, p)
          lShX = lerp(-0.48, 0.28, p)
          breachGlow = lerp(0, 3.2, p)
        } else {
          // Worker steps back slightly while warm architectural light beams through opening
          const p = easeOutCubic((tMs - 3045) / 620)
          posX = lerp(-0.4, -1.02, p)
          posZ = lerp(0.05, 0.24, p)
          rotY = lerp(1.46, 0.96, p)
          pelvisY = lerp(0.81, 0.84, p)
          torsoRotY = lerp(0.56, 0.06, p)
          torsoRotX = lerp(0.14, 0, p)
          headRotY = lerp(0, 0.18, p)
          headRotX = lerp(-0.04, -0.12, p)

          const backStep = Math.sin(p * Math.PI * 2) * (1 - p)
          lHipX = backStep * 0.24
          rHipX = -backStep * 0.24
          lKneeX = Math.max(0, backStep) * 0.22
          rKneeX = Math.max(0, -backStep) * 0.22

          rShX = lerp(-1.34, -0.18, p)
          rShZ = lerp(0.03, 0.1, p)
          rElbX = lerp(-0.08, -0.46, p)
          lShX = lerp(0.28, 0.06, p)
          breachGlow = lerp(3.2, 5.2, p)
        }
      } else {
        const breathe = Math.sin((tMs - 3850) / 620) * 0.006
        posX = -1.02
        posZ = 0.24
        rotY = 0.96
        pelvisY = 0.84 + breathe
        torsoRotY = 0.06
        headRotY = 0.18
        headRotX = -0.12
        rShX = -0.18
        rElbX = -0.46
        breachGlow = 5.2
      }

      // Subtle camera shake impulses at impacts
      if (tMs >= 2000 && tMs < 2240) {
        const decay = 1 - (tMs - 2000) / 240
        camShakeX = Math.sin(tMs * 0.09) * 0.018 * decay
        camShakeY = Math.cos(tMs * 0.11) * 0.012 * decay
      } else if (tMs >= 3030 && tMs < 3440) {
        const decay = 1 - (tMs - 3030) / 410
        camShakeX = Math.sin(tMs * 0.085) * 0.036 * decay
        camShakeY = Math.cos(tMs * 0.105) * 0.024 * decay
      }

      camera.position.set(baseCamPos.x + camShakeX, baseCamPos.y + camShakeY, baseCamPos.z)
      camera.lookAt(baseLookAt)

      // Trigger Impact 1 surface mark
      if (!reportedImpact1 && tMs >= 2000) {
        reportedImpact1 = true
        crack1Plane.visible = true
        crack1Plane.material.opacity = 1
        reportExactWallOrigin()
      }

      // Trigger Impact 2 wall fracture + 3D falling rubble
      if (!reportedImpact2 && tMs >= 3030) {
        reportedImpact2 = true
        intactWall.visible = false
        fracturedWall.visible = true
        crack1Plane.visible = false
        crack2Plane.visible = true
        crack2Plane.material.opacity = 1
        rubbleLaunched = true
        rubbleItems.forEach((item) => {
          item.mesh.visible = true
          item.mesh.position.copy(item.pos)
        })
        reportExactWallOrigin()
      }

      // Update 3D Rubble Gravity Physics
      if (rubbleLaunched) {
        rubbleItems.forEach((item) => {
          if (item.settled) return
          item.vel.y -= 9.4 * dt
          item.pos.addScaledVector(item.vel, dt)
          item.mesh.rotation.x += item.rotVel.x * dt
          item.mesh.rotation.y += item.rotVel.y * dt
          item.mesh.rotation.z += item.rotVel.z * dt

          if (item.pos.y <= item.radius) {
            item.pos.y = item.radius
            if (Math.abs(item.vel.y) > 0.65) {
              item.vel.y = -item.vel.y * 0.28
              item.vel.x *= 0.55
              item.vel.z *= 0.55
              item.rotVel.multiplyScalar(0.45)
            } else {
              item.vel.set(0, 0, 0)
              item.rotVel.set(0, 0, 0)
              item.settled = true
            }
          }
          item.mesh.position.copy(item.pos)
        })
      }

      // Update Dust Dispersion Sprites
      dustItems.forEach((d) => {
        if (d.forPunch1) {
          if (tMs >= 2000 && tMs < 2750) {
            const p = (tMs - 2000) / 750
            d.sprite.visible = true
            d.sprite.position.set(
              d.origin.x + d.dir.x * p * 0.42,
              d.origin.y + d.dir.y * p * 0.35 - p * p * 0.14,
              d.origin.z + d.dir.z * p * 0.3,
            )
            const s = d.baseScale * (0.65 + p * 1.4)
            d.sprite.scale.set(s, s, 1)
            d.mat.opacity = Math.sin(p * Math.PI) * 0.42
          } else {
            d.sprite.visible = false
          }
        } else if (tMs >= 3030 && tMs < 4300) {
          const p = (tMs - 3030) / 1270
          d.sprite.visible = true
          d.sprite.position.set(
            d.origin.x + d.dir.x * p * 0.95,
            d.origin.y + d.dir.y * p * 0.72 - p * p * 0.28,
            d.origin.z + d.dir.z * p * 0.65,
          )
          const s = d.baseScale * (0.8 + p * 2.2)
          d.sprite.scale.set(s, s, 1)
          d.mat.opacity = Math.sin(p * Math.PI) * 0.48
        } else {
          d.sprite.visible = false
        }
      })

      workerRoot.position.set(posX, 0, posZ)
      workerRoot.rotation.y = rotY
      pelvis.position.y = pelvisY
      torso.rotation.set(torsoRotX, torsoRotY, 0)
      headGroup.rotation.set(headRotX, headRotY, 0)

      leftLeg.hip.rotation.x = lHipX
      rightLeg.hip.rotation.x = rHipX
      leftLeg.knee.rotation.x = lKneeX
      rightLeg.knee.rotation.x = rKneeX

      leftArm.shoulder.rotation.set(lShX, 0, lShZ)
      leftArm.elbow.rotation.x = lElbX

      rightArm.shoulder.rotation.set(rShX, 0, rShZ)
      rightArm.elbow.rotation.x = rElbX

      breachBackLight.intensity = breachGlow
      breachRimLight.intensity = breachGlow * 0.75

      renderer.render(scene, camera)
    }

    rafId = window.requestAnimationFrame(animate)

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(entry.contentRect.width, 1)
      const h = Math.max(entry.contentRect.height, 1)
      const narrow = w < 640
      camera.fov = narrow ? 39 : 33
      camera.aspect = w / h
      baseCamPos.z = narrow ? 5.15 : 4.15
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      if (reportedImpact1 || reportedImpact2) {
        reportExactWallOrigin()
      }
    })
    resizeObserver.observe(host)

    return () => {
      window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      disposables.forEach((item) => item.dispose?.())
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [onFallback, startTimeRef, isPausedRef])

  return <div ref={containerRef} className="flt-worker-3d-host" aria-hidden="true" />
}

export default AboutWallScene3D
