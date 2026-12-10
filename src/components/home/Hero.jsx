import { useRef } from 'react'
import { gsap, SplitText, useGSAP, MQ, padMasks } from '../../lib/gsap'
import { IMAGES, img, srcSet } from '../../data/images'
import { SITE } from '../../data/site'
import { usePageTransition } from '../Layout'
import { FloralMotif } from '../Motifs'

/**
 * Full-screen hero.
 * Intro: a narrow window of the photograph opens to full bleed while the
 * name rises letter by letter. On scroll the image sinks and the two
 * words of the name drift apart.
 */
export default function Hero() {
  const ref = useRef(null)
  const { enterDelay } = usePageTransition()

  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    const mm = gsap.matchMedia()

    mm.add(MQ.motion, () => {
      const lines = q('[data-line]')
      const splits = lines.map((l) => SplitText.create(l, { type: 'chars', mask: 'chars' }))
      splits.forEach((s) => padMasks(s, '0.18em', '0.16em'))
      const chars = splits.flatMap((s) => s.chars)

      const tl = gsap.timeline({ delay: enterDelay() + 0.1 })
      tl.fromTo(q('[data-media]'),
        { clipPath: 'inset(34% 38% 34% 38%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'expo.inOut' })
        .fromTo(q('[data-media] img'), { scale: 1.7 }, { scale: 1, duration: 2.4, ease: 'expo.inOut' }, 0)
        .from(q('[data-shade]'), { opacity: 0, duration: 1.2, ease: 'power2.out' }, 1.1)
        .from(chars, { yPercent: 115, duration: 1.5, stagger: 0.045, ease: 'expo.out' }, 1.15)
        .from(q('[data-fade]'), { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out' }, 1.6)
        .from(q('[data-scroll-cue] span'), { scaleY: 0, transformOrigin: 'top', duration: 1, ease: 'expo.inOut' }, 1.9)

      // Scroll-out parallax
      const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to(q('[data-media-inner]'), { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: st })
      gsap.to(q('[data-line="1"]'), { xPercent: -12, ease: 'none', scrollTrigger: st })
      gsap.to(q('[data-line="2"]'), { xPercent: 10, ease: 'none', scrollTrigger: st })
      gsap.to(q('[data-copy]'), { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })

      return () => splits.forEach((s) => s.revert())
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-bg">
      <div data-media className="absolute inset-0 overflow-hidden">
        <div data-media-inner className="absolute inset-0 will-change-transform">
          <img
            src={img(IMAGES.gownLaceBack, 1600)}
            srcSet={srcSet(IMAGES.gownLaceBack, [640, 1000, 1600, 2400])}
            sizes="100vw"
            alt="A bride in a long-sleeved lace gown with an open back, standing at a sunlit window"
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_35%]"
          />
        </div>
        <div
          data-shade
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgb(20 17 15 / 0.38) 0%, rgb(20 17 15 / 0) 65%), linear-gradient(180deg, rgb(20 17 15 / 0.35) 0%, rgb(20 17 15 / 0) 30%, rgb(20 17 15 / 0.15) 55%, rgb(20 17 15 / 0.7) 100%)' }}
        />
        <div className="grain absolute inset-0" />
      </div>

      <FloralMotif
        className="pointer-events-none absolute right-[4vw] top-[14vh] hidden h-[56vh] w-auto opacity-80 md:block"
        strokeWidth={1.1}
        duration={3.4}
      />

      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-[max(2.5rem,6vh)] text-on-image">
        <p data-fade className="label mb-6 flex items-center gap-4">
          <span className="inline-block h-px w-10 bg-current opacity-60" />
          {SITE.tagline}<span className="hidden sm:inline">&nbsp;&middot; {SITE.city}</span>
        </p>

        <h1 id="hero-title" className="font-display leading-[0.8] tracking-[-0.045em]" style={{ fontSize: 'clamp(4.6rem, 18vw, 17.5rem)', textShadow: '0 0 60px rgb(20 17 15 / 0.25)', fontVariationSettings: "'opsz' 30" }}>
          <span data-line="1" className="block will-change-transform">Nighat&rsquo;s</span>
          <span data-line="2" className="block italic will-change-transform pl-[16vw] md:pl-[30vw]">Outlet</span>
        </h1>

        <div data-copy className="mt-8 flex items-end justify-between gap-8 md:mt-10">
          <p data-fade className="max-w-[30ch] text-[0.98rem] leading-relaxed opacity-90 md:max-w-[36ch] md:text-lg">
            Bridal gowns, lehengas and fine jewellery, chosen with care and fitted by hand in Johannesburg.
          </p>
          <div data-scroll-cue data-fade className="hidden shrink-0 items-center gap-4 sm:flex">
            <span className="label">Scroll</span>
            <span className="block h-14 w-px origin-top bg-current" />
          </div>
        </div>
      </div>
    </section>
  )
}
