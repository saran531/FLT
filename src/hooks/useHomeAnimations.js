import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../utils/gsapSetup'

const DECODE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/**
 * Runs a non-destructive digital text decode animation on an element,
 * restoring its exact original text at completion without altering layout.
 */
function runTextDecode(el, durationMs = 680) {
  if (!el) return () => {}
  const original = el.dataset.decodeOriginal || el.textContent || ''
  if (!el.dataset.decodeOriginal) {
    el.dataset.decodeOriginal = original
  }

  let rafId = 0
  const start = performance.now()
  const len = original.length

  const tick = (now) => {
    const progress = Math.min(1, (now - start) / durationMs)
    const lockedCount = Math.floor(progress * len)
    let next = ''

    for (let i = 0; i < len; i++) {
      const ch = original[i]
      if (i < lockedCount || ch === ' ' || ch === '.' || ch === '&') {
        next += ch
      } else {
        next += DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)]
      }
    }

    el.textContent = next

    if (progress < 1) {
      rafId = window.requestAnimationFrame(tick)
    } else {
      el.textContent = original
    }
  }

  rafId = window.requestAnimationFrame(tick)

  return () => {
    window.cancelAnimationFrame(rafId)
    el.textContent = original
  }
}

/**
 * Orchestrates GSAP + ScrollTrigger entrance, text decode, clip-path reveals,
 * staggered cards, interactive spotlight, magnetic CTA attraction, 3D media tilt,
 * and smooth parallax exclusively for the Home page.
 */
