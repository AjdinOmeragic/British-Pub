/**
 * PintGlass — a pure-SVG British pint glass.
 * Props:
 *   beerColor   — CSS colour for the beer body  (default: '#E8820C')
 *   foamColor   — CSS colour for the foam head   (default: '#F5E6C8')
 *   label       — text shown on the glass        (default: '')
 *   size        — width in px                    (default: 120)
 *   animate     — whether to run pour animation  (default: false)
 *   className   — extra class names
 */
export default function PintGlass({
  beerColor  = '#E8820C',
  foamColor  = '#F5E6C8',
  label      = '',
  size       = 120,
  animate    = false,
  className  = '',
}) {
  const id = `pg-${label.replace(/\s+/g, '-').toLowerCase() || Math.random().toString(36).slice(2)}`

  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 100 140"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={label ? `Pint of ${label}` : 'Pint glass'}
      role="img"
    >
      <defs>
        {/* Clip path: trapezoid glass shape */}
        <clipPath id={`clip-${id}`}>
          <polygon points="22,8 78,8 88,128 12,128" />
        </clipPath>

        {/* Beer liquid — fills from bottom */}
        <linearGradient id={`beer-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={beerColor} stopOpacity="0.7" />
          <stop offset="40%"  stopColor={beerColor} stopOpacity="1"   />
          <stop offset="100%" stopColor={beerColor} stopOpacity="0.75" />
        </linearGradient>

        {/* Foam gradient */}
        <linearGradient id={`foam-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffffff"  stopOpacity="0.95" />
          <stop offset="100%" stopColor={foamColor} stopOpacity="1"   />
        </linearGradient>

        {/* Glass highlight */}
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="30%"  stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0"  />
        </linearGradient>
      </defs>

      {/* ── Glass body (empty / background) ── */}
      <polygon
        points="22,8 78,8 88,128 12,128"
        fill="rgba(255,255,255,0.06)"
        stroke="rgba(201,168,76,0.55)"
        strokeWidth="1.5"
      />

      {/* ── Beer liquid ── */}
      <g clipPath={`url(#clip-${id})`}>
        <rect
          x="10" y="28" width="82" height="104"
          fill={`url(#beer-${id})`}
          className={animate ? 'pint-pour' : ''}
        />
        {/* Bubble streaks */}
        <line x1="35" y1="125" x2="33" y2="40" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <line x1="52" y1="125" x2="51" y2="35" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        <line x1="68" y1="125" x2="67" y2="45" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
      </g>

      {/* ── Foam head ── */}
      <g clipPath={`url(#clip-${id})`}>
        {/* Foam base rectangle */}
        <rect x="10" y="18" width="82" height="18" fill={`url(#foam-${id})`} />
        {/* Foam bumps (ellipses along top) */}
        <ellipse cx="24" cy="19" rx="8"  ry="6" fill="white" opacity="0.9" />
        <ellipse cx="36" cy="17" rx="9"  ry="7" fill="white" opacity="0.95" />
        <ellipse cx="50" cy="15" rx="10" ry="8" fill="white" opacity="1"    />
        <ellipse cx="64" cy="17" rx="9"  ry="7" fill="white" opacity="0.95" />
        <ellipse cx="76" cy="19" rx="7"  ry="5" fill="white" opacity="0.9"  />
        {/* Foam overlap to smooth */}
        <ellipse cx="30" cy="18" rx="8"  ry="5" fill="white" opacity="0.7" />
        <ellipse cx="58" cy="16" rx="8"  ry="5" fill="white" opacity="0.75" />
      </g>

      {/* ── Glass highlight (left edge shine) ── */}
      <polygon
        points="22,8 32,8 38,128 12,128"
        fill={`url(#glass-${id})`}
      />

      {/* ── Glass rim ── */}
      <line x1="22" y1="8" x2="78" y2="8"
        stroke="rgba(201,168,76,0.7)" strokeWidth="1.5" strokeLinecap="round" />

      {/* ── Glass base ── */}
      <line x1="12" y1="128" x2="88" y2="128"
        stroke="rgba(201,168,76,0.6)" strokeWidth="2" strokeLinecap="round" />
      <rect x="10" y="128" width="80" height="5" rx="2"
        fill="rgba(201,168,76,0.2)" />

      {/* ── Label text on glass ── */}
      {label && (
        <text
          x="50" y="82"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="8"
          fontFamily="'Cinzel', Georgia, serif"
          letterSpacing="0.5"
          fill="rgba(255,255,255,0.85)"
          style={{ textTransform: 'uppercase' }}
        >
          {label.length > 10 ? label.slice(0, 10) : label}
        </text>
      )}
    </svg>
  )
}
