import { createElement, useRef } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP, MQ, padMasks } from '../lib/gsap'
import { img, srcSet } from '../data/images'
import { usePageTransition } from './Layout'

/**
 * Masked line / word / char reveal for headings and paragraphs.
 * - onMount: plays once on page enter (above the fold) instead of on scroll.
 * Reduced motion: text is simply shown.
 */
export function SplitReveal({
  as = 'div', children, className = '', type = 'lines', stagger = 0.08,
  delay = 0, onMount = false, start = 'top 85%', duration = 1.3, ...rest
}) {
  const ref = useRef(null)
  const { enterDelay } = usePageTransition()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const split = SplitText.create(ref.current, {
        type: type === 'chars' ? 'lines,chars' : type === 'words' ? 'lines,words' : 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          padMasks(self, '0.14em', type === 'chars' ? '0.14em' : '0.06em')
          const targets = type === 'chars' ? self.chars : type === 'words' ? self.words : self.lines
          return gsap.from(targets, {
            yPercent: 110,
            rotate: type === 'lines' ? 0 : 4,
            duration,
            stagger,
            ease: 'expo.out',
            delay: onMount ? enterDelay() + delay : delay,
            scrollTrigger: onMount ? undefined : { trigger: ref.current, start, once: true },
          })
        },
      })
      gsap.set(ref.current, { autoAlpha: 1 })
      return () => split.revert()
    })
    return () => mm.revert()
  }, { scope: ref })

  return createElement(as, { ref, className, ...rest }, children)
}

/** Simple fade-and-rise for small UI blocks. */
export function FadeUp({ as = 'div', children, className = '', delay = 0, y = 40, onMount = false, ...rest }) {
  const ref = useRef(null)
  const { enterDelay } = usePageTransition()
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.from(ref.current, {
        y, autoAlpha: 0, duration: 1.4, ease: 'expo.out',
        delay: onMount ? enterDelay() + delay : delay,
        scrollTrigger: onMount ? undefined : { trigger: ref.current, start: 'top 90%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return createElement(as, { ref, className, ...rest }, children)
}

/**
 * Editorial image frame.
 * - ratio: height / width (keeps layout stable while loading)
 * - parallax: scrubbed vertical drift of the image inside its frame (0 = off)
 * - reveal: clip-path curtain + scale-down when scrolled into view
 * - shape: 'rect' | 'arch' | 'oval'
 * - view: show "View" cursor
 */
export function Figure({
  src, alt, ratio = 1.3, parallax = 10, reveal = true, shape = 'rect', view = false,
  sizes = '(min-width: 768px) 50vw, 100vw', widths, className = '', imgClassName = '',
  priority = false, caption, frameStyle, cursorLabel, skew = true, ...rest
}) {
  const ref = useRef(null)

  useGSAP(() => {
    const frame = ref.current.querySelector('[data-frame]')
    const image = ref.current.querySelector('img')
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      if (reveal) {
        gsap.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        })
        gsap.from(image, {
          scale: 1.35, duration: 2, ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        })
      }
      if (parallax) {
        gsap.fromTo(image, { yPercent: -parallax }, {
          yPercent: parallax, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      }
    })
    return () => mm.revert()
  }, { scope: ref })

  const radius = shape === 'arch' ? 'var(--radius-arch)' : shape === 'oval' ? '50%' : 'var(--radius-sm)'

  return (
    <figure ref={ref} className={className} data-skew={skew ? '' : undefined} {...rest}>
      <div
        data-frame
        data-cursor={view ? 'view' : undefined}
        data-cursor-label={cursorLabel}
        className="img-frame"
        style={{ aspectRatio: `1 / ${ratio}`, borderRadius: radius, ...frameStyle }}
      >
        <img
          src={img(src, 1200)}
          srcSet={srcSet(src, widths)}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${parallax ? 'scale-[1.22]' : ''} ${imgClassName}`}
          style={{ willChange: parallax ? 'transform' : undefined }}
        />
      </div>
      {caption && <figcaption className="label mt-4 text-ink-soft">{caption}</figcaption>}
    </figure>
  )
}

/** Wraps children and drifts them on scroll at a given speed (negative = faster/up). */
export function Drift({ children, speed = 15, className = '', as = 'div', ...rest }) {
  const ref = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.fromTo(ref.current, { yPercent: speed }, {
        yPercent: -speed, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return createElement(as, { ref, className, ...rest }, children)
}

/** Editorial section marker: (01) —— Section name */
export function Eyebrow({ num, children, className = '', light = false }) {
  return (
    <p className={`eyebrow ${className}`} style={light ? { color: 'var(--c-on-image)' } : undefined}>
      {num && <span className="eyebrow__num" style={light ? { color: 'var(--c-on-image)' } : undefined}>({num})</span>}
      <span className="eyebrow__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}

/** Stacked editorial caption: number, name, then a quiet descriptor. */
export function Caption({ index, name, meta, className = '', as: Tag = 'p' }) {
  return (
    <Tag className={`mt-4 block ${className}`}>
      <span className="flex items-baseline gap-3">
        {index != null && (
          <span className="font-display text-sm italic text-gold-text">({typeof index === 'number' ? String(index).padStart(2, '0') : index})</span>
        )}
        <span className="font-display text-[clamp(1.25rem,1.9vw,1.75rem)] leading-tight">{name}</span>
      </span>
      {meta && (
        <span className="mt-1.5 flex items-center gap-2 text-sm text-ink-soft">
          <span className="inline-block h-px w-5 bg-current opacity-50" aria-hidden="true" />
          {meta}
        </span>
      )}
    </Tag>
  )
}

export { ScrollTrigger }
