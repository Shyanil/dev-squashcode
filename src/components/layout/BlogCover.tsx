import type { ReactNode } from "react";

export type CoverKind = "email" | "social" | "landing" | "feedback" | "analytics";

/** Illustrated blog cover (vector, on-brand): one small product-UI scene per topic. */
const THEMES: Record<CoverKind, { bg: string; accent: string }> = {
  email: { bg: "linear-gradient(135deg,#eef1ff 0%,#f6efff 55%,#fff3ea 100%)", accent: "#6e5bff" },
  social: { bg: "linear-gradient(135deg,#fff0f5 0%,#fff6ec 60%,#eef6ff 100%)", accent: "#e82862" },
  landing: { bg: "linear-gradient(135deg,#e9f7f2 0%,#f1f6ff 60%,#fdf6ec 100%)", accent: "#12a37f" },
  feedback: { bg: "linear-gradient(135deg,#fff7e6 0%,#fff1f1 55%,#f3efff 100%)", accent: "#f59e0b" },
  analytics: { bg: "linear-gradient(135deg,#eaf3ff 0%,#eef0ff 55%,#f7f0ff 100%)", accent: "#2f6bff" },
};

const card = { fill: "#fff", stroke: "rgba(42,20,58,0.08)" };
const ink = "#2a143a";
const line = "rgba(42,20,58,0.12)";

function Card({ x, y, w, h, r = 14, children }: { x: number; y: number; w: number; h: number; r?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y + 8} width={w} height={h} rx={r} fill="rgba(42,20,58,0.06)" />
      <rect x={x} y={y} width={w} height={h} rx={r} {...card} />
      {children}
    </g>
  );
}

function Email({ a }: { a: string }) {
  const rows = [
    { t: "Site visit this Saturday?", s: "Your 3 BHK floor plan is ready", on: true },
    { t: "New: Tower B launch prices", s: "Early-bird offer for subscribers", on: false },
    { t: "Construction update · June", s: "See the progress in photos", on: false },
  ];
  return (
    <>
      <Card x={150} y={58} w={340} h={232}>
        <rect x={150} y={58} width={340} height={40} rx={14} fill="#faf8fd" />
        <circle cx={172} cy={78} r={5} fill={line} />
        <circle cx={188} cy={78} r={5} fill={line} />
        <circle cx={204} cy={78} r={5} fill={line} />
        <rect x={230} y={71} width={120} height={14} rx={7} fill={line} />
        {rows.map((r, i) => (
          <g key={i} transform={`translate(0 ${110 + i * 58})`}>
            <rect x={164} y={0} width={312} height={48} rx={10} fill={r.on ? `${a}12` : "#fff"} stroke={r.on ? `${a}40` : "transparent"} />
            <circle cx={186} cy={24} r={12} fill={r.on ? a : line} />
            <text x={206} y={20} fontSize={12} fontWeight={600} fill={ink}>{r.t}</text>
            <text x={206} y={36} fontSize={10.5} fill="rgba(42,20,58,0.55)">{r.s}</text>
          </g>
        ))}
      </Card>
      <Card x={420} y={30} w={128} h={62} r={16}>
        <text x={436} y={56} fontSize={10.5} fill="rgba(42,20,58,0.55)">Open rate</text>
        <text x={436} y={80} fontSize={20} fontWeight={700} fill={a}>+42%</text>
      </Card>
    </>
  );
}

function Social({ a }: { a: string }) {
  const tiles = ["#ffd6e4", "#ffe7cf", "#dfe6ff", "#e7dcff", "#ffd2d2", "#d9f3ea", "#ffe3ef", "#fff0c9", "#e2ecff"];
  return (
    <>
      <Card x={196} y={36} w={248} h={290} r={26}>
        <circle cx={226} cy={70} r={14} fill={a} />
        <rect x={248} y={62} width={90} height={9} rx={4.5} fill={ink} opacity={0.85} />
        <rect x={248} y={76} width={60} height={7} rx={3.5} fill={line} />
        {tiles.map((c, i) => (
          <rect key={i} x={212 + (i % 3) * 74} y={98 + Math.floor(i / 3) * 74} width={68} height={68} rx={8} fill={c} />
        ))}
      </Card>
      <Card x={432} y={128} w={120} h={54} r={27}>
        <path d="M458 148c-4-5-12-2-11 4 1 5 11 11 11 11s10-6 11-11c1-6-7-9-11-4z" fill={a} />
        <text x={478} y={160} fontSize={15} fontWeight={700} fill={ink}>2.4k</text>
      </Card>
      <Card x={92} y={214} w={130} h={54} r={27}>
        <circle cx={118} cy={241} r={11} fill="#ffe1ec" />
        <path d="M113 241h10m-5-5v10" stroke={a} strokeWidth={2.4} strokeLinecap="round" />
        <text x={138} y={246} fontSize={13} fontWeight={700} fill={ink}>Follow</text>
      </Card>
    </>
  );
}

