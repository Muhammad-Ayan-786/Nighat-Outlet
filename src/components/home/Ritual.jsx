import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { IMAGES } from '../../data/images'
import { Figure, SplitReveal, FadeUp, Eyebrow } from '../Motion'
import { VineMotif } from '../Motifs'

const STEPS = [
  { n: '01', title: 'The Consultation', text: 'Over tea, we listen: your venue, your vows, your colours and, yes, your mother’s opinions.' },
  { n: '02', title: 'The Fitting', text: 'Try silhouettes in a private suite, with jewellery laid out beside each look so you see the whole picture.' },
  { n: '03', title: 'The Alterations', text: 'Our seamstresses take in, let out and hand-finish until the dress moves the way you do.' },
  { n: '04', title: 'The Morning', text: 'A final press, a steamed veil, every piece boxed and ready. All you have to do is arrive.' },
]

/** The fitting process as a zig-zag timeline with a vine that grows on scroll. */
export default function Ritual() {
  const ref = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.utils.toArray(ref.current.querySelectorAll('[data-step-num]')).forEach((el) => {
        gsap.fromTo(el, { yPercent: 30 }, {
          yPercent: -30, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <section ref={ref} aria-labelledby="ritual-title" className="section relative overflow-hidden">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          <div className="col-span-12 md:col-span-6">
            <Eyebrow num="05">The Ritual</Eyebrow>
            <SplitReveal as="h2" id="ritual-title" className="t-h1 mt-6" type="words">
              From first <em>hello</em> to the aisle
            </SplitReveal>
          </div>
          <div className="col-span-7 col-start-6 mt-10 md:col-span-3 md:col-start-10 md:mt-0">
            <Figure src={IMAGES.bridalSuite} alt="A bright bridal suite with sheer curtains, a sofa and candles on the floor" ratio={1.3} shape="arch" sizes="(min-width: 768px) 25vw, 55vw" />
          </div>
        </div>

        <div className="relative mt-16 md:mt-24">
          <VineMotif
            className="absolute top-0 left-1/2 hidden h-full w-[90px] -translate-x-1/2 md:block"
            strokeWidth={1.2}
            preserveAspectRatio="xMidYMin slice"
          />
          <ol className="relative space-y-16 md:space-y-0">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                className={`relative grid grid-cols-12 items-center gap-x-6 md:min-h-[38vh] ${i % 2 ? '' : ''}`}
              >
                <div className={`col-span-12 md:col-span-5 ${i % 2 ? 'md:col-start-8' : 'md:col-start-1 md:text-right'}`}>
                  <span
                    data-step-num
                    aria-hidden="true"
                    className="outline-text font-display block text-[clamp(5rem,12vw,11rem)] leading-none italic"
                  >
                    {s.n}
                  </span>
                  <FadeUp>
                    <h3 className="t-h3 -mt-[0.6em] relative">{s.title}</h3>
                    <p className={`mt-4 max-w-[36ch] text-ink-soft ${i % 2 ? '' : 'md:ml-auto'}`}>{s.text}</p>
                  </FadeUp>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
