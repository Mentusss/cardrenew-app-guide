import type { Glyph } from '../data'

export function IconBack({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  )
}

export function IconCheck({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 12.5l5.2 5.2L20 7" />
    </svg>
  )
}

export function IconWarn({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.5L22 20H2L12 3.5z" />
      <path d="M12 10v4.5" />
      <circle cx="12" cy="17.2" r="0.4" fill="currentColor" />
    </svg>
  )
}

export function IconChevron({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

export function GlyphIcon({ glyph, className = 'w-12 h-12' }: { glyph: Glyph; className?: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (glyph) {
    case 'front':
      return (
        <svg viewBox="0 0 48 48" {...common} className={className} aria-hidden="true">
          <rect x="13" y="6" width="22" height="32" rx="3" />
          <rect x="18" y="12" width="12" height="10" rx="1.5" />
          <path d="M18 28h12M18 32h7" />
          <circle cx="31.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'back':
      return (
        <svg viewBox="0 0 48 48" {...common} className={className} aria-hidden="true">
          <rect x="13" y="6" width="22" height="32" rx="3" />
          <circle cx="24" cy="21" r="6.5" />
          <path d="M24 14.5v13M17.5 21h13" />
        </svg>
      )
    case 'corner':
      return (
        <svg viewBox="0 0 48 48" {...common} className={className} aria-hidden="true">
          <path d="M10 20V10h10" />
          <rect x="18" y="14" width="20" height="28" rx="3" strokeDasharray="4 3" />
          <circle cx="24" cy="20" r="4.5" />
        </svg>
      )
    case 'light':
      return (
        <svg viewBox="0 0 48 48" {...common} className={className} aria-hidden="true">
          <rect x="14" y="12" width="20" height="28" rx="3" />
          <path d="M40 6l-9 9" strokeWidth="2.4" />
          <path d="M36 4.5L42 10.5M32 3l3.5 3.5" strokeWidth="1.2" />
          <circle cx="40" cy="6" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'backlight':
      return (
        <svg viewBox="0 0 48 48" {...common} className={className} aria-hidden="true">
          <rect x="14" y="12" width="20" height="28" rx="3" />
          <path d="M24 4v5M24 43v-5M6 26h5M37 26h5" />
          <circle cx="24" cy="26" r="5" strokeDasharray="3 2.5" />
        </svg>
      )
    case 'macro':
      return (
        <svg viewBox="0 0 48 48" {...common} className={className} aria-hidden="true">
          <rect x="8" y="18" width="32" height="12" rx="2" />
          <path d="M12 18v12M20 18v12M28 18v12M36 18v12" strokeWidth="1" />
          <circle cx="24" cy="24" r="7.5" strokeDasharray="3 2.5" />
        </svg>
      )
  }
}
