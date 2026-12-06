import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const GLOW = 'drop-shadow(0 0 18px rgba(14, 165, 233, 0.45))'

export function useTitleLight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lines = root.querySelectorAll<HTMLElement>('.title-line')
      const gradient = root.querySelector<HTMLElement>('.gradient-text')
      const aura = root.querySelector<HTMLElement>('.title-aura')
      const sparks = root.querySelectorAll<HTMLElement>('.title-spark')

      gsap.from(lines, {
        y: 28,
        opacity: 0,
        rotateX: -40,
        filter: 'blur(10px)',
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      })

      if (gradient) {
        gsap.to(gradient, {
          backgroundPosition: '200% 50%',
          duration: 5.5,
          repeat: -1,
          ease: 'none',
        })

        gsap.to(gradient, {
          filter: GLOW,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      if (aura) {
        gsap.to(aura, {
          opacity: 0.85,
          scale: 1.12,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      sparks.forEach((spark, index) => {
        gsap.to(spark, {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          delay: 1 + index * 0.55,
          repeat: -1,
          yoyo: true,
          repeatDelay: 1.8 + index * 0.4,
          ease: 'sine.inOut',
        })

        gsap.to(spark, {
          y: index % 2 === 0 ? -16 : 12,
          x: index % 2 === 0 ? 8 : -6,
          duration: 3 + index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    })

    return () => media.revert()
  }, [])

  return ref
}
