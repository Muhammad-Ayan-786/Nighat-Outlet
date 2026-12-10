import { useId, useRef, useState } from 'react'
import { gsap, prefersReducedMotion, useGSAP, MQ } from '../lib/gsap'
import usePageTitle from '../hooks/usePageTitle'
import { SITE, whatsappLink } from '../data/site'
import { IMAGES } from '../data/images'
import { SplitReveal, FadeUp, Figure, Eyebrow } from '../components/Motion'
import { RingsMotif, Ornament } from '../components/Motifs'
import Magnetic from '../components/Magnetic'
import { WhatsAppIcon } from '../components/Footer'
import { Arrow } from '../components/Lightbox'

const LOOKS = ['a bridal gown', 'an Eastern bridal look', 'a reception outfit', 'fine jewellery', 'alterations']
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`

export default function Contact() {
  usePageTitle('Contact')
  const infoRef = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.from(infoRef.current.querySelectorAll('[data-info]'), {
        y: 60, opacity: 0, duration: 1.3, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: infoRef.current, start: 'top 85%', once: true },
      })
      gsap.from(infoRef.current.querySelectorAll('[data-info-rule]'), {
        scaleY: 0, transformOrigin: 'top', duration: 1.4, stagger: 0.1, ease: 'expo.inOut',
        scrollTrigger: { trigger: infoRef.current, start: 'top 85%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: infoRef })

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ paddingTop: 'calc(var(--header-h) + 7vh)' }}>
        <div className="wrap grid grid-cols-12 items-end gap-x-4 gap-y-10 md:gap-x-6">
          <div className="col-span-12 md:col-span-8">
            <Eyebrow>Contact &amp; appointments</Eyebrow>
            <SplitReveal as="h1" className="mt-6 font-display leading-[0.84] tracking-[-0.045em]" type="chars" stagger={0.035} onMount style={{ fontSize: 'clamp(4.5rem, 15vw, 14rem)' }}>
              Let&rsquo;s <br className="md:hidden" /><em>begin.</em>
            </SplitReveal>
            <FadeUp onMount delay={0.4}>
              <p className="mt-8 max-w-[38ch] text-lg text-ink-soft">
                Appointments are private and unhurried. The quickest way to reach us is a WhatsApp message, and we
                reply the same day during opening hours.
              </p>
            </FadeUp>
          </div>
          <div className="col-span-12 flex items-end justify-between gap-6 md:col-span-4 md:flex-col md:items-end">
            <FadeUp onMount delay={0.5} className="w-[45%] md:w-[70%]">
              <Figure src={IMAGES.ringHand} alt="A hand wearing a diamond engagement ring" ratio={1.3} shape="arch" priority sizes="(min-width: 768px) 22vw, 45vw" />
            </FadeUp>
            <FadeUp onMount delay={0.65}>
              <Magnetic strength={0.45}>
                <a href={whatsappLink()} target="_blank" rel="noreferrer"
                  className="group relative grid h-36 w-36 place-items-center overflow-hidden rounded-full bg-ink text-bg md:h-40 md:w-40">
                  <span className="absolute inset-0 scale-0 rounded-full transition-transform duration-700 group-hover:scale-100" style={{ background: 'var(--grad-gold)', transitionTimingFunction: 'var(--ease-out)' }} />
                  <span data-magnetic-inner className="relative flex flex-col items-center gap-2 text-center font-display text-lg italic leading-tight group-hover:text-[#2b211d]">
                    <WhatsAppIcon className="h-5 w-5" />
                    WhatsApp<br />us
                  </span>
                </a>
              </Magnetic>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Details: three editorial columns */}
      <section ref={infoRef} aria-label="Contact details" className="wrap mt-24 md:mt-36">
        <div className="grid gap-12 md:grid-cols-3 md:gap-0">
          <InfoCol n="01" title="Visit the atelier" first>
            <address className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] not-italic leading-[1.15]">
              {SITE.address.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-ink-soft link-underline pb-0.5">
              Get directions <Arrow className="h-2.5 w-4" />
            </a>
          </InfoCol>
          <InfoCol n="02" title="Call or write">
            <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, '')}`} className="font-display block w-fit text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.15] link-underline">{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`} className="font-display mt-2 block w-fit break-all text-[clamp(1.15rem,1.6vw,1.45rem)] italic text-ink-soft link-underline">{SITE.email}</a>
          </InfoCol>
          <InfoCol n="03" title="Opening hours">
            <dl className="space-y-3">
              {SITE.hours.map(([d, h]) => (
                <div key={d} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-ink-soft">{d}</dt>
                  <dd className="font-display text-lg">{h}</dd>
                </div>
              ))}
            </dl>
          </InfoCol>
        </div>
      </section>

      {/* Conversational enquiry */}
      <section className="wrap mt-24 md:mt-36">
        <div className="relative overflow-hidden bg-grad-blush px-6 py-14 sm:px-10 md:px-16 md:py-24" style={{ borderRadius: 'clamp(1.5rem, 4vw, 3rem)' }}>
          <RingsMotif className="pointer-events-none absolute -right-10 -top-6 h-48 w-auto opacity-60 md:right-10 md:top-10 md:h-56" />
          <EnquiryForm />
        </div>
      </section>

      {/* Map */}
      <section aria-label="Map" className="wrap pt-24 pb-[var(--space-section)] md:pt-36">
        <Ornament className="mx-auto mb-12 h-5 w-56" />
        <div className="relative overflow-hidden bg-blush" style={{ borderRadius: 'clamp(1.25rem, 3vw, 2.5rem)' }}>
          <iframe
            title={`Map showing ${SITE.mapQuery}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            className="block h-[62svh] min-h-[420px] w-full border-0"
            style={{ filter: 'var(--map-filter)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          {/* overlay card, bottom-left, clear of Google's own controls */}
          <div className="absolute right-4 bottom-4 left-4 bg-bg/90 p-6 backdrop-blur-md sm:right-auto sm:max-w-sm md:bottom-8 md:left-8 md:p-8" style={{ borderRadius: '1.25rem' }}>
            <p className="font-display text-sm italic text-gold-text">Find us</p>
            <p className="font-display mt-2 text-2xl leading-tight">{SITE.address[0]}, {SITE.address[1]}</p>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn btn--solid mt-5 !min-h-12 !px-6">
              Open in Maps <Arrow className="h-2.5 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function InfoCol({ n, title, first = false, children }) {
  return (
    <div className="relative md:px-10 md:first:pl-0">
      <span data-info-rule aria-hidden="true" className={`absolute top-0 left-0 hidden h-full w-px bg-line ${first ? '' : 'md:block'}`} />
      <div data-info>
        <p className="flex items-baseline gap-3">
          <span className="font-display italic text-gold-text">({n})</span>
          <span className="text-ink-soft">{title}</span>
        </p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}

/** "Fill in the sentence" enquiry. UI only: nothing is sent. */
function EnquiryForm() {
  const id = useId()
  const [sent, setSent] = useState(null)
  const [looks, setLooks] = useState(['a bridal gown'])
  const successRef = useRef(null)
  const formRef = useRef(null)

  const toggle = (v) => setLooks((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]))

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    const name = new FormData(form).get('name')?.toString().trim().split(' ')[0] || 'there'
    const reduced = prefersReducedMotion()
    gsap.to(formRef.current, {
      autoAlpha: 0, y: -20, duration: reduced ? 0 : 0.6, ease: 'power2.in',
      onComplete: () => {
        setSent(name)
        requestAnimationFrame(() => {
          successRef.current?.focus()
          if (!reduced) gsap.from(successRef.current.children, { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out' })
        })
      },
    })
  }

  if (sent) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="relative flex min-h-[420px] flex-col items-start justify-center outline-none">
        <h2 className="t-h1">Thank you, <em>{sent}</em>.</h2>
        <p className="mt-6 max-w-[42ch] text-lg text-ink-soft">
          Your note is with us and we will be in touch soon. If your date is close, WhatsApp is the fastest way to reach us.
        </p>
        <p className="mt-3 text-sm text-ink-soft">(Demo form: no message was sent.)</p>
        <button type="button" onClick={() => setSent(null)} className="btn btn--ghost mt-10">Write another</button>
      </div>
    )
  }

  const blank = 'mx-1 inline-block min-w-0 border-0 border-b border-ink/30 bg-transparent px-1 pb-0.5 font-display italic text-ink placeholder:text-ink-soft/60 focus:border-[var(--c-gold)] focus:outline-none user-invalid:border-[#b4473a]'

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`} className="relative">
      <p className="font-display text-lg italic text-gold-text">Send an enquiry</p>
      <h2 id={`${id}-title`} className="sr-only">Enquiry form</h2>

      <div className="mt-8 max-w-[30ch] font-display text-[clamp(1.6rem,3.6vw,3.2rem)] leading-[1.6] tracking-[-0.02em] md:max-w-none">
        Hello, my name is
        <label className="sr-only" htmlFor={`${id}-name`}>Your name (required)</label>
        <input id={`${id}-name`} name="name" required autoComplete="name" placeholder="your name" className={`${blank} w-[9ch]`} />
        and I&rsquo;m getting married on
        <label className="sr-only" htmlFor={`${id}-date`}>Wedding date</label>
        <input id={`${id}-date`} name="date" type="date" className={`${blank} w-[9.5em] text-[0.55em] align-middle not-italic`} />.
        I&rsquo;m dreaming of
        <span className="mx-1 my-2 inline-flex flex-wrap gap-2 align-middle" role="group" aria-label="I'm interested in">
          {LOOKS.map((v) => {
            const on = looks.includes(v)
            return (
              <label key={v} className={`inline-flex cursor-pointer items-center rounded-full border px-4 py-1.5 font-body text-[0.85rem] leading-[1.4] tracking-normal not-italic md:text-[0.95rem] transition-colors duration-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--c-gold)] ${on ? 'border-transparent text-[#2b211d]' : 'border-ink/25 text-ink hover:border-ink'}`}
                style={on ? { background: 'var(--grad-gold)' } : undefined}>
                <input type="checkbox" name="interest" value={v} checked={on} onChange={() => toggle(v)} className="sr-only" />
                {v}
              </label>
            )
          })}
        </span>
        . You can reach me at
        <label className="sr-only" htmlFor={`${id}-email`}>Email (required)</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="email" className={`${blank} w-[11ch]`} />
        or
        <label className="sr-only" htmlFor={`${id}-phone`}>Phone or WhatsApp</label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="phone" className={`${blank} w-[8ch]`} />.
      </div>

      <div className="mt-10">
        <label htmlFor={`${id}-msg`} className="font-display text-xl italic">Anything else we should know?</label>
        <textarea id={`${id}-msg`} name="message" rows={3} placeholder="Your venue, colours, the look you have in mind..."
          className="mt-3 w-full resize-none border-0 border-b border-ink/30 bg-transparent py-2 text-lg placeholder:text-ink-soft/60 focus:border-[var(--c-gold)] focus:outline-none" />
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
        <p className="max-w-[36ch] text-sm text-ink-soft">This is a demonstration form. Nothing you type is stored or sent.</p>
        <Magnetic>
          <button type="submit" className="btn btn--solid !min-h-16 !px-10">
            <span data-magnetic-inner className="flex items-center gap-3">Send enquiry <Arrow /></span>
          </button>
        </Magnetic>
      </div>
    </form>
  )
}
