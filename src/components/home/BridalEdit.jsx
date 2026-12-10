import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { COLLECTION, categoryLabel } from '../../data/collection'
import { img, srcSet } from '../../data/images'
import { Arrow } from '../Lightbox'
import { SplitReveal, Eyebrow, Caption } from '../Motion'

const PICKS = ['window-light', 'rani', 'maree', 'kanjeevaram', 'seraphine', 'gulnaar']
const ITEMS = PICKS.map((id) => COLLECTION.find((c) => c.id === id))

// Varied card sizes and offsets keep the row from reading like a carousel.
const LAYOUT = [
  { w: 'w-[72vw] md:w-[30vw]', y: 'mt-0', ratio: 1.35 },
  { w: 'w-[62vw] md:w-[22vw]', y: 'mt-[9vh]', ratio: 1.25 },
  { w: 'w-[78vw] md:w-[34vw]', y: 'mt-[4vh]', ratio: 1.1 },
  { w: 'w-[62vw] md:w-[22vw]', y: 'mt-[11vh]', ratio: 1.35 },
  { w: 'w-[72vw] md:w-[28vw]', y: 'mt-0', ratio: 1.3 },
  { w: 'w-[62vw] md:w-[24vw]', y: 'mt-[10vh]', ratio: 1.3 },
]

/**
 * Pinned section that scrolls sideways through the season's gowns.
 * With reduced motion it becomes a native, swipeable row.
 */
export default function BridalEdit() {
  const ref = useRef(null)

  useGSAP(() => {
    const track = ref.current.querySelector('[data-track]')
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const distance = () => track.scrollWidth - window.innerWidth
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Images slide inside their frames against the direction of travel
      gsap.utils.toArray(track.querySelectorAll('[data-card-img]')).forEach((el) => {
        gsap.fromTo(el, { xPercent: -8 }, {
          xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })

      // Big numbers swing in
      gsap.utils.toArray(track.querySelectorAll('[data-num]')).forEach((el) => {
        gsap.from(el, {
          yPercent: 60, opacity: 0, ease: 'none',
          scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 95%', end: 'left 55%', scrub: true },
        })
      })

      gsap.to(ref.current.querySelector('[data-progress]'), {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <section ref={ref} aria-labelledby="edit-title" className="relative overflow-hidden bg-grad-blush">
      <div
        data-track
        className="no-scrollbar flex h-[100svh] min-h-[620px] items-center md:items-start gap-[8vw] overflow-x-auto motion-safe:overflow-visible md:gap-[5vw]"
        style={{ paddingTop: 'calc(var(--header-h) + 3vh)', paddingInline: 'var(--space-gutter)' }}
      >
        {/* Intro panel */}
        <div className="flex h-[78%] w-[82vw] shrink-0 flex-col justify-between pb-[8vh] md:h-full md:w-[36vw]">
          <div>
            <Eyebrow num="02">The Bridal Edit</Eyebrow>
            <SplitReveal as="h2" id="edit-title" className="t-h1 mt-6" type="chars" stagger={0.03}>
              Six ways <br /><em>to say</em> yes
            </SplitReveal>
          </div>
          <p className="max-w-[32ch] text-ink-soft">
            A first look at the gowns, lehengas and sarees our brides are falling for this season. Keep scrolling.
          </p>
        </div>

        {ITEMS.map((item, i) => {
          const L = LAYOUT[i]
          return (
            <article key={item.id} className={`relative shrink-0 ${L.w} ${L.y}`}>
              <span
                data-num
                aria-hidden="true"
                className="outline-text font-display absolute -top-[0.55em] -left-[0.12em] z-10 text-[clamp(4rem,9vw,9rem)] italic leading-none"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <Link to={`/collection?c=${item.category}`} data-cursor="view" className="block" aria-label={`${item.name}, ${categoryLabel(item.category)}. View in collection`}>
                <div className="img-frame" style={{ aspectRatio: `1 / ${L.ratio}`, maxHeight: '56svh' }}>
                  <img
                    data-card-img
                    src={img(item.image, 900)}
                    srcSet={srcSet(item.image, [500, 900, 1300])}
                    sizes="(min-width: 768px) 32vw, 75vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full scale-[1.2] object-cover"
                  />
                </div>
              </Link>
              <Caption as="div" name={<span className="italic">{item.name}</span>} meta={categoryLabel(item.category)} />
            </article>
          )
        })}

        {/* Outro panel */}
        <div className="flex h-[70%] w-[70vw] shrink-0 items-center md:w-[30vw]">
          <Link to="/collection" className="group block" data-cursor="view" data-cursor-label="Open">
            <span className="t-h2 font-display block">
              See the <em>whole</em> collection
            </span>
            <span className="mt-8 inline-grid h-20 w-20 place-items-center rounded-full border border-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-bg">
              <Arrow className="h-4 w-7" />
            </span>
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-[var(--space-gutter)] bottom-6 h-px bg-line" aria-hidden="true">
        <div data-progress className="h-full origin-left scale-x-0 bg-ink" />
      </div>
    </section>
  )
}
