import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip, useGSAP)
gsap.defaults({ ease: 'expo.out', duration: 1.2 })
ScrollTrigger.config({ ignoreMobileResize: true })

/** gsap.matchMedia conditions used across the site */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 768px)',
  mobile: '(max-width: 767px)',
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MQ.reduced).matches

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** Pad SplitText masks so ascenders, descenders and italics are not clipped. */
export function padMasks(split, pad = '0.14em', padX = '0.06em') {
  if (split?.masks?.length) gsap.set(split.masks, { padding: `${pad} ${padX}`, margin: `-${pad} -${padX}` })
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, Flip, useGSAP }
