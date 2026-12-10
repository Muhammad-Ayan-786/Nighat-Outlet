import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { gsap, useGSAP, MQ, isFinePointer } from '../../lib/gsap'
import { IMAGES, img } from '../../data/images'
import { COLLECTION } from '../../data/collection'
import { Figure, Drift, Eyebrow, Caption, SplitReveal } from '../Motion'
import { PaisleyMotif } from '../Motifs'
import { Arrow } from '../Lightbox'

const INDEX = [
  { id: 'rings', label: 'Rings', note: 'Solitaires, halos & bands', image: IMAGES.ringHalo },
  { id: 'necklaces', label: 'Necklaces', note: 'Pearls, pendants & bridal sets', image: IMAGES.necklacePearl },
  { id: 'earrings', label: 'Earrings', note: 'Drops, studs & jhumkas', image: IMAGES.earringSapphire },
  { id: 'bracelets', label: 'Bracelets', note: 'Rivières, cuffs & chains', image: IMAGES.braceletDiamond },
].map((r) => ({ ...r, count: COLLECTION.filter((p) => p.category === r.id).length }))

const FEATURE = [
  { src: IMAGES.braceletGold, alt: 'Openwork gold filigree bracelet on a blush background', name: 'Filigree Cuff', meta: 'Bracelets', ratio: 0.8, cls: 'col-span-12 md:col-span-5', speed: 4 },
  { src: IMAGES.ringRoseSapphire, alt: 'Pink sapphire ring with a diamond halo in rose gold', name: 'Rose Sapphire', meta: 'Rings', ratio: 1.25, cls: 'col-span-6 mt-12 md:col-span-3 md:col-start-7 md:mt-[10vw]', speed: -8 },
  { src: IMAGES.earringKnot, alt: 'Sculptural gold knot earrings resting on a stone', name: 'Gold Knot', meta: 'Earrings', ratio: 1.35, cls: 'col-span-6 mt-28 md:col-span-2 md:col-start-11 md:mt-[4vw]', speed: 10 },
]

/**
 * Fine jewellery: headline on clean ground beside an arched image, then an
 * interactive index. On desktop, hovering a row reveals a photo that follows
 * the cursor; on touch, each row carries its own thumbnail.
 */
