import { useEffect, useRef, useState } from 'react'
import { useLenis } from '../lib/SmoothScroll'

/**
 * Custom scrollbar (fine pointers only): a hairline track with a gold
 * gradient thumb. It widens on hover, can be dragged, and clicking the
 * track jumps there. Touch devices keep their native overlay scrollbar.
 */
export default function Scrollbar() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const drag = useRef(null)
  const idle = useRef(null)
  const lenis = useLenis()

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-scrollbar')
    const track = trackRef.current
    const thumb = thumbRef.current

    const measure = () => {
      const view = window.innerHeight
      const total = root.scrollHeight
      const max = Math.max(1, total - view)
      const h = Math.max(48, (view / total) * view)
      const y = (window.scrollY / max) * (view - h)
      thumb.style.height = `${h}px`
      thumb.style.transform = `translate3d(0, ${y}px, 0)`
      track.style.opacity = total <= view + 2 ? '0' : ''
    }
    const wake = () => {
      setActive(true)
      clearTimeout(idle.current)
      idle.current = setTimeout(() => !drag.current && setActive(false), 1200)
    }
    const onScroll = () => { measure(); wake() }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    return () => {
      root.classList.remove('has-scrollbar')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      ro.disconnect()
      clearTimeout(idle.current)
    }
  }, [enabled])

  const scrollToRatio = (ratio, immediate) => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const y = Math.min(max, Math.max(0, ratio * max))
    if (lenis) lenis.scrollTo(y, { immediate })
    else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
  }

  const onThumbDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const thumb = thumbRef.current
    thumb.setPointerCapture(e.pointerId)
    const rect = thumb.getBoundingClientRect()
    drag.current = { offset: e.clientY - rect.top }
    setActive(true)
  }
  const onThumbMove = (e) => {
    if (!drag.current) return
    const h = thumbRef.current.offsetHeight
    const ratio = (e.clientY - drag.current.offset) / (window.innerHeight - h)
    scrollToRatio(ratio, true)
  }
  const onThumbUp = () => { drag.current = null }
  const onTrackDown = (e) => {
    const h = thumbRef.current.offsetHeight
    scrollToRatio((e.clientY - h / 2) / (window.innerHeight - h), false)
  }

  if (!enabled) return null
  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      onPointerDown={onTrackDown}
      className={`group fixed top-0 right-0 z-[140] h-screen w-4 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
    >
      <div className="absolute top-0 right-[5px] h-full w-px bg-line" />
      <div
        ref={thumbRef}
        onPointerDown={onThumbDown}
        onPointerMove={onThumbMove}
        onPointerUp={onThumbUp}
        onPointerCancel={onThumbUp}
        className={`absolute top-0 right-[3px] rounded-full transition-[width,right] duration-300 ${active ? 'w-[5px] right-[3px]' : 'w-[3px] right-[4px]'} group-hover:w-[7px] group-hover:right-[2px]`}
        style={{ background: 'var(--grad-gold)', willChange: 'transform' }}
      />
    </div>
  )
}
