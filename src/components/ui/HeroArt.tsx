"use client";

import { useEffect, useId, useRef } from "react";

const INK = "#2a1730";
const PINK = "#e82862";
const VIOLET = "#6e5bff";
const TEAL = "#2dd4bf";

/** A paper plane pointing along +x, centred on the origin (for animateMotion rotate="auto"). */
function Plane({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M18 0 L-14 -11 L-5 0 Z"
        fill="#ffd3e1"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 0 L-5 0 L-10 11 Z"
        fill="#ff9dbd"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M18 0 L-5 0 L-1 5 Z" fill={PINK} />
    </g>
  );
}

/** Small floating icon chip. */
function Chip({
  x,
  y,
  delay,
  children,
}: {
  x: number;
  y: number;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; 0 -10; 0 0"
          dur="5s"
          begin={delay}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines=".45 0 .55 1; .45 0 .55 1"
        />
        <circle r="24" fill="#fff" stroke={INK} strokeWidth="2" />
        {children}
      </g>
    </g>
  );
}

/**
 * Hero illustration: a line-art property skyline with paper planes flying through it on dashed
 * trails (echoing the plane in the headline), drifting clouds and a bouncing location pin.
 * Pure SVG + SMIL, so it costs no JS per frame; paused for reduced-motion users.
 */
