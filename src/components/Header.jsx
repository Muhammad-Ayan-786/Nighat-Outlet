import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { useLenis } from '../lib/SmoothScroll'
import { NAV, SITE, whatsappLink } from '../data/site'
import { IMAGES, img } from '../data/images'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import Magnetic from './Magnetic'

export default function Header({ pathname }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useLenis()
  const menuRef = useRef(null)
  const burgerRef = useRef(null)
  const tlRef = useRef(null)

  // Hide on scroll down, reveal on scroll up; solid background once scrolled.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) > 6) setHidden(y > last && y > 300)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  // Close menu when route changes
  useEffect(() => { setOpen(false) }, [pathname])

  // Menu open/close animation + scroll lock + focus handling
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return
    const reduced = prefersReducedMotion()
    const links = menu.querySelectorAll('[data-menu-item]')
    tlRef.current?.kill()

    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
      const tl = gsap.timeline()
      tl.set(menu, { autoAlpha: 1 })
        .fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: reduced ? 0 : 0.9, ease: 'expo.inOut' })
        .fromTo(links, { yPercent: 110 },
          { yPercent: 0, duration: reduced ? 0 : 1, stagger: 0.06, ease: 'expo.out' }, reduced ? 0 : '-=0.35')
      tlRef.current = tl
      const first = menu.querySelector('a')
      first?.focus({ preventScroll: true })
      const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    } else {
      document.body.style.overflow = ''
      lenis?.start()
      if (gsap.getProperty(menu, 'autoAlpha') > 0) {
        tlRef.current = gsap.timeline()
          .to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: reduced ? 0 : 0.7, ease: 'expo.inOut' })
          .set(menu, { autoAlpha: 0 })
        burgerRef.current?.focus({ preventScroll: true })
      }
    }
  }, [open, lenis])

  const overHero = pathname === '/' && !scrolled && !open
  const tone = open ? 'text-ink' : overHero ? 'text-on-image' : 'text-ink'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[120] transition-[transform,background-color,color,backdrop-filter] duration-700 ${tone} ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${scrolled && !open ? 'bg-bg/80 backdrop-blur-md' : 'bg-transparent'}`}
        style={{ transitionTimingFunction: 'var(--ease-out)' }}
      >
        <div className="wrap flex items-center justify-between" style={{ height: 'var(--header-h)' }}>
          <Link to="/" aria-label={`${SITE.name}, home`} className="relative z-10">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-9">
              {NAV.map((item, i) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `group relative inline-flex items-start gap-1 text-[0.95rem] tracking-wide ${isActive ? 'font-display italic text-[1.1rem]' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="link-underline pb-0.5" style={isActive ? { backgroundSize: '100% 1px' } : undefined}>{item.label}</span>
                        <sup className="font-display text-[0.6rem] italic opacity-60">0{i + 1}</sup>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            <ThemeToggle />
            <div className="hidden lg:block"><Magnetic strength={0.25}>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 py-2">
                <span data-magnetic-inner className="font-display text-[1.1rem] italic link-underline pb-0.5">Book a fitting</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-current/40 transition-[border-color,color] duration-500 group-hover:border-transparent group-hover:text-[#2b211d] group-hover:[background:var(--grad-gold)]">
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 transition-transform duration-500 group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" /></svg>
                </span>
              </a>
            </Magnetic></div>
            <button
              ref={burgerRef}
              type="button"
              className="md:hidden relative z-10 grid h-11 w-11 place-items-center"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px bg-current transition-all duration-500 ${open ? 'top-1.5 w-full -rotate-45' : 'top-3 w-4'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="invisible fixed inset-0 z-[110] flex flex-col bg-grad-blush text-ink md:hidden"
        style={{ paddingTop: 'calc(var(--header-h) + 2rem)' }}
        data-lenis-prevent
      >
        <img
          src={img(IMAGES.mehndiHands, 600)}
          alt=""
          className="pointer-events-none absolute right-0 bottom-0 h-[34%] w-[44%] object-cover"
          style={{ borderRadius: 'var(--radius-arch)' }}
        />
        <nav aria-label="Mobile" className="wrap">
          <ul className="space-y-1">
            {NAV.map((item, i) => (
              <li key={item.to} className="overflow-hidden">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  data-menu-item
                  className={({ isActive }) =>
                    `flex items-baseline gap-4 font-display text-[clamp(3rem,15vw,5rem)] leading-[1.05] tracking-tight ${isActive ? 'italic' : ''}`
                  }
                >
                  <span className="font-display text-sm italic text-gold-text">(0{i + 1})</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative z-10 mt-auto w-[52%] pb-10 text-sm leading-relaxed" style={{ paddingLeft: 'var(--space-gutter)' }}>
          <p className="font-display mb-2 italic text-gold-text">Visit us</p>
          {SITE.address.map((l) => <p key={l}>{l}</p>)}
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-4 inline-block underline underline-offset-4">
            WhatsApp us
          </a>
        </div>
      </div>
    </>
  )
}
