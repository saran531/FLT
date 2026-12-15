import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapSetup'

/**
 * Sets up GSAP ScrollTrigger Horizontal Scroll Storytelling sequences exclusively
 * for selected About Page narrative sections (`Our Story` and `Our Vision & Mission`),
 * leaving all other About sections with normal vertical scrolling and preserving
 * natural touch horizontal swipe or vertical fallback on smaller viewports.
 */
export function useAboutAnimations(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const sequences = root.querySelectorAll('[data-about-hscroll]')

      sequences.forEach((sectionEl) => {
        const trackEl = sectionEl.querySelector('[data-about-htrack]')
        if (!trackEl) return

        const getScrollDistance = () => {
          const viewportEl = sectionEl.querySelector('[data-about-hviewport]') || sectionEl
          return Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth)
        }

        if (getScrollDistance() <= 8) return

        const progressFill = sectionEl.querySelector('[data-about-hprogress]')
        const panels = trackEl.querySelectorAll('[data-about-hpanel]')
        const parallaxItems = trackEl.querySelectorAll('[data-about-hparallax]')

        const hTween = gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            pin: true,
            scrub: 0.85,
            start: 'top 64px',
            end: () => `+=${Math.max(420, getScrollDistance())}`,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressFill) {
                progressFill.style.transform = `scaleX(${Math.max(0.08, self.progress)})`
              }
            },
          },
        })

        // Sequential panel depth/elevation transitions linked cleanly to horizontal scroll
        panels.forEach((panel, idx) => {
          if (idx === 0) return
          gsap.fromTo(
            panel,
            { opacity: 0.62, scale: 0.96 },
            {
              opacity: 1,
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: hTween,
                start: 'left 88%',
                end: 'left 45%',
                scrub: true,
              },
            },
          )
        })

        // Subtle opposite horizontal parallax for visual artwork inside horizontal slides
        parallaxItems.forEach((item) => {
          gsap.fromTo(
            item,
            { x: 28 },
            {
              x: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: item.closest('[data-about-hpanel]') || trackEl,
                containerAnimation: hTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
        })
      })
    })

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)

    return () => {
      window.clearTimeout(refreshTimer)
      mm.revert()
    }
  }, [rootRef])
}