export function HeroArt({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const art = svg.current;
    if (!art) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !motion.matches) art.unpauseAnimations();
      else art.pauseAnimations();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(art);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  const trail1 =
    "M -40 250 C 60 120 230 60 360 110 C 480 155 560 250 490 300 C 420 350 350 280 400 215 C 450 150 560 120 650 70";
  const trail2 =
    "M 650 360 C 540 300 470 380 380 350 C 300 322 260 250 180 240 C 100 230 40 280 -40 230";

  return (
    <svg
      ref={svg}
      viewBox="30 30 540 540"
      className={className}
      role="img"
      aria-label="Illustration: paper planes flying over a city skyline and a home with a location pin"
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="48%" r="50%">
          <stop offset="0" stopColor="#ffe3ee" />
          <stop offset=".6" stopColor="#f1ecff" />
          <stop offset="1" stopColor="#f1ecff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-tower`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#fbe9f0" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".2" stopColor="#fff" />
          <stop offset=".8" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask
          id={`${id}-edge`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="600"
          height="600"
        >
          <rect width="600" height="600" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>

      {/* soft backdrop */}
      <circle cx="300" cy="310" r="270" fill={`url(#${id}-bg)`} />
      <circle
        cx="300"
        cy="310"
        r="205"
        fill="none"
        stroke={VIOLET}
        strokeOpacity=".14"
        strokeWidth="1.5"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />

      {/* sun */}
      <circle cx="455" cy="150" r="34" fill="#ffd3e1" />

      {/* clouds */}
      <g opacity=".95">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="-20 0; 30 0; -20 0"
          dur="18s"
          repeatCount="indefinite"
        />
        <path
          d="M120 175 a22 22 0 0 1 40 -10 a18 18 0 0 1 30 14 h-70 z"
          fill="#fff"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <g opacity=".95">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="25 0; -25 0; 25 0"
          dur="22s"
          repeatCount="indefinite"
        />
        <path
          d="M410 245 a18 18 0 0 1 33 -8 a15 15 0 0 1 25 12 h-58 z"
          fill="#fff"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* ground */}
      <path
        d="M70 470 H530"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M110 486 H250 M290 486 H490"
        stroke={INK}
        strokeOpacity=".25"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
      />

      {/* tall tower */}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <rect
          x="300"
          y="190"
          width="84"
          height="280"
          rx="4"
          fill={`url(#${id}-tower)`}
        />
        <path d="M318 190 V170 H366 V190" fill="#fff" />
        <path d="M342 170 V150" strokeLinecap="round" />
      </g>
      <circle cx="342" cy="147" r="4" fill={PINK}>
        <animate
          attributeName="opacity"
          values="1;.25;1"
          dur="2.4s"
          repeatCount="indefinite"
        />
      </circle>
      {Array.from({ length: 7 }).map((_, r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={314 + c * 22}
            y={210 + r * 34}
            width="12"
            height="18"
            rx="2"
            fill={(r + c) % 4 === 1 ? PINK : "#f3d6e1"}
            opacity={(r + c) % 4 === 1 ? 0.85 : 1}
          />
        )),
      )}

      {/* mid-rise */}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <rect x="396" y="290" width="76" height="180" rx="4" fill="#f4f1ff" />
      </g>
      {Array.from({ length: 4 }).map((_, r) => (
        <rect
          key={r}
          x="410"
          y={308 + r * 38}
          width="48"
          height="14"
          rx="2"
          fill={r === 2 ? VIOLET : "#dcd5ff"}
          opacity={r === 2 ? 0.75 : 1}
        />
      ))}

      {/* house */}
      <g
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <rect x="150" y="372" width="126" height="98" fill="#fff" />
        <path d="M150 372 L213 316 L276 372 Z" fill="#ffe3ee" stroke="none" />
        <path d="M136 382 L213 312 L290 382" fill="none" />
        <rect x="196" y="418" width="34" height="52" rx="3" fill={PINK} />
        <rect x="164" y="394" width="24" height="22" rx="2" fill="#dcd5ff" />
        <rect x="240" y="394" width="24" height="22" rx="2" fill="#dcd5ff" />
        <path d="M252 340 V322 H266 V352" fill="#fff" />
      </g>

      {/* tree */}
      <g stroke={INK} strokeWidth="2.5" strokeLinecap="round">
        <path d="M110 470 V430" />
        <circle cx="110" cy="418" r="22" fill="#c9f5ec" />
      </g>
      <g stroke={INK} strokeWidth="2.5" strokeLinecap="round">
        <path d="M500 470 V440" />
        <circle cx="500" cy="428" r="16" fill="#c9f5ec" />
      </g>

      {/* location pin over the house */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; 0 -12; 0 0"
          dur="2.6s"
          repeatCount="indefinite"
          calcMode="spline"
          keySplines=".45 0 .55 1; .45 0 .55 1"
        />
        <path
          d="M213 296 C213 296 187 268 187 250 a26 26 0 0 1 52 0 C239 268 213 296 213 296 Z"
          fill={PINK}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle
          cx="213"
          cy="250"
          r="9"
          fill="#fff"
          stroke={INK}
          strokeWidth="2"
        />
      </g>
      <ellipse cx="213" cy="304" rx="12" ry="3" fill={INK} opacity=".15">
        <animate
          attributeName="rx"
          values="12;8;12"
          dur="2.6s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* floating chips: social, growth, chat */}
      <Chip x={100} y={300} delay="0s">
        <path
          d="M0 9 C-14 0 -12 -10 -6 -10 C-3 -10 -1 -8 0 -6 C1 -8 3 -10 6 -10 C12 -10 14 0 0 9 Z"
          fill={PINK}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </Chip>
      <Chip x={520} y={330} delay="1.2s">
        <path
          d="M-10 8 L-3 0 L3 5 L11 -6"
          fill="none"
          stroke={TEAL}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 -7 H11 V-1"
          fill="none"
          stroke={TEAL}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Chip>
      <Chip x={260} y={130} delay="2.4s">
        <path
          d="M-11 -8 H11 V6 H-2 L-8 11 V6 H-11 Z"
          fill={VIOLET}
          fillOpacity=".85"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </Chip>

      {/* flight trails + planes, faded out at the left and right edges */}
      <g mask={`url(#${id}-edge)`}>
        <path
          d={trail1}
          fill="none"
          stroke={PINK}
          strokeOpacity=".35"
          strokeWidth="2"
          strokeDasharray="6 9"
          strokeLinecap="round"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-60"
            dur="2s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d={trail2}
          fill="none"
          stroke={VIOLET}
          strokeOpacity=".28"
          strokeWidth="2"
          strokeDasharray="6 9"
          strokeLinecap="round"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-60"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </path>

        {/* planes */}
        <g opacity="0">
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            rotate="auto"
            path={trail1}
            calcMode="spline"
            keyPoints="0;1"
            keyTimes="0;1"
            keySplines=".35 0 .65 1"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;.08;.9;1"
            dur="9s"
            repeatCount="indefinite"
          />
          <Plane scale={1.25} />
        </g>
        <g opacity="0">
          <animateMotion
            dur="11s"
            begin="3s"
            repeatCount="indefinite"
            rotate="auto"
            path={trail2}
            calcMode="spline"
            keyPoints="0;1"
            keyTimes="0;1"
            keySplines=".35 0 .65 1"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;.08;.9;1"
            dur="11s"
            begin="3s"
            repeatCount="indefinite"
          />
          <Plane scale={0.9} />
        </g>
      </g>
    </svg>
  );
}
