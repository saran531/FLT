/**
 * Living Digital Universe – route map & shared lightweight state.
 *
 * This module is intentionally free of React and Three.js so it can be read by
 * the stage shell, the transition overlay and the WebGL engine without pulling
 * heavy dependencies into the initial bundle.
 */

const SERVICE_FORM_MAP = {
  '/services/website-application-development': 2,
  '/services/ai-business-solutions': 1,
  '/services/digital-marketing-seo': 3,
  '/services/branding-creative-design': 5,
  '/services/business-automation': 4,
  '/services/cloud-email-security': 6,
  '/training-consulting': 7,
}

/**
 * Resolve the universe scene that should live behind the current route.
 * @param {string} pathname
 */
export function getUniverseRoute(pathname = '/') {
  const path = (pathname || '/').replace(/\/+$/, '') || '/'

  if (path === '/') {
    return { scene: 'home', key: 'home', form: null, fixedForm: false }
  }
  if (path === '/about-us') {
    return { scene: 'about', key: 'about', form: null, fixedForm: false }
  }
  if (path === '/services') {
    return { scene: 'services', key: 'services', form: null, fixedForm: false }
  }
  if (SERVICE_FORM_MAP[path] !== undefined) {
    return { scene: 'services', key: `service-${SERVICE_FORM_MAP[path]}`, form: SERVICE_FORM_MAP[path], fixedForm: true }
  }
  if (path === '/industries') {
    return { scene: 'industries', key: 'industries', form: null, fixedForm: false }
  }
  if (path.startsWith('/industries/')) {
    return { scene: 'industries', key: 'industry-detail', form: null, fixedForm: false }
  }
  if (path === '/our-work') {
    return { scene: 'work', key: 'work', form: null, fixedForm: false }
  }
  if (path.startsWith('/our-work/')) {
    return { scene: 'work', key: 'work-detail', form: null, fixedForm: false }
  }
  if (path === '/contact') {
    return { scene: 'contact', key: 'contact', form: null, fixedForm: false }
  }
  return { scene: 'ambient', key: `ambient:${path}`, form: null, fixedForm: false }
}

/**
 * Mutable state read by the engine every frame. Kept outside React to avoid
 * re-renders from scroll / pointer / intro updates.
 */
export const universeState = {
  introActive: false,
}

/** Accent colours used for the CSS scene attribute (subtle per-scene tuning). */
export const SCENE_LABELS = {
  home: 'Universe Awakens',
  about: 'The Origin',
  services: 'The Transformation',
  industries: 'The Connection',
  work: 'The Creation',
  contact: 'The Convergence',
  ambient: 'Digital Universe',
}
