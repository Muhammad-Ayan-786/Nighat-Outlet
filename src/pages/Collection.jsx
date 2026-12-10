import { Fragment, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { gsap, Flip, ScrollTrigger, prefersReducedMotion, useGSAP, MQ } from '../lib/gsap'
import usePageTitle from '../hooks/usePageTitle'
import { CATEGORIES, COLLECTION, categoryLabel } from '../data/collection'
import { IMAGES } from '../data/images'
import { whatsappLink } from '../data/site'
import { SplitReveal, FadeUp, Figure, Eyebrow, Caption } from '../components/Motion'
import { FloralMotif, RingsMotif, Ornament } from '../components/Motifs'
import Lightbox, { Arrow } from '../components/Lightbox'

/* Staggered placement in groups of four, positive offsets only so captions
   are never covered. Classes are literal so Tailwind can see them. */
const DESKTOP = [
  'md:col-span-5 md:col-start-1 md:mt-0',
  'md:col-span-3 md:col-start-8 md:mt-[12vw]',
  'md:col-span-4 md:col-start-2 md:mt-[5vw]',
  'md:col-span-5 md:col-start-7 md:mt-[2vw]',
]
const MOBILE = [
  'col-span-9 col-start-1 mt-0',
  'col-span-7 col-start-6 mt-14',
  'col-span-6 col-start-1 mt-14',
  'col-span-6 col-start-7 mt-28',
]
const RATIO = [1.3, 1.35, 1.25, 1.05]

const INTERLUDES = ['quote', 'cta', 'quote2', 'rings']

export default function Collection() {
  usePageTitle('Collection')
  const [params, setParams] = useSearchParams()
  const initial = CATEGORIES.some((c) => c.id === params.get('c')) ? params.get('c') : 'all'
  const [filter, setFilter] = useState(initial)
  const [open, setOpen] = useState(null)
  const gridRef = useRef(null)
  const flipState = useRef(null)
  const resultRef = useRef(null)

  const visible = useMemo(
    () => COLLECTION.filter((p) => filter === 'all' || p.category === filter),
    [filter],
  )
  const visibleIndex = useMemo(() => new Map(visible.map((p, i) => [p.id, i])), [visible])
  const interludeCount = Math.floor((visible.length - 1) / 4)

  const choose = (id) => {
    if (id === filter) return
    flipState.current = Flip.getState(gridRef.current.querySelectorAll('[data-flip]'))
    setFilter(id)
    setParams(id === 'all' ? {} : { c: id }, { replace: true, preventScrollReset: true })
  }

  // Re-flow the grid with Flip after a filter change
  useLayoutEffect(() => {
    const state = flipState.current
    if (!state) return
    flipState.current = null
    if (prefersReducedMotion()) { ScrollTrigger.refresh(); return }
    Flip.from(state, {
      duration: 1.1,
      ease: 'expo.inOut',
      stagger: 0.03,
      absolute: true,
      prune: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 80, clipPath: 'inset(100% 0% 0% 0%)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, delay: 0.35, stagger: 0.06, ease: 'expo.out' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, y: -40, duration: 0.5, ease: 'power2.in' }),
      onComplete: () => ScrollTrigger.refresh(),
    })
  }, [filter])

  // Result heading rolls in on every filter change
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.fromTo(resultRef.current.querySelectorAll('[data-roll]'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: 'expo.out' })
    })
    return () => mm.revert()
  }, { dependencies: [filter], scope: resultRef })

  return (
    <>
      {/* Header: title and arch sit side by side */}
      <section className="relative overflow-hidden" style={{ paddingTop: 'calc(var(--header-h) + 6vh)' }}>
        <div className="wrap relative grid grid-cols-12 items-end gap-x-4 gap-y-10 md:gap-x-6">
          <div className="col-span-12 md:col-span-8">
            <Eyebrow>Gowns &amp; Jewellery</Eyebrow>
            <SplitReveal as="h1" className="mt-6 font-display leading-[0.84] tracking-[-0.045em]" type="chars" stagger={0.03} onMount style={{ fontSize: 'clamp(4rem, 13vw, 12rem)' }}>
              The<br />
              <em className="pl-[0.5em]">Collection</em>
            </SplitReveal>
          </div>
          <FadeUp onMount delay={0.3} className="relative col-span-6 md:col-span-3 md:col-start-10">
            <Figure src={IMAGES.gownHanger} alt="An ivory satin wedding gown hanging in a bright window" ratio={1.4} shape="arch" priority sizes="(min-width: 768px) 24vw, 48vw" />
          </FadeUp>
          <FadeUp onMount delay={0.45} className="col-span-6 self-end md:col-span-4 md:col-start-2 md:mt-6">
            <p className="text-ink-soft">
              Every piece can be tried on in our Johannesburg fitting suite. Tap an image for a closer look, then
              enquire on WhatsApp in one touch.
            </p>
          </FadeUp>
        </div>
        <FloralMotif className="pointer-events-none absolute -right-6 bottom-0 hidden h-[55%] w-auto opacity-60 lg:block" />
      </section>

      {/* Filter: a typographic index rather than buttons */}
      <nav aria-label="Filter the collection" className="wrap mt-16 md:mt-24">
        <div className="grid gap-y-6 border-y border-line py-8 md:grid-cols-12 md:gap-x-6 md:py-10">
          <p className="font-display text-lg italic text-gold-text md:col-span-2">Browse by</p>
          <div className="md:col-span-10">
            <div className="flex flex-wrap items-baseline gap-x-7 gap-y-3">
              <FilterWord active={filter === 'all'} onClick={() => choose('all')} count={COLLECTION.length}>Everything</FilterWord>
            </div>
            {['Dresses', 'Jewellery'].map((g) => (
              <div key={g} role="group" aria-label={g} className="mt-4 flex flex-wrap items-baseline gap-x-7 gap-y-3">
                <span className="w-full text-sm text-ink-soft md:w-28">{g}</span>
                {CATEGORIES.filter((c) => c.group === g).map((c) => (
                  <FilterWord key={c.id} active={filter === c.id} onClick={() => choose(c.id)}
                    count={COLLECTION.filter((p) => p.category === c.id).length}>
                    {c.label}
                  </FilterWord>
                ))}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Result heading */}
      <div ref={resultRef} className="wrap mt-14 flex items-end justify-between gap-6 md:mt-20" aria-live="polite">
        <h2 className="overflow-hidden font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.03em]">
          <span data-roll className="inline-block italic">{filter === 'all' ? 'Everything' : categoryLabel(filter)}</span>
        </h2>
        <p className="shrink-0 overflow-hidden pb-2 text-ink-soft">
          <span data-roll className="inline-block">
            <span className="font-display text-2xl text-ink">{String(visible.length).padStart(2, '0')}</span> {visible.length === 1 ? 'piece' : 'pieces'}
          </span>
        </p>
      </div>

      {/* Grid */}
      <section aria-label="Collection pieces" className="wrap pt-12 pb-[var(--space-section)] md:pt-16">
        <ul ref={gridRef} className="grid grid-cols-12 gap-x-4 md:gap-x-6">
          {COLLECTION.map((p) => {
            const i = visibleIndex.get(p.id)
            const shown = i !== undefined
            const slot = shown ? i % 4 : 0
            const group = shown ? Math.floor(i / 4) : 0
            const showInterlude = shown && slot === 3 && group < interludeCount
            return (
              <Fragment key={p.id}>
                <li data-flip data-flip-id={p.id} className={`${shown ? '' : 'hidden'} ${MOBILE[slot]} ${DESKTOP[slot]}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group block w-full text-left"
                    aria-label={`${p.name}, ${categoryLabel(p.category)}. Open larger view`}
                  >
                    <Figure src={p.image} alt="" ratio={RATIO[slot]} parallax={7} view sizes="(min-width: 768px) 40vw, 60vw"
                      imgClassName="transition-[filter] duration-700 group-hover:brightness-[1.05]" />
                    <Caption as="span" index={(i ?? 0) + 1} name={p.name} meta={categoryLabel(p.category)} />
                    <span className="mt-3 hidden max-w-[34ch] text-sm leading-relaxed text-ink-soft md:block">{p.note}</span>
                  </button>
                </li>
                {showInterlude && <Interlude kind={INTERLUDES[group % INTERLUDES.length]} id={`interlude-${group}`} filter={filter} />}
              </Fragment>
            )
          })}
        </ul>
      </section>

      {open !== null && (
        <Lightbox items={visible} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      )}
    </>
  )
}

/** A filter written as words: muted until chosen, then italic with a gold rule. */
function FilterWord({ active, onClick, count, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group relative pb-1 font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight tracking-[-0.02em] transition-colors duration-500 ${
        active ? 'italic text-ink' : 'text-ink-soft/70 hover:text-ink'
      }`}
    >
      {children}
      <sup className="ml-1 font-body text-[0.4em] not-italic text-gold-text">{count}</sup>
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-700 ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'}`}
        style={{ background: 'var(--grad-gold)', transitionTimingFunction: 'var(--ease-out)' }}
      />
    </button>
  )
}

/** Editorial pauses between rows of pieces. */
function Interlude({ kind, id, filter }) {
  const base = 'col-span-12 my-20 md:my-32'
  if (kind === 'quote' || kind === 'quote2') {
    const text = kind === 'quote'
      ? <>Lace, silk, zardozi. Every piece is fitted <em className="text-gold-text">by hand</em>, here in Johannesburg.</>
      : <>The dress is what they see. <em className="text-gold-text">The fit</em> is what they remember.</>
    return (
      <li data-flip data-flip-id={id} className={base}>
        <Ornament className="mx-auto h-5 w-48" />
        <SplitReveal as="p" className="t-h2 mx-auto mt-10 max-w-[20ch] text-center" type="lines" key={`${id}-${filter}`}>
          {text}
        </SplitReveal>
      </li>
    )
  }
  if (kind === 'rings') {
    return (
      <li data-flip data-flip-id={id} className={`${base} flex flex-col items-center text-center`}>
        <RingsMotif className="h-28 w-auto" />
        <p className="font-display mt-6 text-2xl italic">Something borrowed, something new.</p>
      </li>
    )
  }
  return (
    <li data-flip data-flip-id={id} className={`${base} grid grid-cols-12 items-center gap-6 border-y border-line py-12`}>
      <p className="col-span-12 font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.1] md:col-span-7">
        Found <em>the one?</em> Send us its name and we will have it ready for your fitting.
      </p>
      <div className="col-span-12 md:col-span-4 md:col-start-9 md:justify-self-end">
        <a href={whatsappLink("Hello Nighat's Outlet, I'd like to book a fitting for a piece I saw in the collection.")}
          target="_blank" rel="noreferrer" className="group inline-flex items-center gap-4">
          <span className="font-display text-xl italic link-underline pb-0.5">Book a fitting</span>
          <span className="grid h-14 w-14 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-transparent group-hover:text-[#2b211d] group-hover:[background:var(--grad-gold)]">
            <Arrow className="h-3 w-5" />
          </span>
        </a>
      </div>
    </li>
  )
}
