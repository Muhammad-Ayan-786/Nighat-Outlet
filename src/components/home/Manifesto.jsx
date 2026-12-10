import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap, SplitText, useGSAP, MQ } from '../../lib/gsap'
import { IMAGES } from '../../data/images'
import { Figure, Drift, Eyebrow } from '../Motion'
import { RingsMotif } from '../Motifs'
import { Arrow } from '../Lightbox'

const TEXT =
  'A quiet room in Johannesburg where brides come to find the dress, the drape and the diamonds they will remember. Gowns, lehengas and fine jewellery, fitted by hand, chosen with care and made to be handed down.'

/**
 * Oversized statement whose words light up as you read down the page,
 * framed by images drifting at different speeds.
 */
export default function Manifesto() {
  const ref = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const p = ref.current.querySelector('[data-words]')
      const split = SplitText.create(p, {
        type: 'words',
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(self.words, { opacity: 0.14 }, {
            opacity: 1, ease: 'none', stagger: 0.1,
            scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
          }),
      })
      return () => split.revert()
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <section ref={ref} aria-labelledby="manifesto-label" className="section relative overflow-hidden">
      <div className="wrap relative grid grid-cols-12 gap-x-4 md:gap-x-6">
        <div className="col-span-12 mb-10 flex items-center gap-5 md:col-span-2 md:mb-0 md:block">
          <Eyebrow num="01"><span id="manifesto-label">The House</span></Eyebrow>
          <RingsMotif className="h-16 w-auto md:mt-8 md:h-28" />
        </div>

        <p data-words className="t-lead col-span-12 md:col-span-9 md:col-start-4">
          <span aria-hidden="true" className="hidden w-[12%] md:inline-block" />
          {TEXT}
        </p>

        {/* Overlapping, asymmetric image cluster */}
        <div className="relative col-span-12 mt-16 grid grid-cols-12 gap-x-4 md:mt-28">
          <Figure
            src={IMAGES.veilKissBW}
            alt="Black and white photograph of a bride and groom sharing a kiss beneath a long veil"
            ratio={1.32}
            shape="arch"
            className="col-span-8 md:col-span-4 md:col-start-2"
            sizes="(min-width: 768px) 33vw, 66vw"
            view
          />
          <Drift speed={-28} className="col-span-6 col-start-6 -mt-[38%] md:col-span-3 md:col-start-6 md:mt-[22%]">
            <Figure
              src={IMAGES.earringPortrait}
              alt="Close-up of a woman fastening a small gold hoop earring"
              ratio={1.25}
              sizes="(min-width: 768px) 25vw, 50vw"
              view
            />
          </Drift>
          <div className="col-span-12 mt-28 md:col-span-3 md:col-start-10 md:mt-[8%]">
            <Drift speed={10}>
              <p className="t-h3 font-display">
                Western, Eastern, <em className="text-gold-text">and everything in between.</em>
              </p>
              <p className="mt-5 max-w-[34ch] text-ink-soft">
                From a cathedral-length lace gown for the church to a zardozi lehenga for the nikah, every bride is
                dressed for her own story, and her own family.
              </p>
              <Link to="/about" className="font-display mt-8 inline-flex items-center gap-3 text-lg italic link-underline pb-1">
                Our story <Arrow />
              </Link>
            </Drift>
          </div>
        </div>
      </div>
    </section>
  )
}
