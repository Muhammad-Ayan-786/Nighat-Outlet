import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap'

/**
 * Endless band of oversized type. Scroll velocity speeds it up
 * and flips its direction, then it eases back to cruising speed.
 */
export default function Marquee({ items, className = '', speed = 40, outline = false }) {
  const ref = useRef(null)

  useGSAP(() => {
    const track = ref.current.querySelector('[data-track]')
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: speed, repeat: -1 })
      let dir = 1
      const st = ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate(self) {
          const v = self.getVelocity()
          if (Math.abs(v) < 5) return
          dir = v < 0 ? -1 : 1
          const boost = gsap.utils.clamp(1, 6, Math.abs(v) / 250)
          gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true })
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2, ease: 'power2.out' })
        },
      })
      return () => st.kill()
    })
    return () => mm.revert()
  }, { scope: ref })

  const row = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={`font-display whitespace-nowrap px-[0.35em] ${i % 2 ? 'italic' : ''} ${outline && i % 2 === 0 ? 'outline-text' : ''}`}>
            {t}
          </span>
          <svg viewBox="0 0 20 20" className="h-[0.28em] w-[0.28em] shrink-0" aria-hidden="true">
            <path d="m10 0 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="var(--c-gold)" />
          </svg>
        </span>
      ))}
    </div>
  )

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div data-track className="flex w-max will-change-transform">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
