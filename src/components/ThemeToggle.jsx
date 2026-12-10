import { useTheme } from '../lib/Theme'

/** Light / dark switch: both icons sit in the track, a knob slides between them. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      className={`relative inline-flex h-8 w-[3.75rem] shrink-0 items-center rounded-full border border-current/30 p-[3px] ${className}`}
    >
      {/* knob */}
      <span
        aria-hidden="true"
        className="absolute top-[3px] left-[3px] h-[calc(100%-6px)] aspect-square rounded-full transition-transform duration-500"
        style={{
          background: 'var(--grad-gold)',
          transform: dark ? 'translateX(1.75rem)' : 'translateX(0)',
          transitionTimingFunction: 'var(--ease-out)',
        }}
      />
      {/* icons */}
      <span aria-hidden="true" className="relative z-10 grid h-full aspect-square place-items-center">
        <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-opacity duration-500 ${dark ? 'opacity-50' : 'opacity-100'}`} fill="none" stroke={dark ? 'currentColor' : '#2b211d'} strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </svg>
      </span>
      <span aria-hidden="true" className="relative z-10 ml-auto grid h-full aspect-square place-items-center">
        <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-opacity duration-500 ${dark ? 'opacity-100' : 'opacity-50'}`} fill="none" stroke={dark ? '#2b211d' : 'currentColor'} strokeWidth="1.7" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      </span>
    </button>
  )
}