export default function Jewellery() {
  const ref = useRef(null)
  const floatRef = useRef(null)
  const [hover, setHover] = useState(null)

  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.from(q('[data-row]'), {
        yPercent: 60, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: q('[data-index]')[0], start: 'top 80%', once: true },
      })
      gsap.from(q('[data-row-line]'), {
        scaleX: 0, transformOrigin: 'left', duration: 1.4, stagger: 0.08, ease: 'expo.inOut',
        scrollTrigger: { trigger: q('[data-index]')[0], start: 'top 80%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  // Cursor-following preview (fine pointers only)
  useGSAP(() => {
    if (!isFinePointer()) return
    const el = floatRef.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' })
    const list = ref.current.querySelector('[data-index]')
    const move = (e) => {
      const r = list.parentElement.getBoundingClientRect()
      xTo(e.clientX - r.left)
      yTo(e.clientY - r.top)
    }
    list.addEventListener('pointermove', move)
    return () => list.removeEventListener('pointermove', move)
  }, { scope: ref })

  useGSAP(() => {
    if (!isFinePointer()) return
    gsap.to(floatRef.current, {
      autoAlpha: hover === null ? 0 : 1,
      scale: hover === null ? 0.85 : 1,
      rotate: hover === null ? -6 : 0,
      duration: 0.6, ease: 'expo.out',
    })
  }, { dependencies: [hover], scope: ref })

  return (
    <section ref={ref} aria-labelledby="jewellery-title" className="section relative overflow-hidden">
      {/* Headline + arch, side by side (text never sits on the photo) */}
      <div className="wrap grid grid-cols-12 items-end gap-x-4 gap-y-12 md:gap-x-6">
        <div className="col-span-12 md:col-span-7">
          <Eyebrow num="04">Fine Jewellery</Eyebrow>
          <h2 id="jewellery-title" className="mt-8 font-display leading-[0.85] tracking-[-0.045em]" style={{ fontSize: 'clamp(4rem, 13vw, 12.5rem)' }}>
            <SplitReveal as="span" className="block" type="chars" stagger={0.04}>Fine</SplitReveal>
            <SplitReveal as="span" className="block pl-[0.6em] italic" type="chars" stagger={0.04} delay={0.1}>Jewellery</SplitReveal>
          </h2>
          <p className="mt-10 max-w-[40ch] text-ink-soft md:ml-[0.6em]">
            Bridal sets, solitaires and heirloom pearls. Each piece is chosen to sit beside the dress, never compete with
            it. Try them on together in the fitting room, the way you will wear them on the day.
          </p>
        </div>
        <div className="relative col-span-8 col-start-5 md:col-span-4 md:col-start-9">
          <PaisleyMotif className="absolute -left-[38%] top-[10%] h-32 w-auto md:-left-[45%] md:h-44" />
          <Figure
            src={IMAGES.mehndiHands}
            alt="A bride's hennaed hands adorned with gold bangles and rings"
            ratio={1.35}
            shape="arch"
            sizes="(min-width: 768px) 30vw, 62vw"
            view
          />
        </div>
      </div>

      {/* Interactive index */}
      <div className="wrap relative mt-24 md:mt-36">
        <ul data-index className="relative" onPointerLeave={() => setHover(null)}>
          {INDEX.map((row, i) => (
            <li key={row.id} className="relative overflow-hidden">
              <span data-row-line aria-hidden="true" className="absolute top-0 left-0 block h-px w-full bg-line" />
              <Link
                to={`/collection?c=${row.id}`}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="group relative flex items-center gap-4 py-6 md:gap-8 md:py-9"
                aria-label={`${row.label}, ${row.count} pieces. View in the collection`}
              >
                <span data-row className="flex flex-1 items-center gap-4 md:gap-8">
                  <span className="font-display w-10 text-sm italic text-gold-text md:w-16">(0{i + 1})</span>
                  <span className="font-display text-[clamp(2.4rem,7vw,6.5rem)] leading-none tracking-[-0.03em] transition-[transform,font-style] duration-700 group-hover:translate-x-4 group-hover:italic md:group-hover:translate-x-8" style={{ transitionTimingFunction: 'var(--ease-out)' }}>
                    {row.label}
                    <sup className="font-display ml-1 align-super text-[0.3em] text-gold-text">{row.count}</sup>
                  </span>
                  <span className="ml-auto hidden max-w-[22ch] text-right text-ink-soft md:block">{row.note}</span>
                  <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-transparent group-hover:text-[#2b211d] group-hover:[background:var(--grad-gold)] md:grid">
                    <Arrow className="h-3 w-5 transition-transform duration-500 group-hover:-rotate-45" />
                  </span>
                  {/* touch thumbnail */}
                  <span className="img-frame ml-auto block h-16 w-14 shrink-0 md:hidden" style={{ borderRadius: 'var(--radius-arch)' }}>
                    <img src={img(row.image, 200)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li aria-hidden="true" className="h-px bg-line" />

        </ul>
        {/* floating preview */}
        <div
          ref={floatRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-10 hidden w-[19vw] max-w-[300px] -translate-x-1/2 -translate-y-1/2 opacity-0 md:block"
          style={{ aspectRatio: '1 / 1.25' }}
        >
          {INDEX.map((row, i) => (
            <img
              key={row.id}
              src={img(row.image, 600)}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-[clip-path,opacity] duration-700"
              style={{
                clipPath: hover === i ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                opacity: hover === i ? 1 : 0,
                borderRadius: 'var(--radius-arch)',
                transitionTimingFunction: 'var(--ease-out)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Featured pieces: staggered, aligned, nothing overlapping */}
      <div className="wrap mt-24 grid grid-cols-12 gap-x-4 md:mt-36 md:gap-x-6">
        {FEATURE.map((p) => (
          <Drift key={p.name} speed={p.speed} className={p.cls}>
            <Link to={`/collection?c=${p.meta.toLowerCase()}`} className="block" aria-label={`${p.name}. View ${p.meta} in the collection`}>
              <Figure src={p.src} alt={p.alt} ratio={p.ratio} parallax={6} view sizes="(min-width: 768px) 40vw, 50vw" />
              <Caption name={<span className="italic">{p.name}</span>} meta={p.meta} />
            </Link>
          </Drift>
        ))}
      </div>
    </section>
  )
}
