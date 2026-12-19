import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useMotion } from '../lib/motion'

export default function useSmoothScroll() {
  const motion = useMotion()

  useEffect(() => {
    if (!motion) return
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -20 } })
    const tick = (time) => lenis.raf(time * 1000)

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [motion])
}
