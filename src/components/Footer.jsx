import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap, useGSAP, MQ } from '../lib/gsap'
import { NAV, SITE, whatsappLink } from '../data/site'
import Magnetic from './Magnetic'

/**
 * Footer on a warm gradient: closing line + WhatsApp, a slowly turning
 * circular badge, details, and a gradient wordmark that rises into view.
 */
export default function Footer() {
  const ref = useRef(null)

  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.to(q('[data-badge-text]'), { rotate: 360, duration: 26, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      gsap.fromTo(q('[data-mega]'), { yPercent: 100 }, {
        yPercent: 0, duration: 1.6, ease: 'expo.out',
        scrollTrigger: { trigger: q('[data-mega-wrap]')[0], start: 'top 98%', once: true },
      })
      gsap.from(q('[data-foot-col]'), {
        y: 40, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  const year = new Date().getFullYear()

  return (
    <footer ref={ref} className="relative overflow-hidden bg-grad-footer pt-[var(--space-block)]">
      <div className="wrap">
        <div className="grid gap-14 border-b border-line pb-14 md:grid-cols-12 md:gap-6">
          <div data-foot-col className="relative md:col-span-6">
            <p className="font-display max-w-[16ch] text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] tracking-[-0.02em]">
              Every bride deserves to be <em className="text-gradient-gold">seen</em> before she is photographed.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Magnetic>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn--solid">
                  <span data-magnetic-inner className="flex items-center gap-3">
                    <WhatsAppIcon /> Chat on WhatsApp
                  </span>
                </a>
              </Magnetic>
              <a href={`mailto:${SITE.email}`} className="font-display text-lg italic link-underline pb-0.5">{SITE.email}</a>
            </div>
          </div>

          <div data-foot-col className="hidden justify-center md:col-span-2 md:flex md:items-start">
            <Badge />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-4">
            <div data-foot-col>
              <h2 className="font-display mb-4 text-lg italic text-gold-text">Visit</h2>
              <address className="not-italic leading-relaxed">
                {SITE.address.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </div>
            <div data-foot-col>
              <h2 className="font-display mb-4 text-lg italic text-gold-text">Hours</h2>
              <ul className="space-y-2 text-sm leading-snug">
                {SITE.hours.map(([d, h]) => (
                  <li key={d}><span className="block text-ink-soft">{d}</span>{h}</li>
                ))}
              </ul>
            </div>
            <div data-foot-col>
              <h2 className="font-display mb-4 text-lg italic text-gold-text">Explore</h2>
              <ul className="space-y-1.5">
                {NAV.map((n) => (
                  <li key={n.to}><Link to={n.to} className="link-underline">{n.label}</Link></li>
                ))}
                {SITE.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-underline">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div data-mega-wrap className="overflow-hidden" aria-hidden="true">
        <p
          data-mega
          className="font-display select-none whitespace-nowrap text-center leading-[1.05] tracking-[-0.05em]"
          style={{
            fontSize: 'clamp(5rem, 21vw, 21rem)',
            background: 'var(--grad-mega)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            paddingBottom: '0.16em',
          }}
        >
          Nighat&rsquo;s
        </p>
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-soft sm:flex-row sm:justify-between">
        <p>&copy; {year} {SITE.name}. {SITE.tagline}, {SITE.city}.</p>
        <p className="font-display italic">Made with love in Johannesburg</p>
      </div>
    </footer>
  )
}

/** Circular text that turns slowly around a ring mark. */
function Badge() {
  const text = 'Bridal Couture • Fine Jewellery • Johannesburg • '
  return (
    <div className="relative h-36 w-36" aria-hidden="true">
      <svg data-badge-text viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text fill="currentColor" style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, letterSpacing: '0.24em', textTransform: 'uppercase' }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 40 40" className="absolute inset-0 m-auto h-12 w-12" fill="none">
        <circle cx="20" cy="23" r="11" stroke="var(--c-gold)" strokeWidth="1.2" />
        <path d="M15.5 11 20 6l4.5 5L20 14z" stroke="var(--c-gold)" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.910 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.040-.2-.31a8.24 8.24 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.270.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}
