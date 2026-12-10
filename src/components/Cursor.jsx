import { useEffect, useRef, useState } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../lib/gsap'

/**
 * Custom cursor: a small dot plus a ring that trails it.
 * Over [data-cursor="view"] the ring grows and reads "View".
 * Over links and buttons it swells slightly.
 * Touch / coarse pointers keep the native cursor (component renders nothing).
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled || !isFinePointer()) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const reduced = prefersReducedMotion()
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 })
    const dx = gsap.quickTo(dot, 'x', { duration: reduced ? 0 : 0.12, ease: 'power3.out' })
    const dy = gsap.quickTo(dot, 'y', { duration: reduced ? 0 : 0.12, ease: 'power3.out' })
    const rx = gsap.quickTo(ring, 'x', { duration: reduced ? 0 : 0.5, ease: 'power3.out' })
    const ry = gsap.quickTo(ring, 'y', { duration: reduced ? 0 : 0.5, ease: 'power3.out' })

    let state = 'default'
    const setState = (next, text = 'View') => {
      if (next === state) return
      state = next
      label.textContent = text
      const d = reduced ? 0 : 0.5
      if (next === 'view') {
        gsap.to(ring, { width: 96, height: 96, backgroundColor: 'var(--c-ink)', borderColor: 'transparent', duration: d, ease: 'expo.out' })
        gsap.to(label, { autoAlpha: 1, scale: 1, duration: d * 0.8 })
        gsap.to(dot, { scale: 0, duration: 0.2 })
      } else if (next === 'link') {
        gsap.to(ring, { width: 58, height: 58, backgroundColor: 'transparent', borderColor: 'var(--c-gold)', duration: d })
        gsap.to(label, { autoAlpha: 0, scale: 0.6, duration: 0.2 })
        gsap.to(dot, { scale: 0.6, duration: 0.2 })
      } else {
        gsap.to(ring, { width: 36, height: 36, backgroundColor: 'transparent', borderColor: 'var(--c-ink)', duration: d })
        gsap.to(label, { autoAlpha: 0, scale: 0.6, duration: 0.2 })
        gsap.to(dot, { scale: 1, duration: 0.2 })
      }
    }

    const onMove = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
    }
    const onOver = (e) => {
      const t = e.target instanceof Element ? e.target : null
      const view = t?.closest('[data-cursor]')
      if (view) return setState('view', view.getAttribute('data-cursor-label') || 'View')
      if (t?.closest('a, button, [role="button"], input, select, textarea, label')) return setState('link')
      setState('default')
    }
    const onLeave = () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 })
    const onDown = () => gsap.to(ring, { scale: 0.85, duration: 0.2 })
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.4 })

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300]">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 grid place-items-center rounded-full border opacity-0"
        style={{ width: 36, height: 36, borderColor: 'var(--c-ink)' }}
      >
        <span ref={labelRef} className="label opacity-0 scale-50" style={{ color: 'var(--c-bg)', letterSpacing: '0.2em' }}>
          View
        </span>
      </div>
      <div ref={dotRef} className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full opacity-0" style={{ background: 'var(--c-ink)' }} />
    </div>
  )
}
