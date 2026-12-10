import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { IMAGES } from '../../data/images'
import { Figure, SplitReveal, Eyebrow, Caption } from '../Motion'
import { Arrow } from '../Lightbox'

/**
 * Two traditions. The headline sits on clean ground (never over a photo);
 * the two images are staggered with a gold ampersand turning between them.
 */
export default function Traditions() {
  const ref = useRef(null)

  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.fromTo(q('[data-amp]'), { rotate: -25, scale: 0.6, opacity: 0 }, {
        rotate: 10, scale: 1, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: q('[data-pair]')[0], start: 'top 85%', end: 'bottom 40%', scrub: true },
      })
      gsap.fromTo(q('[data-line-b]'), { xPercent: 12 }, {
        xPercent: 0, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 20%', scrub: true },
      })
    })
    mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
      gsap.fromTo(q('[data-right]'), { yPercent: 6 }, {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: q('[data-pair]')[0], start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <section ref={ref} aria-labelledby="traditions-title" className="section relative overflow-hidden bg-grad-band">
      <div className="wrap">
        <Eyebrow num="03">Western &amp; Eastern</Eyebrow>
        <h2 id="traditions-title" className="mt-8 font-display leading-[0.9] tracking-[-0.035em]" style={{ fontSize: 'var(--fs-h1)' }}>
          <SplitReveal as="span" className="block" type="words">Two traditions,</SplitReveal>
          <span data-line-b className="block text-right">
            <SplitReveal as="span" className="inline-block italic" type="words" delay={0.15}>one fitting room.</SplitReveal>
          </span>
        </h2>

        <div data-pair className="relative mt-16 grid grid-cols-12 gap-x-4 md:mt-24 md:gap-x-6">
          <div className="col-span-10 md:col-span-6">
            <Link to="/collection?c=gowns" aria-label="Western bridal gowns. View in collection">
              <Figure src={IMAGES.coupleChapel} alt="Bride in a full white ball gown walking out of a chapel with her groom under falling petals" ratio={1.2} view sizes="(min-width: 768px) 48vw, 80vw" />
            </Link>
            <Caption
              index="I"
              name="Western Bridal"
              meta={<Link to="/collection?c=gowns" className="link-underline inline-flex items-center gap-2">Gowns, veils &amp; cathedral trains <Arrow className="h-2.5 w-4" /></Link>}
            />
          </div>

          <div className="pointer-events-none col-span-12 my-6 flex justify-center md:absolute md:top-[38%] md:left-[50%] md:my-0 md:w-[16%] md:-translate-x-[2%]" aria-hidden="true">
            <span data-amp className="font-display block text-[clamp(7rem,16vw,15rem)] leading-none text-gradient-gold">&amp;</span>
          </div>

          <div data-right className="col-span-9 col-start-4 md:col-span-4 md:col-start-9 md:mt-[22vw]">
            <Link to="/collection?c=eastern" aria-label="Eastern bridal lehengas and sarees. View in collection">
              <Figure src={IMAGES.sareeNoor} alt="Bride in a purple and gold silk saree with gold jewellery against a red wall" ratio={1.35} view sizes="(min-width: 768px) 34vw, 75vw" />
            </Link>
            <Caption
              index="II"
              name="Eastern Bridal"
              meta={<Link to="/collection?c=eastern" className="link-underline inline-flex items-center gap-2">Lehengas, sarees &amp; sharara <Arrow className="h-2.5 w-4" /></Link>}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
