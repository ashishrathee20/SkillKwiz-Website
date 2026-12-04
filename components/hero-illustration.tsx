/**
 * Light-themed illustration for the "Skill Assessment" banner slide:
 * a laptop showing a multiple-choice quiz, with a stopwatch, light bulb and plant.
 * Inline SVG, so there is no external request and nothing to break.
 */
export default function HeroIllustration({ className }: { className?: string }) {
  const font = "Inter, Arial, sans-serif";
  const options = [
    { y: 196, label: "A", w: 150, state: "idle" },
    { y: 232, label: "B", w: 120, state: "correct" },
    { y: 268, label: "C", w: 160, state: "idle" },
    { y: 304, label: "D", w: 110, state: "idle" },
  ] as const;

  return (
    <svg
      viewBox="0 0 600 450"
      className={className}
      role="img"
      aria-labelledby="hero-illustration-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="hero-illustration-title">
        Illustration of a skill assessment quiz on a laptop, with a stopwatch and a light bulb
      </title>
      <defs>
        <linearGradient id="hq-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f8ff" />
          <stop offset="1" stopColor="#fff8ee" />
        </linearGradient>
        <linearGradient id="hq-progress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2a8bea" />
          <stop offset="1" stopColor="#48caed" />
        </linearGradient>
        <filter id="hq-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#00418d" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="600" height="450" rx="32" fill="url(#hq-bg)" />
      <circle cx="90" cy="90" r="64" fill="#48caed" opacity="0.14" />
      <circle cx="540" cy="380" r="80" fill="#ff9d00" opacity="0.12" />
      <circle cx="520" cy="70" r="30" fill="#f73c5c" opacity="0.1" />
      <path d="M0 395 Q150 360 300 392 T600 380 V450 H0 Z" fill="#e6f0fb" />

      {/* Sparkles */}
      {[
        [470, 160, "#f6c648"],
        [130, 300, "#48caed"],
        [545, 230, "#f73c5c"],
      ].map(([x, y, c]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${Number(y) - 9} L${Number(x) + 3} ${Number(y) - 3} L${Number(x) + 9} ${y} L${Number(x) + 3} ${Number(y) + 3} L${x} ${Number(y) + 9} L${Number(x) - 3} ${Number(y) + 3} L${Number(x) - 9} ${y} L${Number(x) - 3} ${Number(y) - 3} Z`}
          fill={String(c)}
        />
      ))}

      {/* Laptop */}
      <g filter="url(#hq-shadow)">
        <rect x="150" y="96" width="300" height="246" rx="16" fill="#1e3a5f" />
        <path d="M110 342 H490 L470 368 Q466 374 458 374 H142 Q134 374 130 368 Z" fill="#cbd5e1" />
      </g>
      <rect x="250" y="342" width="100" height="8" rx="4" fill="#94a3b8" />
      <rect x="162" y="108" width="276" height="222" rx="8" fill="#ffffff" />

      {/* Screen: header */}
      <text x="178" y="134" fontSize="12" fontWeight="700" fill="#00418d" fontFamily={font}>
        Question 3 of 10
      </text>
      <rect x="330" y="124" width="92" height="8" rx="4" fill="#e2e8f0" />
      <rect x="330" y="124" width="28" height="8" rx="4" fill="url(#hq-progress)" />
      <rect x="178" y="150" width="210" height="9" rx="4.5" fill="#334155" />
      <rect x="178" y="166" width="150" height="9" rx="4.5" fill="#94a3b8" />

      {/* Screen: answer options */}
      {options.map((o) => {
        const correct = o.state === "correct";
        return (
          <g key={o.label}>
            <rect
              x="178"
              y={o.y - 4}
              width="244"
              height="28"
              rx="8"
              fill={correct ? "#e8f8ef" : "#f8fafc"}
              stroke={correct ? "#22c55e" : "#e2e8f0"}
              strokeWidth="2"
            />
            <circle cx="195" cy={o.y + 10} r="9" fill={correct ? "#22c55e" : "#ffffff"} stroke={correct ? "#22c55e" : "#94a3b8"} strokeWidth="2" />
            {correct ? (
              <path d={`M190 ${o.y + 10} l4 4 l7 -8`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <text x="195" y={o.y + 14} textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b" fontFamily={font}>
                {o.label}
              </text>
            )}
            <rect x="214" y={o.y + 6} width={o.w} height="8" rx="4" fill={correct ? "#86efac" : "#cbd5e1"} />
          </g>
        );
      })}

      {/* Stopwatch */}
      <g transform="translate(500 140)">
        <rect x="-6" y="-46" width="12" height="10" rx="3" fill="#f73c5c" />
        <circle r="36" fill="#ffffff" stroke="#2a8bea" strokeWidth="6" filter="url(#hq-shadow)" />
        <circle r="4" fill="#00418d" />
        <line x1="0" y1="0" x2="0" y2="-22" stroke="#00418d" strokeWidth="4" strokeLinecap="round" />
        <line x1="0" y1="0" x2="15" y2="8" stroke="#f73c5c" strokeWidth="3" strokeLinecap="round" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1="0" y1="-28" x2="0" y2="-24" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a})`} />
        ))}
      </g>

      {/* Light bulb */}
      <g transform="translate(92 168)">
        <circle r="44" fill="#f6c648" opacity="0.18" />
        <path d="M0 -30 a24 24 0 0 1 14 43 v9 h-28 v-9 a24 24 0 0 1 14 -43 Z" fill="#f6c648" />
        <rect x="-12" y="24" width="24" height="7" rx="2" fill="#94a3b8" />
        <rect x="-9" y="33" width="18" height="6" rx="3" fill="#64748b" />
        <path d="M-6 6 l6 -8 l6 8" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Plant */}
      <g transform="translate(528 330)">
        <path d="M0 0 C-30 -20 -26 -56 -6 -66 C-2 -40 4 -22 0 0 Z" fill="#22c55e" />
        <path d="M0 0 C28 -16 30 -48 14 -60 C8 -36 2 -20 0 0 Z" fill="#16a34a" />
        <path d="M-20 0 H20 L15 36 Q14 42 8 42 H-8 Q-14 42 -15 36 Z" fill="#ff9d00" />
      </g>
    </svg>
  );
}
