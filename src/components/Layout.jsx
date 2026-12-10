import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { useLenis } from '../lib/SmoothScroll'
import Header from './Header'
import Footer from './Footer'
import Cursor from './Cursor'
import Scrollbar from './Scrollbar'
import Home from '../pages/Home'
import Collection from '../pages/Collection'
import About from '../pages/About'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

/**
 * Pages read this to know how long to wait before their intro plays
 * (the transition curtain needs time to lift).
 */
const TransitionContext = createContext({ enterDelay: () => 0 })
export const usePageTransition = () => useContext(TransitionContext)

export default function Layout() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const lenis = useLenis()
  const curtainRef = useRef(null)
  const mainRef = useRef(null)
  const enterDelayRef = useRef(0.15)
  const isFirst = useRef(true)

  // Leaving: cover the screen, then swap the route underneath.
  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      if (location.key !== displayLocation.key) setDisplayLocation(location)
      return
    }
    const panels = curtainRef.current.querySelectorAll('[data-panel]')
    const word = curtainRef.current.querySelector('[data-word]')
    lenis?.stop()

    if (prefersReducedMotion()) {
      gsap.set(curtainRef.current, { autoAlpha: 1 })
      gsap.set(panels, { scaleY: 1 })
      setDisplayLocation(location)
      return
    }

    const tl = gsap.timeline({ onComplete: () => setDisplayLocation(location) })
    tl.set(curtainRef.current, { autoAlpha: 1 })
      .fromTo(panels, { scaleY: 0, transformOrigin: '50% 100%' },
        { scaleY: 1, duration: 0.75, ease: 'expo.inOut', stagger: 0.08 })
      .fromTo(word, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' }, '-=0.35')
    return () => tl.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  // Entering: reset scroll, then lift the curtain off the new page.
  useLayoutEffect(() => {
    if (isFirst.current) { isFirst.current = false; return }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    ScrollTrigger.refresh()
    mainRef.current?.focus({ preventScroll: true })

    const panels = curtainRef.current.querySelectorAll('[data-panel]')
    const word = curtainRef.current.querySelector('[data-word]')
    const reduced = prefersReducedMotion()
    enterDelayRef.current = reduced ? 0 : 0.55

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(curtainRef.current, { autoAlpha: 0 })
        lenis?.start()
      },
    })
    if (reduced) {
      tl.to(curtainRef.current, { autoAlpha: 0, duration: 0.2 })
    } else {
      tl.to(word, { yPercent: -110, duration: 0.5, ease: 'expo.in' })
        .to([...panels].reverse(), {
          scaleY: 0, transformOrigin: '50% 0%', duration: 0.8, ease: 'expo.inOut', stagger: 0.08,
        }, '-=0.15')
    }
    return () => tl.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayLocation.pathname])

  // Images lean gently with scroll speed, then settle (classic editorial-site detail).
  useEffect(() => {
    if (prefersReducedMotion()) return
    const proxy = { skew: 0 }
    const clamp = gsap.utils.clamp(-3.5, 3.5)
    const apply = () => {
      const v = `skewY(${proxy.skew.toFixed(3)}deg)`
      document.querySelectorAll('[data-skew]').forEach((el) => { el.style.transform = v })
    }
    const st = ScrollTrigger.create({
      onUpdate(self) {
        const s = clamp(self.getVelocity() / -450)
        if (Math.abs(s) > Math.abs(proxy.skew)) {
          proxy.skew = s
          gsap.to(proxy, { skew: 0, duration: 0.9, ease: 'power3.out', overwrite: true, onUpdate: apply })
        }
      },
    })
    return () => st.kill()
  }, [])

  const ctx = useRef({ enterDelay: () => enterDelayRef.current }).current

  return (
    <TransitionContext.Provider value={ctx}>
      <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-ink focus:text-bg focus:px-4 focus:py-3">
        Skip to content
      </a>
      <Cursor />
      <Scrollbar />
      <Header pathname={displayLocation.pathname} />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Routes location={displayLocation}>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />

      {/* Page transition curtain */}
      <div ref={curtainRef} aria-hidden="true" className="fixed inset-0 z-[150] pointer-events-none invisible">
        <div data-panel className="absolute inset-0 origin-bottom scale-y-0" style={{ background: 'var(--c-curtain)' }} />
        <div data-panel className="absolute inset-0 origin-bottom scale-y-0 grid place-items-center" style={{ background: 'var(--c-curtain-2)' }}>
          <div className="overflow-hidden">
            <p data-word className="font-display italic t-h2" style={{ color: 'var(--c-bg)' }}>
              Nighat&rsquo;s
            </p>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  )
}
