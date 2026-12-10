import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../lib/gsap'

/**
 * Hand-drawn line art that draws itself with GSAP DrawSVG.
 * mode 'scroll' scrubs with scroll position; 'enter' plays once in view.
 */
function LineArt({ viewBox, children, className = '', mode = 'enter', duration = 2.6, strokeWidth = 1, label, style, ...rest }) {
  const ref = useRef(null)
  useGSAP(() => {
    const paths = ref.current.querySelectorAll('[data-draw]')
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      if (mode === 'scroll') {
        gsap.fromTo(paths, { drawSVG: '0%' }, {
          drawSVG: '100%', ease: 'none', stagger: 0.04,
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 35%', scrub: 1 },
        })
      } else {
        gsap.fromTo(paths, { drawSVG: '0%' }, {
          drawSVG: '100%', duration, ease: 'power2.inOut', stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        })
      }
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      fill="none"
      stroke="var(--c-gold)"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      {children}
    </svg>
  )
}

/** Two interlocking wedding bands with a solitaire on top. */
export function RingsMotif(props) {
  return (
    <LineArt viewBox="0 0 260 220" {...props}>
      <circle data-draw cx="100" cy="135" r="62" transform="rotate(-90 100 135)" />
      <circle data-draw cx="100" cy="135" r="55" transform="rotate(-90 100 135)" />
      <circle data-draw cx="160" cy="135" r="62" transform="rotate(90 160 135)" />
      <circle data-draw cx="160" cy="135" r="55" transform="rotate(90 160 135)" />
      <path data-draw d="M78 58 90 44h20l12 14-22 24z" />
      <path data-draw d="M78 58h44M90 44l10 14 10-14M100 58v24" />
      <path data-draw d="M136 34v-14M129 27h14M60 30l-8-8M150 52l8-8" />
    </LineArt>
  )
}

/** A long-stemmed rose with leaves and a bud. */
export function FloralMotif(props) {
  return (
    <LineArt viewBox="0 0 200 400" {...props}>
      <path data-draw d="M100 395C96 330 112 270 98 210S92 140 100 112" />
      <path data-draw d="M100 86c6-4 12 2 8 8-5 7-16 4-16-4 0-10 13-15 21-9 10 7 8 22-3 27-13 6-28-3-28-17 0-16 17-26 32-20" />
      <path data-draw d="M68 80c-8 20 12 42 32 40 22 0 40-20 32-42" />
      <path data-draw d="M72 70c2-18 20-26 32-20M108 46c16-2 30 12 26 28" />
      <path data-draw d="M100 120c-8 6-14 10-20 8M100 120c8 7 15 10 22 7" />
      <path data-draw d="M101 262c-21-10-39-6-51 8 16 10 36 6 51-8zM101 262q-25 2-51 8" />
      <path data-draw d="M98 190c20-14 40-14 54-4-14 14-36 16-54 4zM98 190q26-2 54-4" />
      <path data-draw d="M104 332c-16-14-34-16-46-8 12 14 32 18 46 8z" />
      <path data-draw d="M102 300c18-8 30-20 34-34" />
      <path data-draw d="M136 266c-6-4-6-14 0-18 6 4 6 14 0 18z" />
    </LineArt>
  )
}

/** Small mehndi-style paisley. */
export function PaisleyMotif(props) {
  return (
    <LineArt viewBox="0 0 200 240" {...props}>
      <path data-draw d="M110 220C50 220 20 170 30 120 40 70 90 40 130 50c40 10 50 60 20 80-20 14-50 0-44-24 4-16 24-18 30-6" />
      <path data-draw d="M108 204C62 202 42 162 50 124 58 86 96 66 126 72c28 6 34 40 14 52" />
      <path data-draw d="M110 220c30 0 60-10 70-40" />
      <path data-draw d="M70 150c6-10 18-10 22 0-4 10-16 10-22 0zM82 178c6-10 18-10 22 0-4 10-16 10-22 0zM64 120c6-10 18-10 22 0-4 10-16 10-22 0z" />
      <path data-draw d="M180 180c4-12 2-24-6-34M168 30c0 12-6 20-16 24M182 60c-10 4-16 12-16 22" />
    </LineArt>
  )
}

/** Needle and a looping thread (craft / alterations). */
export function NeedleMotif(props) {
  return (
    <LineArt viewBox="0 0 240 200" {...props}>
      <path data-draw d="M40 170 190 30" />
      <path data-draw d="M182 36c4-4 10-4 12 0s0 8-4 10" />
      <path data-draw d="M186 40C150 70 200 110 160 140s-80-20-110 10-10 50 20 40 30-50 0-60" />
    </LineArt>
  )
}

/** Horizontal ornament: hairlines either side of a diamond. */
export function Ornament({ className = '' }) {
  return (
    <LineArt viewBox="0 0 400 24" className={className} duration={1.8}>
      <path data-draw d="M0 12h176M224 12h176" />
      <path data-draw d="m200 2 10 10-10 10-10-10z" />
      <path data-draw d="M184 12h2M214 12h2" />
    </LineArt>
  )
}

/** A meandering vine that grows as you scroll (used down a timeline). */
export function VineMotif(props) {
  return (
    <LineArt viewBox="0 0 120 1000" mode="scroll" {...props}>
      <path data-draw d="M60 0C20 80 100 160 60 250S20 420 60 500s40 170 0 250-40 170 0 250" />
      <path data-draw d="M62 120c18-12 34-10 44 2-14 10-30 10-44-2zM58 370c-18-12-34-10-44 2 14 10 30 10 44-2zM62 620c18-12 34-10 44 2-14 10-30 10-44-2zM58 860c-18-12-34-10-44 2 14 10 30 10 44-2z" />
    </LineArt>
  )
}
