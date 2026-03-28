/**
 * PubCrest — an SVG pub crest / shield logo.
 * Combines a heraldic shield shape with the Union Jack,
 * a hop garland, and a beer mug. Pure SVG, no external deps.
 *
 * Props:
 *   size — number, controls width/height (default 48)
 */
export default function PubCrest({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="British Pub crest"
      role="img"
    >
      {/* ── Outer glow ring ── */}
      <circle cx="50" cy="50" r="47" stroke="#c9a84c" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />

      {/* ── Shield background ── */}
      <path
        d="M50 8 L82 20 L82 55 Q82 78 50 92 Q18 78 18 55 L18 20 Z"
        fill="#012169"
      />

      {/* ── Union Jack diagonals (white) ── */}
      <path d="M18 20 L82 70 M82 20 L18 70" stroke="white" strokeWidth="8" strokeLinecap="round" clipPath="url(#shield-clip)" />
      {/* Union Jack diagonals (red) */}
      <path d="M18 20 L82 70 M82 20 L18 70" stroke="#c8102e" strokeWidth="4" strokeLinecap="round" clipPath="url(#shield-clip)" />

      {/* ── Union Jack cross (white) ── */}
      <path d="M50 8 L50 92 M18 50 L82 50" stroke="white" strokeWidth="10" clipPath="url(#shield-clip)" />
      {/* Union Jack cross (red) */}
      <path d="M50 8 L50 92 M18 50 L82 50" stroke="#c8102e" strokeWidth="6" clipPath="url(#shield-clip)" />

      {/* ── Clip path matching shield ── */}
      <defs>
        <clipPath id="shield-clip">
          <path d="M50 8 L82 20 L82 55 Q82 78 50 92 Q18 78 18 55 L18 20 Z" />
        </clipPath>
      </defs>

      {/* ── Shield border ── */}
      <path
        d="M50 8 L82 20 L82 55 Q82 78 50 92 Q18 78 18 55 L18 20 Z"
        stroke="#c9a84c"
        strokeWidth="2"
        fill="none"
      />

      {/* ── Gold crown above shield ── */}
      <g transform="translate(50, 5)">
        {/* Crown base */}
        <rect x="-12" y="-3" width="24" height="5" rx="1" fill="#c9a84c" />
        {/* Crown points */}
        <polygon points="-10,-3 -8,-10 -6,-3" fill="#c9a84c" />
        <polygon points="-2,-3  0,-13  2,-3"  fill="#c9a84c" />
        <polygon points=" 6,-3  8,-10 10,-3" fill="#c9a84c" />
        {/* Crown gems */}
        <circle cx="-8" cy="-8"  r="1.5" fill="#c8102e" />
        <circle cx=" 0" cy="-11" r="1.5" fill="#012169" />
        <circle cx=" 8" cy="-8"  r="1.5" fill="#c8102e" />
      </g>

      {/* ── Hop/laurel sprigs either side ── */}
      {/* Left sprig */}
      <g opacity="0.8">
        <path d="M14 45 Q8 38 10 30" stroke="#c9a84c" strokeWidth="1.2" fill="none" />
        <circle cx="10" cy="30" r="3"  fill="#c9a84c" opacity="0.6" />
        <circle cx="8"  cy="38" r="2.5" fill="#c9a84c" opacity="0.5" />
        <circle cx="12" cy="43" r="2"  fill="#c9a84c" opacity="0.4" />
      </g>
      {/* Right sprig */}
      <g opacity="0.8">
        <path d="M86 45 Q92 38 90 30" stroke="#c9a84c" strokeWidth="1.2" fill="none" />
        <circle cx="90" cy="30" r="3"  fill="#c9a84c" opacity="0.6" />
        <circle cx="92" cy="38" r="2.5" fill="#c9a84c" opacity="0.5" />
        <circle cx="88" cy="43" r="2"  fill="#c9a84c" opacity="0.4" />
      </g>

      {/* ── Small beer mug icon at bottom of shield ── */}
      <g transform="translate(50, 63)" opacity="0.9">
        {/* Mug body */}
        <rect x="-7" y="-8" width="12" height="13" rx="1.5" fill="#c9a84c" />
        {/* Handle */}
        <path d="M5 -5 Q10 -5 10 0 Q10 5 5 5" stroke="#c9a84c" strokeWidth="2" fill="none" />
        {/* Foam */}
        <ellipse cx="-1" cy="-8" rx="7" ry="3" fill="white" opacity="0.9" />
      </g>
    </svg>
  )
}