function Landing({ a }: { a: string }) {
  return (
    <>
      <Card x={120} y={40} w={300} h={276}>
        <rect x={120} y={40} width={300} height={120} rx={14} fill={`${a}22`} />
        <path d="M150 140l40-42 30 28 34-40 46 54z" fill={`${a}55`} />
        <circle cx={360} cy={78} r={14} fill="#fff" opacity={0.7} />
        <rect x={144} y={178} width={190} height={14} rx={7} fill={ink} opacity={0.85} />
        <rect x={144} y={202} width={240} height={9} rx={4.5} fill={line} />
        <rect x={144} y={218} width={210} height={9} rx={4.5} fill={line} />
        <rect x={144} y={248} width={150} height={40} rx={20} fill={a} />
        <text x={169} y={273} fontSize={13} fontWeight={600} fill="#fff">Book a site visit</text>
      </Card>
      <Card x={392} y={150} w={160} h={120} r={16}>
        <text x={410} y={176} fontSize={10.5} fill="rgba(42,20,58,0.55)">Conversion rate</text>
        <text x={410} y={202} fontSize={22} fontWeight={700} fill={ink}>6.8%</text>
        <path d="M410 250l26-12 24 6 26-20 34-14" fill="none" stroke={a} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </Card>
      <path d="M300 280l14 34 6-14 14-6z" fill={ink} />
    </>
  );
}

function Feedback({ a }: { a: string }) {
  const star = (x: number, y: number, k: number) => (
    <path key={k} transform={`translate(${x} ${y}) scale(0.9)`} d="M10 1l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L10 15.4 4.4 18.3l1.1-6.2L1 7.7l6.2-.9z" fill={a} />
  );
  return (
    <>
      <Card x={110} y={60} w={290} h={110} r={18}>
        <circle cx={142} cy={96} r={16} fill="#ffe7c2" />
        <rect x={168} y={86} width={110} height={10} rx={5} fill={ink} opacity={0.85} />
        {[0, 1, 2, 3, 4].map((i) => star(168 + i * 18, 102, i))}
        <rect x={130} y={132} width={250} height={9} rx={4.5} fill={line} />
        <rect x={130} y={148} width={190} height={9} rx={4.5} fill={line} />
      </Card>
      <Card x={240} y={190} w={290} h={110} r={18}>
        <circle cx={272} cy={226} r={16} fill="#e7dcff" />
        <rect x={298} y={216} width={96} height={10} rx={5} fill={ink} opacity={0.85} />
        {[0, 1, 2, 3, 4].map((i) => star(298 + i * 18, 232, i + 10))}
        <rect x={260} y={262} width={250} height={9} rx={4.5} fill={line} />
        <rect x={260} y={278} width={160} height={9} rx={4.5} fill={line} />
      </Card>
      <Card x={430} y={56} w={112} h={92} r={18}>
        <text x={448} y={92} fontSize={28} fontWeight={700} fill={ink}>4.8</text>
        <text x={448} y={118} fontSize={10.5} fill="rgba(42,20,58,0.55)">avg. rating</text>
      </Card>
    </>
  );
}

function Analytics({ a }: { a: string }) {
  const bars = [62, 88, 74, 112, 96, 134, 150];
  return (
    <>
      <Card x={110} y={44} w={330} h={260}>
        <text x={134} y={78} fontSize={11} fill="rgba(42,20,58,0.55)">Sessions</text>
        <text x={134} y={104} fontSize={22} fontWeight={700} fill={ink}>18,420</text>
        {[0, 1, 2].map((i) => (
          <line key={i} x1={134} x2={416} y1={150 + i * 44} y2={150 + i * 44} stroke={line} strokeDasharray="3 5" />
        ))}
        {bars.map((h, i) => (
          <rect key={i} x={140 + i * 40} y={280 - h} width={24} height={h} rx={6} fill={i === bars.length - 1 ? a : `${a}33`} />
        ))}
      </Card>
      <Card x={404} y={170} w={150} h={104} r={16}>
        <text x={422} y={196} fontSize={10.5} fill="rgba(42,20,58,0.55)">Bounce rate</text>
        <text x={422} y={222} fontSize={22} fontWeight={700} fill={ink}>−31%</text>
        <path d="M422 252l22 6 22-10 22 4 26-12" fill="none" stroke="#12a37f" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </Card>
    </>
  );
}

const SCENES: Record<CoverKind, (p: { a: string }) => ReactNode> = { email: Email, social: Social, landing: Landing, feedback: Feedback, analytics: Analytics };

export function BlogCover({ kind, className }: { kind: CoverKind; className?: string }) {
  const t = THEMES[kind];
  const Scene = SCENES[kind];
  return (
    <div aria-hidden className={className} style={{ background: t.bg }}>
      <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="size-full" fontFamily="inherit">
        <circle cx={560} cy={40} r={120} fill={t.accent} opacity={0.08} />
        <circle cx={60} cy={330} r={110} fill={t.accent} opacity={0.06} />
        <Scene a={t.accent} />
      </svg>
    </div>
  );
}