export function useHomeAnimations(rootRef, showIntro) {
  // 1. Hero Entrance + Hero Text Decode (waits until EarthIntro finishes or is skipped)
  useEffect(() => {
    const root = rootRef.current
    if (!root || showIntro) return undefined

    const cleanups = []
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroItems = root.querySelectorAll('[data-hero-stagger]')
      const heroImage = root.querySelector('[data-hero-reveal-img]')
      const heroGlow = root.querySelector('.flt-hero-visual-glow')
      const decodeTarget = root.querySelector('[data-decode-hero]')

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (heroItems.length) {
        tl.fromTo(
          heroItems,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.09,
            clearProps: 'transform,opacity,visibility',
          },
        )
      }

      if (decodeTarget && window.matchMedia('(min-width: 768px)').matches) {
        tl.call(
          () => {
            cleanups.push(runTextDecode(decodeTarget, 700))
          },
          null,
          0.18,
        )
      }

      if (heroGlow) {
        tl.fromTo(
          heroGlow,
          { scale: 0.65, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.9, clearProps: 'transform,opacity,visibility' },
          '<0.08',
        )
      }

      if (heroImage) {
        tl.fromTo(
          heroImage,
          { clipPath: 'circle(0% at 50% 50%)', scale: 1.08, autoAlpha: 0.2 },
          {
            clipPath: 'circle(78% at 50% 50%)',
            scale: 1,
            autoAlpha: 1,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity,visibility',
          },
          '<0.06',
        )
      }
    })

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)

    return () => {
      window.clearTimeout(refreshTimer)
      cleanups.forEach((fn) => fn())
      mm.revert()
    }
  }, [rootRef, showIntro])

  // 2. Scroll-Triggered Reveals, Staggers, Text Decode, Parallax & Desktop Pointer FX
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const cleanups = []
    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
        canHover: '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop, canHover } = context.conditions

        // Staggered text groups on scroll
        root.querySelectorAll('[data-scroll-stagger-group]').forEach((group) => {
          const targets = group.querySelectorAll('[data-stagger-item]')
          if (!targets.length) return

          gsap.fromTo(
            targets,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.68,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: group,
                start: 'top 86%',
                once: true,
              },
            },
          )
        })

        // Scroll-triggered digital text decode on key gradient accents
        // (desktop only: glyph width changes can reflow headings on narrow screens)
        if (isDesktop) {
          root.querySelectorAll('[data-decode-scroll]').forEach((el) => {
            ScrollTrigger.create({
              trigger: el,
              start: 'top 88%',
              once: true,
              onEnter: () => {
                cleanups.push(runTextDecode(el, 620))
              },
            })
          })
        }

        // Circular clip-path image reveals (Why Core & Final CTA Growth Chart)
        root.querySelectorAll('[data-reveal-circle]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'circle(0% at 50% 50%)', scale: 0.9, autoAlpha: 0.15 },
            {
              clipPath: 'circle(76% at 50% 50%)',
              scale: 1,
              autoAlpha: 1,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'clipPath,transform,opacity,visibility',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            },
          )
        })

        // Diagonal clip-path image reveals (Intro, Our Work, Training, Resources)
        root.querySelectorAll('[data-reveal-diagonal]').forEach((el) => {
          gsap.fromTo(
            el,
            {
              clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)',
              scale: 1.05,
              autoAlpha: 0.25,
            },
            {
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              scale: 1,
              autoAlpha: 1,
              duration: 0.92,
              ease: 'power3.out',
              clearProps: 'clipPath,transform,opacity,visibility',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            },
          )
        })

        // Staggered Services, Empower & Why card grids (with subtle 3D entrance)
        root.querySelectorAll('[data-card-grid]').forEach((grid) => {
          const cards = grid.querySelectorAll('[data-card-item]')
          if (!cards.length) return

          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 30, rotateX: isDesktop ? 7 : 0, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              duration: 0.68,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: grid,
                start: 'top 85%',
                once: true,
              },
            },
          )
        })

        // Our Approach 5-step sequential choreography (badges + connector arrows)
        const approachGrid = root.querySelector('[data-approach-grid]')
        if (approachGrid) {
          const stepItems = approachGrid.querySelectorAll('[data-approach-step]')
          const circles = approachGrid.querySelectorAll('.flt-approach-circle')
          const lines = approachGrid.querySelectorAll('.flt-approach-arrow-line')

          const approachTl = gsap.timeline({
            scrollTrigger: {
              trigger: approachGrid,
              start: 'top 85%',
              once: true,
            },
          })

          if (stepItems.length) {
            approachTl.fromTo(
              stepItems,
              { autoAlpha: 0, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.58,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility',
              },
            )
          }

          if (circles.length) {
            approachTl.fromTo(
              circles,
              { scale: 0.72 },
              {
                scale: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: 'back.out(1.6)',
                clearProps: 'transform',
              },
              0.04,
            )
          }

          if (lines.length && isDesktop) {
            approachTl.fromTo(
              lines,
              { scaleX: 0, transformOrigin: 'left center' },
              {
                scaleX: 1,
                duration: 0.45,
                stagger: 0.1,
                ease: 'power2.out',
                clearProps: 'transform',
              },
              0.18,
            )
          }
        }

        // Smooth Parallax for Background Ambient Glows & Waves
        root.querySelectorAll('[data-parallax-bg]').forEach((bg) => {
          const section = bg.closest('section')
          if (!section) return
          const shift = isDesktop ? 14 : 6

          gsap.fromTo(
            bg,
            { yPercent: -shift },
            {
              yPercent: shift,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            },
          )
        })

        // Subtle Depth Parallax for Section Visuals
        root.querySelectorAll('[data-parallax-img]').forEach((imgWrap) => {
          const section = imgWrap.closest('section')
          if (!section) return
          const offset = isDesktop ? 18 : 8

          gsap.fromTo(
            imgWrap,
            { y: offset },
            {
              y: -offset,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            },
          )
        })

        // Desktop-only Interactive Pointer Effects (Spotlight, Magnetic CTAs, 3D Image/Card Tilt)
        if (canHover) {
          // A. Interactive Spotlight (zero React re-renders + cached rect via rAF)
          root.querySelectorAll('[data-spotlight-surface]').forEach((surface) => {
            let rafId = 0
            let nextX = 0
            let nextY = 0
            let rect = null

            const applySpotlight = () => {
              rafId = 0
              surface.style.setProperty('--spot-x', `${nextX}px`)
              surface.style.setProperty('--spot-y', `${nextY}px`)
            }

            const onPointerEnter = () => {
              rect = surface.getBoundingClientRect()
            }

            const onPointerMove = (e) => {
              if (!rect) rect = surface.getBoundingClientRect()
              nextX = e.clientX - rect.left
              nextY = e.clientY - rect.top
              surface.style.setProperty('--spot-opacity', '1')
              if (!rafId) {
                rafId = window.requestAnimationFrame(applySpotlight)
              }
            }

            const onPointerLeave = () => {
              rect = null
              surface.style.setProperty('--spot-opacity', '0')
            }

            surface.addEventListener('pointerenter', onPointerEnter, { passive: true })
            surface.addEventListener('pointermove', onPointerMove, { passive: true })
            surface.addEventListener('pointerleave', onPointerLeave)

            cleanups.push(() => {
              if (rafId) window.cancelAnimationFrame(rafId)
              surface.removeEventListener('pointerenter', onPointerEnter)
              surface.removeEventListener('pointermove', onPointerMove)
              surface.removeEventListener('pointerleave', onPointerLeave)
            })
          })

          // B. Magnetic CTA Buttons (cached rect on enter)
          root.querySelectorAll('[data-magnetic-btn]').forEach((btn) => {
            const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' })
            const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' })
            let rect = null

            const onPointerEnter = () => {
              rect = btn.getBoundingClientRect()
            }

            const onPointerMove = (e) => {
              if (!rect) rect = btn.getBoundingClientRect()
              const relX = (e.clientX - rect.left) / rect.width - 0.5
              const relY = (e.clientY - rect.top) / rect.height - 0.5
              xTo(relX * 14)
              yTo(relY * 10)
            }

            const onPointerLeave = () => {
              rect = null
              xTo(0)
              yTo(0)
            }

            btn.addEventListener('pointerenter', onPointerEnter, { passive: true })
            btn.addEventListener('pointermove', onPointerMove, { passive: true })
            btn.addEventListener('pointerleave', onPointerLeave)

            cleanups.push(() => {
              btn.removeEventListener('pointerenter', onPointerEnter)
              btn.removeEventListener('pointermove', onPointerMove)
              btn.removeEventListener('pointerleave', onPointerLeave)
            })
          })

          // C. Subtle 3D Tilt on Home Images & Why Cards (cached rect on enter)
          root.querySelectorAll('[data-tilt-target]').forEach((target) => {
            const maxTilt = Number(target.dataset.tiltMax || 5)
            const tiltScale = Number(target.dataset.tiltScale || 1.02)
            gsap.set(target, { transformPerspective: 900, transformStyle: 'preserve-3d' })

            const rxTo = gsap.quickTo(target, 'rotationX', { duration: 0.28, ease: 'power2.out' })
            const ryTo = gsap.quickTo(target, 'rotationY', { duration: 0.28, ease: 'power2.out' })
            const scaleTo = gsap.quickTo(target, 'scale', { duration: 0.32, ease: 'power2.out' })
            let rect = null

            const onPointerEnter = () => {
              rect = target.getBoundingClientRect()
            }

            const onPointerMove = (e) => {
              if (!rect) rect = target.getBoundingClientRect()
              const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
              const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
              rxTo(-ny * maxTilt)
              ryTo(nx * maxTilt)
              scaleTo(tiltScale)
            }

            const onPointerLeave = () => {
              rect = null
              rxTo(0)
              ryTo(0)
              scaleTo(1)
            }

            target.addEventListener('pointerenter', onPointerEnter, { passive: true })
            target.addEventListener('pointermove', onPointerMove, { passive: true })
            target.addEventListener('pointerleave', onPointerLeave)

            cleanups.push(() => {
              target.removeEventListener('pointerenter', onPointerEnter)
              target.removeEventListener('pointermove', onPointerMove)
              target.removeEventListener('pointerleave', onPointerLeave)
            })
          })
        }
      },
    )

    return () => {
      cleanups.forEach((fn) => fn())
      mm.revert()
    }
  }, [rootRef])
}
