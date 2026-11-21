import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { INDIA_COORDS, TAMIL_NADU_COORDS, MADURAI_COORDS } from '../../data/geoBoundaries'

function CameraController({
  active,
  cameraStateRef,
  veilRef,
  onStageChange,
  onTimelineComplete,
}) {
  const onStageRef = useRef(onStageChange)
  const onCompleteRef = useRef(onTimelineComplete)

  useEffect(() => {
    onStageRef.current = onStageChange
    onCompleteRef.current = onTimelineComplete
  }, [onStageChange, onTimelineComplete])

  useEffect(() => {
    if (!active || !cameraStateRef.current) return undefined

    const state = cameraStateRef.current
    const tl = gsap.timeline()

    // Scene 02: Rotate Earth & fly toward India (ONLY India outline visible)
    tl.call(() => onStageRef.current?.('india'))
    tl.to(state, {
      lat: INDIA_COORDS.lat + 0.5,
      lon: INDIA_COORDS.lon,
      alt: 760,
      tilt: 0,
      indiaBorderOpacity: 1,
      tnBorderOpacity: 0,
      maduraiBorderOpacity: 0,
      duration: 2.5,
      ease: 'power2.inOut',
    })

    // Scene 03: Continuous sweep southward into Tamil Nadu (ONLY Tamil Nadu outline visible)
    tl.call(() => onStageRef.current?.('tamil-nadu'))
    tl.to(state, {
      lat: TAMIL_NADU_COORDS.lat,
      lon: TAMIL_NADU_COORDS.lon,
      alt: 215,
      tilt: 8,
      indiaBorderOpacity: 0,
      tnBorderOpacity: 1,
      maduraiBorderOpacity: 0,
      cloudOpacity: 0.14,
      duration: 2.5,
      ease: 'power2.inOut',
    })

    // Scene 04: Continuous descent into Madurai, Tamil Nadu (ONLY Madurai outline visible)
    tl.call(() => onStageRef.current?.('madurai'))
    tl.to(state, {
      lat: MADURAI_COORDS.lat,
      lon: MADURAI_COORDS.lon,
      alt: 22,
      tilt: 22,
      indiaBorderOpacity: 0,
      tnBorderOpacity: 0,
      maduraiBorderOpacity: 1,
      cloudOpacity: 0,
      markerOpacity: 1,
      duration: 2.0,
      ease: 'power2.in',
    })

    tl.to(state, {
      lat: MADURAI_COORDS.lat,
      lon: MADURAI_COORDS.lon,
      alt: 1.5,
      tilt: 32,
      indiaBorderOpacity: 0,
      tnBorderOpacity: 0,
      maduraiBorderOpacity: 0.85,
      duration: 1.65,
      ease: 'power2.out',
    })

    // Scene 05: Final descent + brand reveal into homepage (All outlines fade out)
    tl.call(() => onStageRef.current?.('faithandlifetech'))
    tl.to(state, {
      alt: 0.95,
      tilt: 38,
      indiaBorderOpacity: 0,
      tnBorderOpacity: 0,
      maduraiBorderOpacity: 0,
      markerOpacity: 0,
      duration: 0.9,
      ease: 'power2.in',
    })

    if (veilRef.current) {
      tl.to(
        veilRef.current,
        {
          opacity: 1,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        '<0.15',
      )
    }

    tl.call(() => {
      onCompleteRef.current?.()
    })

    return () => {
      tl.kill()
    }
  }, [active, cameraStateRef, veilRef])

  return null
}

export default CameraController
