import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap, useGSAP, MQ } from '../lib/gsap'
import usePageTitle from '../hooks/usePageTitle'
import { IMAGES } from '../data/images'
import { SplitReveal, FadeUp, Figure, Drift, Eyebrow } from '../components/Motion'
import { NeedleMotif, RingsMotif, FloralMotif, PaisleyMotif, Ornament } from '../components/Motifs'
import Marquee from '../components/Marquee'
import Magnetic from '../components/Magnetic'
import { Arrow } from '../components/Lightbox'

const PROMISES = [
  { Motif: NeedleMotif, title: 'Fitted by hand', text: 'Every gown and lehenga is altered in-house, by people who have pinned hundreds of hems and still check every one twice.' },
  { Motif: RingsMotif, title: 'Jewellery, considered', text: 'We pair pieces with your dress in the fitting room, so neckline, earring and bangle are chosen together, not separately.' },
  { Motif: PaisleyMotif, title: 'Every tradition', text: 'Church, nikah, mehndi, temple or garden. We know what each ceremony asks of a dress, and what your family will ask of you.' },
  { Motif: FloralMotif, title: 'Unhurried time', text: 'Appointments are private and never rushed. Bring a cup of tea, your favourite people and as many questions as you like.' },
]

export default function About() {
  usePageTitle('About')
  const promisesRef = useRef(null)

  useGSAP(() => {
    const section = promisesRef.current
    const track = section.querySelector('[data-track]')
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const distance = () => track.scrollWidth - window.innerWidth
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        },
      })
    })
    return () => mm.revert()
  }, { scope: promisesRef })

  return (
    <>
      {/* Hero collage */}
      <section className="relative overflow-hidden pb-[var(--space-section)]" style={{ paddingTop: 'calc(var(--header-h) + 8vh)' }}>
        <div className="wrap relative grid grid-cols-12 gap-x-4 md:gap-x-6">
          <Eyebrow className="col-span-12">About the house</Eyebrow>
          <SplitReveal as="h1" className="relative z-10 col-span-12 mt-6 t-hero" type="words" stagger={0.07} onMount>
            A house of <em>quiet</em> devotion to the bride.
          </SplitReveal>

          <div className="relative z-0 col-span-7 mt-10 md:col-span-4 md:col-start-6 md:-mt-[5vw]">
            <Figure src={IMAGES.ivoryPortrait} alt="A woman in an ivory suit holding a single red rose to her chest" ratio={1.35} shape="arch" priority sizes="(min-width: 768px) 33vw, 58vw" />
          </div>
          <Drift speed={-24} className="col-span-5 mt-[40%] md:col-span-3 md:col-start-10 md:mt-[10vw]">
            <Figure src={IMAGES.bouquetArch} alt="A bouquet of blush roses tied to a draped wedding arch" ratio={1.3} sizes="(min-width: 768px) 25vw, 40vw" />
          </Drift>
          <Drift speed={14} className="col-span-6 col-start-2 -mt-[8%] md:col-span-3 md:col-start-2 md:-mt-[18vw]">
            <Figure src={IMAGES.handsRings} alt="A couple's hands with matching gold wedding rings" ratio={1.2} sizes="(min-width: 768px) 25vw, 50vw" />
          </Drift>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-grad-band">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12 md:gap-x-6">
          <div className="col-span-12 md:col-span-4">
            <Eyebrow num="01">Our story</Eyebrow>
            <Ornament className="mt-6 h-5 w-40" />
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <SplitReveal as="p" className="t-lead" type="lines" stagger={0.1}>
              Nighat&rsquo;s Outlet began with a simple belief: that a bride should not have to choose between the
              gown she dreamed of and the traditions she grew up with.
            </SplitReveal>
            <div className="mt-12 grid gap-8 text-ink-soft md:grid-cols-2 md:gap-10">
              <FadeUp>
                <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-ink">
                  In a city where families celebrate in many languages, our fitting suite is a place to bring all of
                  them together. Lace and tulle hang beside silk and zardozi. Solitaires sit beside kundan sets.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <p>
                  We keep our collection small on purpose, so every piece can be fitted properly and every bride gets
                  our full attention. When you leave, you leave with a dress that fits, jewellery that belongs with it,
                  and the feeling of having been looked after.
                </p>
              </FadeUp>
            </div>
          </div>

          <blockquote className="col-span-12 mt-10 md:col-span-9 md:col-start-2 md:mt-20">
            <SplitReveal as="p" className="t-h2 serif-italic" type="words" stagger={0.04}>
              &ldquo;The right dress doesn&rsquo;t change who you are. It lets everyone see it.&rdquo;
            </SplitReveal>
            <footer className="font-display mt-6 italic text-gold-text">The house philosophy</footer>
          </blockquote>
        </div>
      </section>

      {/* Promises: horizontal scroll */}
      <section ref={promisesRef} aria-labelledby="promises-title" className="relative overflow-hidden bg-grad-blush">
        <div
          data-track
          className="no-scrollbar flex h-[100svh] min-h-[560px] items-center gap-6 overflow-x-auto motion-safe:overflow-visible md:gap-10"
          style={{ paddingInline: 'var(--space-gutter)' }}
        >
          <div className="w-[80vw] shrink-0 md:w-[34vw]">
            <Eyebrow num="02">Four promises</Eyebrow>
            <h2 id="promises-title" className="t-h1 mt-6">What we <em>hold</em> ourselves to</h2>
          </div>
          {PROMISES.map(({ Motif, title, text }, i) => (
            <article key={title} className="flex h-[62svh] min-h-[400px] w-[78vw] shrink-0 flex-col justify-between border-l border-ink/20 pl-6 md:w-[26vw] md:pl-10">
              <span className="font-display italic text-gold-text">(0{i + 1})</span>
              <Motif className="h-32 w-auto self-start md:h-40" strokeWidth={1.2} />
              <div>
                <h3 className="t-h3">{title}</h3>
                <p className="mt-4 max-w-[32ch] text-ink-soft">{text}</p>
              </div>
            </article>
          ))}
          <div className="w-[10vw] shrink-0" aria-hidden="true" />
        </div>
      </section>

      <Marquee items={['Lace', 'Silk', 'Zardozi', 'Tulle', 'Pearls', 'Kundan', 'Organza']} className="py-10 text-[clamp(2.5rem,7vw,6rem)] leading-[1.1]" speed={50} />

      {/* Visit */}
      <section className="relative">
        <div className="relative h-[90svh] min-h-[560px] overflow-hidden">
          <Figure
            src={IMAGES.veilSunset}
            alt="A bride and groom embrace at sunset as her veil trails behind them"
            ratio={0.5}
            parallax={14}
            reveal={false}
            className="absolute inset-0"
            frameStyle={{ height: '100%', aspectRatio: 'auto' }}
            sizes="100vw"
            widths={[640, 1100, 1800, 2400]}
          />
          <div className="absolute inset-0" style={{ background: 'var(--c-overlay)' }} />
          <div className="wrap relative z-10 flex h-full flex-col justify-end pb-[10vh] text-on-image">
            <SplitReveal as="h2" className="t-h1 max-w-[12ch]" type="words">
              Come and <em>see</em> for yourself.
            </SplitReveal>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Magnetic>
                <Link to="/contact" className="btn btn--light">
                  <span data-magnetic-inner className="flex items-center gap-3">Plan your visit <Arrow /></span>
                </Link>
              </Magnetic>
              <Link to="/collection" className="font-display text-lg italic link-underline pb-1">Browse the collection</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

