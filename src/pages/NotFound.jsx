import { Link } from 'react-router'
import usePageTitle from '../hooks/usePageTitle'
import { SplitReveal } from '../components/Motion'
import { RingsMotif } from '../components/Motifs'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="wrap grid min-h-[100svh] place-items-center text-center" style={{ paddingTop: 'var(--header-h)' }}>
      <div>
        <RingsMotif className="mx-auto h-28 w-auto" />
        <SplitReveal as="h1" className="t-h1 mt-8" type="chars" onMount stagger={0.03}>
          Lost <em>the</em> way?
        </SplitReveal>
        <p className="mt-6 text-ink-soft">This page has slipped off like a ring after dancing.</p>
        <Link to="/" className="btn btn--ghost mt-10">Back to the house</Link>
      </div>
    </section>
  )
}
