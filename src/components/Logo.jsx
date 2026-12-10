/** Wordmark: italic Bodoni name over a tracked "Outlet" label, with a ring mark. */
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 leading-none ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" fill="none" aria-hidden="true">
        <circle cx="20" cy="23" r="12" stroke="var(--c-gold)" strokeWidth="1.2" />
        <path d="M15.5 10.5 20 5l4.5 5.5L20 13z" stroke="var(--c-gold)" strokeWidth="1.2" strokeLinejoin="round" />
        <text x="20" y="28" textAnchor="middle" fontFamily="var(--font-display)" fontStyle="italic" fontSize="14" fill="currentColor">N</text>
      </svg>
      <span className="flex flex-col">
        <span className="font-display italic text-[1.35rem] tracking-tight">Nighat&rsquo;s</span>
        <span className="label mt-0.5 !text-[0.56rem] !tracking-[0.5em] opacity-80">Outlet</span>
      </span>
    </span>
  )
}
