/**
 * Intro illustration (vector, gently animated): a project skyline with a map pin,
 * a lead notification coming in and a booked site visit, the story of what we do.
 */
export function IntroArt({ className }: { className?: string }) {
  const windows = (x: number, y: number, cols: number, rows: number, lit: number[]) =>
    Array.from({ length: cols * rows }, (_, i) => {
      const cx = x + (i % cols) * 16;
      const cy = y + Math.floor(i / cols) * 18;
      const on = lit.includes(i);
      return <rect key={i} x={cx} y={cy} width={9} height={10} rx={2} fill={on ? "#ffd27a" : "rgba(255,255,255,0.22)"} className={on ? "ia-blink" : undefined} style={on ? { animationDelay: `${(i % 5) * 0.7}s` } : undefined} />;
    });

  return (
    <svg viewBox="0 0 520 320" className={className} role="img" aria-label="A housing project skyline with a new lead and a booked site visit">
      <defs>
        <linearGradient id="ia-t1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7b5cff" />
          <stop offset="1" stopColor="#3d2a8f" />
        </linearGradient>
        <linearGradient id="ia-t2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff5c93" />
          <stop offset="1" stopColor="#b9124f" />
        </linearGradient>
        <linearGradient id="ia-t3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1f5c" />
          <stop offset="1" stopColor="#141238" />
        </linearGradient>
        <radialGradient id="ia-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb3cc" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffb3cc" stopOpacity="0" />
        </radialGradient>
        <filter id="ia-sh" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#2a143a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* glow + ground */}
      <circle cx="270" cy="150" r="150" fill="url(#ia-sun)" />
      <ellipse cx="270" cy="292" rx="230" ry="16" fill="#2a143a" opacity="0.07" />

      {/* skyline */}
      <g>
        <rect x="150" y="150" width="78" height="142" rx="6" fill="url(#ia-t3)" />
        {windows(160, 164, 4, 6, [2, 9, 15, 20])}
        <rect x="232" y="70" width="92" height="222" rx="6" fill="url(#ia-t1)" />
        <rect x="262" y="58" width="32" height="14" rx="3" fill="#5b43d6" />
        {windows(244, 86, 5, 10, [1, 7, 12, 18, 23, 31, 36, 44])}
        <rect x="328" y="124" width="70" height="168" rx="6" fill="url(#ia-t2)" />
        {windows(337, 138, 4, 8, [3, 6, 13, 22, 27])}
        <rect x="402" y="196" width="52" height="96" rx="5" fill="#e9e3f7" />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={410 + (i % 2) * 20} y={208 + Math.floor(i / 2) * 26} width={14} height={14} rx={2} fill="#c9bfe6" />
        ))}
        <rect x="104" y="214" width="42" height="78" rx="5" fill="#f1ecfa" />
        <path d="M110 214l15-16 15 16z" fill="#ddd2f3" />
        {/* trees */}
        <circle cx="470" cy="270" r="14" fill="#2dd4bf" opacity="0.7" />
        <rect x="468.5" y="276" width="3" height="16" fill="#1a9b8b" />
        <circle cx="88" cy="274" r="11" fill="#2dd4bf" opacity="0.6" />
        <rect x="86.5" y="279" width="3" height="13" fill="#1a9b8b" />
        <rect x="70" y="291" width="410" height="2" rx="1" fill="#2a143a" opacity="0.12" />
      </g>

      {/* map pin over the tower */}
      <g className="ia-bounce">
        <path d="M278 10c-12 0-22 9.6-22 21.6C256 47 278 66 278 66s22-19 22-34.4C300 19.6 290 10 278 10z" fill="#e0306b" />
        <circle cx="278" cy="31" r="8" fill="#fff" />
      </g>

      {/* lead notification */}
      <g className="ia-float" filter="url(#ia-sh)">
        <rect x="4" y="96" width="176" height="56" rx="14" fill="#fff" />
        <circle cx="30" cy="124" r="13" fill="#ffe1ec" />
        <path d="M24 124h12M30 118v12" stroke="#e0306b" strokeWidth="2.6" strokeLinecap="round" />
        <text x="51" y="119" fontSize="12" fontWeight="600" fill="#2a143a">New lead</text>
        <text x="51" y="136" fontSize="10.5" fill="#7a6d86">3 BHK enquiry · Meta ad</text>
      </g>

      {/* site visit booked */}
      <g className="ia-float" style={{ animationDelay: "-2.5s" }} filter="url(#ia-sh)">
        <rect x="356" y="26" width="160" height="56" rx="14" fill="#fff" />
        <circle cx="382" cy="54" r="13" fill="#d7f6ef" />
        <path d="m376 54 4.5 4.5 8-9" fill="none" stroke="#12a37f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="403" y="49" fontSize="12" fontWeight="600" fill="#2a143a">Site visit booked</text>
        <text x="403" y="66" fontSize="10.5" fill="#7a6d86">Saturday · 11:00 am</text>
      </g>

      {/* small growth chip */}
      <g className="ia-float" style={{ animationDelay: "-1.2s" }} filter="url(#ia-sh)">
        <rect x="20" y="196" width="76" height="40" rx="12" fill="#fff" />
        <path d="M32 224l10-7 9 4 14-12" fill="none" stroke="#6e5bff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="70" y="221" fontSize="11" fontWeight="700" fill="#2a143a">+3×</text>
      </g>
    </svg>
  );
}
