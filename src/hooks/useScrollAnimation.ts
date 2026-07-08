import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type AnimationType = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight'

const presets: Record<AnimationType, gsap.TweenVars> = {
  fadeUp: { y: 60, opacity: 0 },
  fadeIn: { opacity: 0 },
  scaleIn: { scale: 0.9, opacity: 0 },
  slideLeft: { x: -60, opacity: 0 },
  slideRight: { x: 60, opacity: 0 },
}

export function useScrollAnimation(
  type: AnimationType = 'fadeUp',
  delay = 0
) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(
      el,
      presets[type],
      {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [type, delay])

  return ref
}

export function useStaggerAnimation(
  selector: string,
  type: AnimationType = 'fadeUp',
  stagger = 0.15
) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const children = container.querySelectorAll(selector)
    if (!children.length) return

    gsap.fromTo(
      children,
      presets[type],
      {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === container) t.kill()
      })
    }
  }, [selector, type, stagger])

  return containerRef
}
