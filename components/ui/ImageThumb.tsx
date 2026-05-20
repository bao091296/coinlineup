import Image from 'next/image'

interface ImageThumbProps {
  category?: string
  alt?: string
  className?: string
  compact?: boolean
  /** Pass article slug or any unique string → same seed = same photo every time */
  seed?: string
}

/**
 * Convert any string to a stable picsum seed number (100–999).
 * Same string → same number → same photo on every render.
 */
function toSeed(str: string): number {
  let h = 5381
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(h, 31) + str.charCodeAt(i)) | 0
  }
  return 100 + (Math.abs(h) % 900)
}

/**
 * Per-category default seed pool — ensures visually distinct "themes"
 * even when no article slug is provided.
 */
const CATEGORY_DEFAULTS: Record<string, string> = {
  news:      'breaking-crypto-news',
  markets:   'market-trading-finance',
  guides:    'education-learning-guide',
  projects:  'blockchain-technology-project',
  sponsored: 'premium-business-feature',
  default:   'cryptocurrency-digital',
}

/**
 * Overlay badge color per category.
 */
const BADGE: Record<string, { bg: string; text: string; label: string }> = {
  news:      { bg: 'rgba(0,102,255,0.85)',  text: '#fff', label: 'NEWS' },
  markets:   { bg: 'rgba(180,83,9,0.85)',   text: '#fff', label: 'MARKETS' },
  guides:    { bg: 'rgba(22,163,74,0.85)',  text: '#fff', label: 'GUIDE' },
  projects:  { bg: 'rgba(124,58,237,0.85)', text: '#fff', label: 'PROJECT' },
  sponsored: { bg: 'rgba(217,119,6,0.85)',  text: '#fff', label: 'SPONSORED' },
  default:   { bg: 'rgba(71,85,105,0.85)',  text: '#fff', label: 'ARTICLE' },
}

export default function ImageThumb({
  category = 'default',
  alt = '',
  className = '',
  compact = false,
  seed,
}: ImageThumbProps) {
  const rawSeed  = seed ?? CATEGORY_DEFAULTS[category] ?? CATEGORY_DEFAULTS.default
  const numSeed  = toSeed(rawSeed)
  const badge    = BADGE[category] ?? BADGE.default
  const [w, h]   = compact ? [160, 160] : [800, 450]
  const src      = `https://picsum.photos/seed/${numSeed}/${w}/${h}`

  return (
    <div
      className={`relative w-full overflow-hidden bg-surface-secondary ${className}`}
      style={{ aspectRatio: compact ? '1 / 1' : '16 / 9' }}
      role="img"
      aria-label={alt}
    >
      {/* Real demo photo */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={compact ? '80px' : '(max-width: 768px) 100vw, 50vw'}
        className="object-cover"
        unoptimized
      />

      {/* Subtle bottom gradient for text legibility */}
      {!compact && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 50%)' }}
        />
      )}

      {/* Category badge — top-left */}
      {!compact && (
        <span
          className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-widest"
          style={{ background: badge.bg, color: badge.text, fontFamily: 'var(--font-plus-jakarta)' }}
        >
          {badge.label}
        </span>
      )}
    </div>
  )
}
