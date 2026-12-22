import { useHomeAnimations } from '../../hooks/useHomeAnimations'

/**
 * Lazily loaded wrapper around the Home GSAP motion layer so the decorative
 * animation bundle never blocks first paint or the critical hydration path.
 */
function HomeMotion({ rootRef, showIntro }) {
  useHomeAnimations(rootRef, showIntro)
  return null
}

export default HomeMotion
