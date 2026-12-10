import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { IMAGES, img, srcSet } from '../../data/images'
import { whatsappLink } from '../../data/site'
import { SplitReveal, Eyebrow } from '../Motion'
import Magnetic from '../Magnetic'
import { WhatsAppIcon } from '../Footer'

/**
 * Full-bleed photograph that expands from an inset card as it scrolls in,
 * with a quote, followed by the booking call to action.
 */
export default function Closing() {
  const ref = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const frame = ref.current.querySelector('[data-expand]')
      gsap.fromTo(frame, { clipPath: 'inset(12% 10% 12% 10% round 999px 999px 0 0)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top 90%', end: 'top 10%', scrub: true },
      })
      gsap.fromTo(frame.querySelector('img'), { scale: 1.3, yPercent: -6 }, {
        scale: 1, yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <section ref={ref} aria-labelledby="closing-title">
      <div data-expand className="relative h-[110svh] min-h-[620px] overflow-hidden" data-cursor="view" data-cursor-label="Dream">
        <img
          src={img(IMAGES.veilBeach, 1800)}
          srcSet={srcSet(IMAGES.veilBeach, [640, 1100, 1800, 2400])}
          sizes="100vw"
          alt="A groom kisses his bride on a pebble beach as her long veil lifts in the wind"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />
        <div className="absolute inset-0" style={{ background: 'var(--c-overlay)' }} />
        <div className="wrap relative z-10 grid h-full place-items-center text-center text-on-image">
          <blockquote>
            <SplitReveal as="p" className="t-h2 mx-auto max-w-[13ch]" type="lines">
              Something old, something new, something <em>ivory</em>, something true.
            </SplitReveal>
          </blockquote>
        </div>
      </div>

      <div className="section wrap grid grid-cols-12 items-end gap-x-6 gap-y-12">
        <div className="col-span-12 md:col-span-8">
          <Eyebrow num="06">Private appointments</Eyebrow>
          <SplitReveal as="h2" id="closing-title" className="t-h1 mt-6" type="chars" stagger={0.025}>
            Book your <em>fitting</em>
          </SplitReveal>
          <p className="mt-8 max-w-[44ch] text-ink-soft">
            One bride, one suite, unhurried time. Bring your mother, your sisters or no one at all. Message us on
            WhatsApp and we will find a time that suits you.
          </p>
        </div>
        <div className="col-span-12 flex flex-wrap items-center gap-6 md:col-span-4 md:justify-end">
          <Magnetic strength={0.45}>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="group relative grid h-40 w-40 place-items-center overflow-hidden rounded-full bg-ink text-bg md:h-48 md:w-48"
            >
              <span className="absolute inset-0 scale-0 rounded-full transition-transform duration-700 group-hover:scale-100" style={{ transitionTimingFunction: 'var(--ease-out)', background: 'var(--grad-gold)' }} />
              <span data-magnetic-inner className="label relative flex flex-col items-center gap-2 text-center group-hover:text-[#1a1613]">
                <WhatsAppIcon className="h-5 w-5" />
                Book on<br />WhatsApp
              </span>
            </a>
          </Magnetic>
          <Link to="/contact" className="font-display text-lg italic link-underline pb-1">or send an enquiry</Link>
        </div>
      </div>
    </section>
  )
}
