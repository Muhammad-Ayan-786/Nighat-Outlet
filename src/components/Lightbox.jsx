import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { useLenis } from '../lib/SmoothScroll'
import { img } from '../data/images'
import { categoryLabel } from '../data/collection'
import { whatsappLink } from '../data/site'
import { WhatsAppIcon } from './Footer'

/**
 * Accessible lightbox: modal dialog with focus trap, Escape to close,
 * arrow keys / swipe to navigate, and scroll locked underneath.
 */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null)
  const lenis = useLenis()
  const returnFocus = useRef(null)
  const touch = useRef(null)
  const item = items[index]
  const count = items.length
  const go = (dir) => onIndex((index + dir + count) % count)

  // Open: lock scroll, remember focus, animate in
  useEffect(() => {
    returnFocus.current = document.activeElement
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const reduced = prefersReducedMotion()
    gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0 : 0.5, ease: 'power2.out' })
    ref.current.querySelector('[data-close]')?.focus()
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
      returnFocus.current?.focus?.({ preventScroll: true })
    }
  }, [lenis])

  // Each slide: image curtain + caption rise
  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = ref.current
    const tl = gsap.timeline()
    tl.fromTo(root.querySelector('[data-lb-frame]'), { clipPath: 'inset(8% 8% 8% 8%)', opacity: 0.4 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1, ease: 'expo.out' })
      .fromTo(root.querySelector('[data-lb-img]'), { scale: 1.15 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, 0)
      .fromTo(root.querySelectorAll('[data-lb-text]'), { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, 0.1)
    return () => tl.kill()
  }, [index])

  // Keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        const f = ref.current.querySelectorAll('button, a[href]')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const onPointerDown = (e) => { touch.current = { x: e.clientX, y: e.clientY } }
  const onPointerUp = (e) => {
    if (!touch.current) return
    const dx = e.clientX - touch.current.x
    const dy = e.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
  }

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name}, ${categoryLabel(item.category)}`}
      className="invisible fixed inset-0 z-[160] flex flex-col bg-bg text-ink"
      data-lenis-prevent
    >
      <div className="wrap flex items-center justify-between py-4" style={{ minHeight: 'var(--header-h)' }}>
        <p className="label tabular-nums" aria-live="polite">
          <span className="text-gold-text">{String(index + 1).padStart(2, '0')}</span>
          <span className="mx-2 text-ink-soft">/</span>
          {String(count).padStart(2, '0')}
        </p>
        <button data-close type="button" onClick={onClose} className="label flex h-11 items-center gap-3" aria-label="Close">
          Close
          <span className="relative block h-4 w-4" aria-hidden="true">
            <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
            <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <div
        className="wrap grid min-h-0 flex-1 grid-rows-[1fr_auto] gap-6 pb-6 md:grid-cols-12 md:grid-rows-1 md:items-center md:gap-10 md:pb-10"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="relative min-h-0 h-full md:col-span-7 md:col-start-2">
          <div data-lb-frame className="img-frame absolute inset-0">
            <img
              data-lb-img
              key={item.id}
              src={img(item.image, 1600)}
              srcSet={`${img(item.image, 800)} 800w, ${img(item.image, 1600)} 1600w`}
              sizes="(min-width: 768px) 60vw, 100vw"
              alt={`${item.name}: ${item.note}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="overflow-hidden"><p data-lb-text className="label text-gold-text">{categoryLabel(item.category)}</p></div>
          <div className="overflow-hidden"><h2 data-lb-text className="t-h2 mt-2 md:mt-4">{item.name}</h2></div>
          <div className="overflow-hidden"><p data-lb-text className="mt-3 max-w-[34ch] text-ink-soft md:mt-6">{item.note}</p></div>
          <div className="mt-5 flex items-center gap-3 md:mt-10">
            <a
              href={whatsappLink(`Hello Nighat's Outlet, I'd love to know more about "${item.name}" (${categoryLabel(item.category)}).`)}
              target="_blank"
              rel="noreferrer"
              className="btn btn--solid !px-5"
            >
              <WhatsAppIcon /> Enquire
            </a>
            <button type="button" onClick={() => go(-1)} aria-label="Previous piece" className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full border border-line transition-colors hover:border-ink">
              <Arrow dir={-1} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next piece" className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full border border-line transition-colors hover:border-ink">
              <Arrow dir={1} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export function Arrow({ dir = 1, className = 'h-3 w-5' }) {
  return (
    <svg viewBox="0 0 20 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"
      style={{ transform: dir < 0 ? 'scaleX(-1)' : undefined }}>
      <path d="M0 6h19M14 1l5 5-5 5" />
    </svg>
  )
}
