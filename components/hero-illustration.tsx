/**
 * Light-themed "skill assessment" illustration (inline SVG, no external request).
 * Replaces the old driving-licence photo. Uses the SkillKwiz logo palette.
 */
export default function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 450"
      className={className}
      role="img"
      aria-labelledby="hero-illustration-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="hero-illustration-title">
        Illustration of an online skill assessment with a checklist, score ring and results chart
      </title>
      <defs>
        <linearGradient id="hi-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef6ff" />
          <stop offset="1" stopColor="#fff4e6" />
        </linearGradient>
        <linearGradient id="hi-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a8bea" />
          <stop offset="1" stopColor="#48caed" />
        </linearGradient>
        <filter id="hi-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#00418d" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Soft background shapes */}
      <rect width="600" height="450" rx="32" fill="url(#hi-bg)" />
      <circle cx="520" cy="80" r="70" fill="#48caed" opacity="0.15" />
      <circle cx="70" cy="390" r="90" fill="#ff9d00" opacity="0.12" />
      <circle cx="560" cy="400" r="40" fill="#f73c5c" opacity="0.12" />
      <g fill="#2a8bea" opacity="0.25">
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3].map((c) => <circle key={`${r}-${c}`} cx={40 + c * 16} cy={40 + r * 16} r="2.5" />)
        )}
      </g>

      {/* Main assessment card */}
      <g filter="url(#hi-shadow)">
        <rect x="70" y="70" width="290" height="320" rx="20" fill="#ffffff" />
      </g>
      <rect x="70" y="70" width="290" height="56" rx="20" fill="#00418d" />
      <rect x="70" y="106" width="290" height="20" fill="#00418d" />
      <circle cx="98" cy="98" r="10" fill="#f6c648" />
      <rect x="118" y="90" width="120" height="8" rx="4" fill="#ffffff" opacity="0.9" />
      <rect x="118" y="103" width="80" height="6" rx="3" fill="#ffffff" opacity="0.5" />

      {/* Checklist rows */}
      {[
        { y: 152, color: "#2a8bea", w: 170, done: true },
        { y: 202, color: "#48caed", w: 140, done: true },
        { y: 252, color: "#ff9d00", w: 160, done: true },
        { y: 302, color: "#f73c5c", w: 120, done: false },
      ].map((row) => (
        <g key={row.y}>
          <rect x="94" y={row.y} width="28" height="28" rx="8" fill={row.done ? row.color : "#ffffff"} stroke={row.color} strokeWidth="2.5" />
          {row.done && (
            <path
              d={`M101 ${row.y + 14} l5 5 l10 -11`}
              fill="none"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x="136" y={row.y + 4} width={row.w} height="8" rx="4" fill="#cbd5e1" />
          <rect x="136" y={row.y + 18} width={row.w * 0.6} height="6" rx="3" fill="#e2e8f0" />
        </g>
      ))}

      {/* Submit button on card */}
      <rect x="94" y="346" width="110" height="26" rx="13" fill="#f73e5d" />
      <rect x="118" y="356" width="62" height="6" rx="3" fill="#ffffff" />

      {/* Score ring card */}
      <g filter="url(#hi-shadow)">
        <rect x="390" y="60" width="160" height="170" rx="20" fill="#ffffff" />
      </g>
      <circle cx="470" cy="135" r="46" fill="none" stroke="#e2e8f0" strokeWidth="12" />
      <circle
        cx="470"
        cy="135"
        r="46"
        fill="none"
        stroke="url(#hi-ring)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={`${2 * Math.PI * 46 * 0.85} ${2 * Math.PI * 46}`}
        transform="rotate(-90 470 135)"
      />
      <text x="470" y="143" textAnchor="middle" fontSize="26" fontWeight="700" fill="#00418d" fontFamily="Inter, Arial, sans-serif">
        85
      </text>
      <text x="470" y="210" textAnchor="middle" fontSize="13" fontWeight="600" fill="#64748b" fontFamily="Inter, Arial, sans-serif">
        Percentile score
      </text>

      {/* Bar chart card */}
      <g filter="url(#hi-shadow)">
        <rect x="390" y="250" width="160" height="140" rx="20" fill="#ffffff" />
      </g>
      {[
        { x: 414, h: 40, c: "#48caed" },
        { x: 442, h: 64, c: "#2a8bea" },
        { x: 470, h: 52, c: "#ff9d00" },
        { x: 498, h: 84, c: "#f73c5c" },
      ].map((b) => (
        <rect key={b.x} x={b.x} y={366 - b.h} width="18" height={b.h} rx="5" fill={b.c} />
      ))}
      <line x1="406" y1="368" x2="534" y2="368" stroke="#e2e8f0" strokeWidth="2" />

      {/* Verified badge */}
      <g transform="translate(330 330)">
        <circle r="34" fill="#f6c648" />
        <circle r="26" fill="#ffffff" />
        <path d="M-11 0 l7 8 l15 -16" fill="none" stroke="#00418d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-18 28 l-8 26 l14 -6 l8 12 l6 -26 Z" fill="#f73e5d" />
        <path d="M18 28 l8 26 l-14 -6 l-8 12 l-6 -26 Z" fill="#2a8bea" />
      </g>
    </svg>
  );
}
