import * as THREE from 'three'
import { createGlowTexture, disposeTree } from './scenes/shared.js'
import * as homeScene from './scenes/home.js'
import * as aboutScene from './scenes/about.js'
import * as servicesScene from './scenes/services.js'
import * as industriesScene from './scenes/industries.js'
import * as workScene from './scenes/work.js'
import * as contactScene from './scenes/contact.js'
import * as ambientScene from './scenes/ambient.js'

const SCENES = {
  home: homeScene,
  about: aboutScene,
  services: servicesScene,
  industries: industriesScene,
  work: workScene,
  contact: contactScene,
  ambient: ambientScene,
}

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v)

function detectQuality() {
  const w = window.innerWidth
  const compact = w < 768
  const cores = navigator.hardwareConcurrency || 4
  const mem = navigator.deviceMemory || 4
  const lowPower = w < 480 || cores <= 2 || mem <= 2
  const dpr = lowPower ? 1 : compact ? 1.25 : 1.5
  return { compact, lowPower, dpr }
}

/**
 * Creates the single WebGL "Living Digital Universe" engine.
 * Owns exactly one renderer, one rAF loop, one glow texture and one active
 * scene at a time. Throws if WebGL is unavailable so the caller can keep the
 * CSS fallback.
 */
export function createUniverseEngine(canvas, options = {}) {
  const quality = detectQuality()
  let firstFrameFired = false

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance',
    stencil: false,
    depth: true,
  })
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.shadowMap.enabled = false

  let dpr = quality.dpr
  renderer.setPixelRatio(dpr)
  renderer.setSize(window.innerWidth, window.innerHeight, false)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 90)
  camera.position.set(0, 0.2, 11)

  const glowTex = createGlowTexture()

  const settings = { compact: quality.compact, lowPower: quality.lowPower }
  const textures = { glow: glowTex }

  /* ---------------- Camera damping state ---------------- */
  const cam = {
    primed: false,
    x: 0,
    y: 0.2,
    z: 11,
    tx: 0,
    ty: 0,
    tz: 0,
  }
  const camGoal = { x: 0, y: 0.2, z: 11, tx: 0, ty: 0, tz: 0, lambda: 2 }

  const api = {
    settings,
    textures,
    camera,
    renderer,
    cameraSet(px, py, pz, tx, ty, tz, lambda = 2) {
      camGoal.x = px
      camGoal.y = py
      camGoal.z = pz
      camGoal.tx = tx
      camGoal.ty = ty
      camGoal.tz = tz
      camGoal.lambda = lambda
    },
  }

  /* ---------------- Shared frame state ---------------- */
  const frame = {
    t: 0,
    elapsed: 0,
    dt: 0.016,
    introActive: false,
    scrollProgress: 0,
    scrollVel: 0,
    pointerX: 0,
    pointerY: 0,
    beat: -1,
    beatProgress: 0,
    pixelRatio: dpr,
    compact: settings.compact,
    lowPower: settings.lowPower,
  }

  let activeScene = null
  let activeSceneKey = null
  let activeRoot = null

  let rafId = 0
  let running = false
  let disposed = false
  let lastNow = 0
  const startTime = performance.now()

  /* ---------------- Pointer input ---------------- */
  let pointerTargetX = 0
  let pointerTargetY = 0
  function onPointerMove(e) {
    if (e.pointerType === 'touch') return
    pointerTargetX = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1)
    pointerTargetY = clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1)
  }
  function onPointerLeave() {
    pointerTargetX = 0
    pointerTargetY = 0
  }

  /* A pointerdown is forwarded to the active scene only after the pointer
     position is refreshed. Scenes decide whether the click landed on a 3D
     object and never preventDefault, so page links / text selection keep
     working exactly as before. */
  function onPointerDown(e) {
    onPointerMove(e)
    if (frame.introActive || !activeScene) return
    try {
      activeScene.onPointerDown?.(e, frame)
    } catch {
      /* a scene must never break page interaction */
    }
  }

  /* ---------------- Scroll & beats ---------------- */
  let docScrollY = window.scrollY || window.pageYOffset || 0
  let lastScrollY = docScrollY
  let maxScroll = 1
  let beatEls = []
  let beatDirty = true
  let scrollVelTarget = 0

  function measureScrollBounds() {
    const doc = document.documentElement
    maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
  }

  function refreshBeats() {
    beatEls = Array.from(document.querySelectorAll('[data-universe-beat]')).sort((a, b) => {
      const ia = Number(a.getAttribute('data-universe-beat'))
      const ib = Number(b.getAttribute('data-universe-beat'))
      if (Number.isFinite(ia) && Number.isFinite(ib) && ia !== ib) return ia - ib
      return 0
    })
    beatDirty = false
  }

  function onScroll() {
    const y = window.scrollY || window.pageYOffset || 0
    docScrollY = y
    scrollVelTarget = y - lastScrollY
    lastScrollY = y
    beatDirty = true
    if (!running) {
      // While paused (hidden tab) still keep values fresh
      updateScrollProgress()
    }
  }

  function updateScrollProgress() {
    measureScrollBounds()
    frame.scrollProgress = clamp(docScrollY / maxScroll, 0, 1)
  }

  function computeBeat() {
    if (beatDirty) {
      refreshBeats()
      measureScrollBounds()
    }
    if (!beatEls.length) {
      frame.beat = -1
      frame.beatProgress = 0
      return
    }
    const vh = window.innerHeight
    const center = vh * 0.5
    let bestIndex = -1
    let bestProgress = 0
    let bestOrder = -1
    let nearestIndex = -1
    let nearestProgress = 0
    let nearestDistance = Infinity
    let nearestOrder = -1

    for (let i = 0; i < beatEls.length; i++) {
      const el = beatEls[i]
      const rect = el.getBoundingClientRect()
      if (rect.height <= 0 || rect.width <= 0) continue
      const order = Number(el.getAttribute('data-universe-beat'))
      const idx = Number.isFinite(order) ? order : i
      if (rect.top <= center && rect.bottom >= center) {
        if (idx > bestOrder) {
          bestOrder = idx
          bestIndex = idx
          bestProgress = clamp((center - rect.top) / rect.height, 0, 1)
        }
      } else {
        const dist = Math.min(Math.abs(center - rect.top), Math.abs(center - rect.bottom))
        if (dist < nearestDistance || (dist === nearestDistance && idx > nearestOrder)) {
          nearestDistance = dist
          nearestIndex = idx
          nearestProgress = clamp((center - rect.top) / rect.height, 0, 1)
          nearestOrder = idx
        }
      }
    }

    // Below the last section (for example over the footer) the centre is not
    // inside any beat: fall back to the nearest section, not the first one.
    if (bestIndex === -1 && nearestIndex !== -1) {
      bestIndex = nearestIndex
      bestProgress = nearestProgress
    }

    frame.beat = bestIndex
    frame.beatProgress = bestProgress
  }

  /* Rebuild beats whenever React updates the DOM (route change, lazy chunks). */
  let mutationObserver = null
  function onMutations() {
    beatDirty = true
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  }

  /* ---------------- Visibility / loop control ---------------- */
  function onVisibilityChange() {
    if (document.hidden) {
      stopLoop()
    } else if (!disposed) {
      lastNow = performance.now()
      lastScrollY = window.scrollY || 0
      onScroll()
      startLoop()
    }
  }

  function startLoop() {
    if (running || disposed) return
    running = true
    lastNow = performance.now()
    rafId = requestAnimationFrame(tick)
  }

  function stopLoop() {
    running = false
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  function onResize() {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / Math.max(1, h)
    camera.fov = camera.aspect < 0.85 ? 60 : camera.aspect < 1.2 ? 54 : 48
    camera.updateProjectionMatrix()
    measureScrollBounds()
    beatDirty = true
  }

  /* ---------------- Render loop ---------------- */
  function tick(now) {
    if (!running || disposed) return
    rafId = requestAnimationFrame(tick)

    let dt = (now - lastNow) / 1000
    lastNow = now
    if (dt > 0.1) dt = 0.1
    if (dt <= 0) dt = 0.001

    const elapsed = (now - startTime) / 1000
    frame.t = elapsed
    frame.elapsed = elapsed
    frame.dt = dt

    // Resize check (cheap)
    const w = window.innerWidth
    const h = window.innerHeight
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      onResize()
    }

    // Scroll + pointer smoothing
    frame.scrollVel = frame.scrollVel + (scrollVelTarget / Math.max(dt, 0.001) - frame.scrollVel) * Math.min(1, dt * 9)
    scrollVelTarget = 0
    updateScrollProgress()
    computeBeat()

    const pointerLambda = 1 - Math.exp(-6 * dt)
    frame.pointerX += (pointerTargetX - frame.pointerX) * pointerLambda
    frame.pointerY += (pointerTargetY - frame.pointerY) * pointerLambda

    frame.pixelRatio = dpr
    frame.compact = settings.compact
    frame.lowPower = settings.lowPower

    // While the Earth intro owns the screen, keep the universe idle (zero
    // extra GPU work). It wakes up together with the Home reveal.
    if (frame.introActive) return

    // Active scene update (this calls api.cameraSet)
    let sceneVisible = true
    if (activeScene) {
      activeScene.update(frame)
      if (typeof activeScene.isVisible === 'function') {
        try {
          sceneVisible = activeScene.isVisible(frame) !== false
        } catch {
          sceneVisible = true
        }
      }
    }

    // Camera damping
    if (!cam.primed) {
      cam.x = camGoal.x
      cam.y = camGoal.y
      cam.z = camGoal.z
      cam.tx = camGoal.tx
      cam.ty = camGoal.ty
      cam.tz = camGoal.tz
      cam.primed = true
    } else {
      const k = 1 - Math.exp(-camGoal.lambda * dt)
      cam.x += (camGoal.x - cam.x) * k
      cam.y += (camGoal.y - cam.y) * k
      cam.z += (camGoal.z - cam.z) * k
      cam.tx += (camGoal.tx - cam.tx) * k
      cam.ty += (camGoal.ty - cam.ty) * k
      cam.tz += (camGoal.tz - cam.tz) * k
    }
    camera.position.set(cam.x, cam.y, cam.z)
    camera.lookAt(cam.tx, cam.ty, cam.tz)

    // Light sections of the Home page are fully opaque. When the scene reports
    // that it is hidden there, skip the draw call entirely (the last frame is
    // already covered) while keeping the camera state fresh for the next reveal.
    if (!sceneVisible) return

    renderer.render(scene, camera)
    if (!firstFrameFired) {
      firstFrameFired = true
      try {
        options.onFirstFrame?.()
      } catch {
        /* ignore */
      }
    }
  }

  /* ---------------- Scene management ---------------- */
  function setScene(route) {
    if (disposed) return
    const key = route.key
    if (key === activeSceneKey) return
    activeSceneKey = key

    if (activeScene) {
      if (activeRoot) {
        scene.remove(activeRoot)
        try {
          activeScene.dispose()
        } catch {
          /* ignore */
        }
      }
      activeScene = null
      activeRoot = null
    }

    // Reset shared scene state before the next scene configures it.
    scene.fog = null
    scene.background = null

    // Home is the only physically-lit scene: filmic tone mapping and a
    // throttled shadow map give the solar system real depth without paying
    // for post-processing. Every other scene keeps the original flat look.
    const isHome = route.scene === 'home'
    const homeShadows = isHome && !settings.lowPower && !settings.compact
    renderer.toneMapping = isHome ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping
    renderer.toneMappingExposure = isHome ? 1.08 : 1
    renderer.shadowMap.enabled = homeShadows
    renderer.shadowMap.autoUpdate = !homeShadows
    if (homeShadows) renderer.shadowMap.needsUpdate = true

    const module = SCENES[route.scene] || SCENES.ambient
    const group = new THREE.Group()
    activeRoot = group
    scene.add(group)

    const config = {
      fixedForm: route.fixedForm ? route.form : null,
      form: route.form ?? null,
    }
    try {
      activeScene = module.create(api, config, group)
      if (!activeScene || typeof activeScene.update !== 'function') {
        activeScene = null
      }
    } catch (err) {
      // A single scene failing should never break the site
      console.warn('[FLT Universe] Scene failed to initialise:', err)
      scene.remove(group)
      disposeTree(group)
      activeRoot = null
      activeScene = null
      return
    }

    cam.primed = false
    beatDirty = true
    // First pointer frame shouldn't jump from the old scene
    if (activeScene) activeScene.update(frame)
  }

  function resetBeats() {
    beatDirty = true
  }

  /* ---------------- Listeners ---------------- */
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('pointerleave', onPointerLeave, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)

  if (typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver(onMutations)
    mutationObserver.observe(document.body, { childList: true, subtree: true })
  }

  onResize()
  startLoop()

  return {
    setScene,
    resetBeats,
    setIntro(active) {
      frame.introActive = !!active
    },
    dispose() {
      disposed = true
      stopLoop()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (mutationObserver) {
        mutationObserver.disconnect()
        mutationObserver = null
      }
      if (activeScene && activeRoot) {
        scene.remove(activeRoot)
        try {
          activeScene.dispose()
        } catch {
          /* ignore */
        }
      }
      activeScene = null
      activeRoot = null
      try {
        glowTex.dispose()
      } catch {
        /* ignore */
      }
      try {
        renderer.dispose()
      } catch {
        /* ignore */
      }
    },
  }
}
