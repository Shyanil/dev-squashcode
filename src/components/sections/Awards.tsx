"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type Award = {
  title: string;
  by: string;
  year: string;
  /** certificate / event photo; without one the card shows a gold medal */
  image?: { src: string; w: number; h: number };
};

const AWARDS: Award[] = [
  { title: "Digital Marketing Consulting Organization of the Year", by: "HR Sampark People", year: "2022", image: { src: "/awards/hr-sampark-cert.webp", w: 695, h: 905 } },
  { title: "World Digital Marketing Excellence Award", by: "World Leader Summit · founder Sagar Mondal", year: "2020", image: { src: "/awards/wls-cert.webp", w: 514, h: 402 } },
  { title: "Digital Strategy Partner, BrandEdge", by: "PRSI Kolkata · ITC Sonar", year: "2022", image: { src: "/awards/brandedge-partner.webp", w: 900, h: 900 } },
  { title: "Mentor of Change", by: "Atal Innovation Mission, NITI Aayog · Sagar Mondal", year: "2022" },
  { title: "Kolkata Convenor", by: "International Entrepreneurs Club · Sagar Mondal", year: "" },
];

const COUNT = AWARDS.length;

/** A gold medal on a ribbon, for recognitions that have no certificate photo. */
function Medal({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 160 220" className="h-[80%] w-auto" aria-hidden>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff1c2" />
          <stop offset="0.45" stopColor="#e6b04a" />
          <stop offset="1" stopColor="#8f5d12" />
        </linearGradient>
        <linearGradient id={`${id}-r`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ff5c93" />
          <stop offset="1" stopColor="#9b1146" />
        </linearGradient>
      </defs>
      <path d="M44 0h30l14 86H62zM86 0h30l-18 86H72z" fill={`url(#${id}-r)`} />
      <circle cx="80" cy="146" r="64" fill={`url(#${id}-g)`} />
      <circle cx="80" cy="146" r="50" fill="none" stroke="#fff6d8" strokeOpacity="0.6" strokeWidth="2.5" />
      <circle cx="80" cy="146" r="56" fill="none" stroke="#7a4e0e" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2 5" />
      <path d="m80 112 10 20.4 22.5 3.3-16.3 15.9 3.8 22.4L80 163.4 60 174l3.8-22.4-16.3-15.9 22.5-3.3z" fill="#fff6d8" />
      <ellipse cx="58" cy="114" rx="20" ry="8" fill="#fff" opacity="0.35" transform="rotate(-35 58 114)" />
    </svg>
  );
}

function AwardCard({ a, i, on, onPick }: { a: Award; i: number; on: boolean; onPick: () => void }) {
  return (
    <article
      onClick={onPick}
      className={cn(
        "relative flex w-[var(--aw-w)] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border bg-[#0d0b24] transition-[height,border-color,box-shadow,opacity] duration-700 ease-out-expo",
        on
          ? "h-[29rem] border-white/20 opacity-100"
          : "h-[25rem] border-white/10 opacity-75 hover:opacity-100",
      )}
    >
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-x-7 top-8 bottom-8 grid place-items-center">
          {a.image ? (
            <Image src={a.image.src} alt={`${a.title}, ${a.by}`} fill sizes="280px" className="object-contain" />
          ) : (
            <Medal id={`aw-m${i}`} />
          )}
        </div>
      </div>
      <div className="px-5 pb-7 text-center">
        <h3 className="font-display text-[1.05rem] font-medium uppercase leading-[1.25] tracking-[0.01em] text-white">{a.title}</h3>
        <p className="mt-2 text-[12.5px] text-white/60">{a.by}</p>
        {a.year && <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-white/85">YEAR · {a.year}</p>}
      </div>
    </article>
  );
}

/**
 * Awards as a dark trophy band: centred pill + heading, the intro and arrows on the left,
 * a row of tall dark cards on the right whose front card stands taller. Turns by itself
 * every few seconds (paused on hover and off screen).
 */
export function Awards() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setIdx((n) => (n + 1) % COUNT), 4200);
    return () => window.clearTimeout(t);
  }, [idx, visible, paused]);

  const go = (n: number) => setIdx(((n % COUNT) + COUNT) % COUNT);

  return (
    <section ref={root} id="awards" style={{ background: "#07061a" }} className="scheme-navy relative overflow-hidden rounded-t-[2.5rem] pt-24 pb-14 text-white lg:rounded-t-[3.5rem] lg:pt-32 lg:pb-20">
      <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[56rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-[#6e5bff]/15 blur-[120px]" />

      <div className="container-x relative">
        <div className="text-center">
          <Reveal>
            <Eyebrow index="09">Awards</Eyebrow>
          </Reveal>
          <SplitHeading as="h2" className="display-lg mt-5 text-white" accent="Marketing Agency.">
            An Award-Winning Digital Marketing Agency.
          </SplitHeading>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:items-center">
          <Reveal className="min-w-0 lg:col-span-4">
            <p className="max-w-sm text-[15.5px] leading-relaxed text-white/80">
              Our work doesn&rsquo;t just drive results, it sets benchmarks. Backed by industry honours and the trust of leading brands, we keep pushing the boundaries of digital marketing.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button type="button" aria-label="Previous award" onClick={() => go(idx - 1)} className="grid size-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                <ArrowRight className="size-4 rotate-180" />
              </button>
              <button type="button" aria-label="Next award" onClick={() => go(idx + 1)} className="group flex h-10 items-center text-pink-2">
                <span className="h-px w-16 bg-pink-2 transition-[width] duration-500 group-hover:w-24" />
                <ArrowRight className="-ml-1.5 size-4" />
              </button>
              <span className="ml-2 font-mono text-xs tracking-[0.2em] text-white/50">
                {String(idx + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
              </span>
            </div>
          </Reveal>

          <div
            className="min-w-0 [--aw-w:16.5rem] sm:[--aw-w:17.5rem] lg:col-span-8"
            onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            <div className="-mr-[1.75rem] overflow-hidden py-6 [mask-image:linear-gradient(90deg,black_80%,transparent)] sm:-mr-16 lg:-mr-24">
              <div className="flex items-center gap-6 transition-transform duration-700 ease-out-expo" style={{ transform: `translateX(calc(${-idx} * (var(--aw-w) + 1.5rem)))` }}>
                {AWARDS.map((a, i) => (
                  <AwardCard key={a.title} a={a} i={i} on={i === idx} onPick={() => go(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
