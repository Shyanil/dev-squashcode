"use client";

import { useRef, type PointerEvent } from "react";
import { why } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";

/** one supporting hue per card: pink, violet, teal, amber, sky, coral */
const HUES = [340, 258, 168, 38, 212, 14];

function Motif({ kind }: { kind: string }) {
  const common = "absolute right-6 top-6 size-28 text-[var(--why-accent)] opacity-75 lg:right-8 lg:top-8 lg:size-36";
  switch (kind) {
    case "rings":
      return (
        <svg viewBox="0 0 100 100" className={common} fill="none" stroke="currentColor" aria-hidden>
          {[46, 36, 26, 16].map((r, i) => (
            <circle key={r} cx="50" cy="50" r={r} strokeWidth="1" opacity={0.25 + i * 0.2} />
          ))}
          <circle cx="50" cy="50" r="4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 100 100" className={common + " animate-spin-slow"} fill="none" stroke="currentColor" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="50" y1="8" x2="50" y2={i % 3 === 0 ? 26 : 18} strokeWidth="1.2" transform={`rotate(${i * 30} 50 50)`} opacity={0.4 + (i % 3) * 0.2} />
          ))}
          <circle cx="50" cy="50" r="6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 100 100" className={common} fill="none" stroke="currentColor" aria-hidden>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}${c}`} x={8 + c * 22} y={8 + r * 22} width="18" height="18" rx="3" strokeWidth="1" opacity={(r + c) % 2 ? 0.35 : 0.8} fill={(r + c) % 3 === 0 ? "currentColor" : "none"} fillOpacity={0.25} />
            )),
          )}
        </svg>
      );
    case "path":
      return (
        <svg viewBox="0 0 100 100" className={common} fill="none" stroke="currentColor" aria-hidden>
          <path d="M8 80 C 30 80 30 30 50 30 S 70 70 92 20" strokeWidth="1.5" />
          <path d="M8 60 C 30 60 30 15 50 15" strokeWidth="1" opacity="0.4" strokeDasharray="3 4" />
          <circle cx="92" cy="20" r="4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "waves":
      return (
        <svg viewBox="0 0 100 100" className={common} fill="none" stroke="currentColor" aria-hidden>
          {[20, 35, 50, 65, 80].map((y, i) => (
            <path key={y} d={`M5 ${y} Q 25 ${y - 10} 50 ${y} T 95 ${y}`} strokeWidth="1.2" opacity={0.3 + i * 0.15} />
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className={common} fill="currentColor" aria-hidden>
          {[30, 48, 40, 62, 74, 90].map((h, i) => (
            <rect key={i} x={8 + i * 15} y={95 - h} width="9" height={h} rx="2" opacity={0.35 + i * 0.12} />
          ))}
        </svg>
      );
  }
}

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

function ValueCard({ v, i }: { v: (typeof why.values)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const wide = i === 5;
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "why-card group noise relative h-full overflow-hidden rounded-[1.75rem] border border-fg/[0.08] p-7 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-[var(--why-accent)] lg:p-10",
        wide ? "lg:flex lg:min-h-[15rem] lg:items-end lg:justify-between lg:gap-10" : "min-h-[19rem] lg:min-h-[22rem]",
      )}
      style={{
        ["--why-accent" as string]: `hsl(${HUES[i % HUES.length]} 78% 52%)`,
        background: `linear-gradient(145deg, hsl(${HUES[i % HUES.length]} 70% var(--why-top)), hsl(${HUES[i % HUES.length]} 55% var(--why-bot)))`,
      }}
    >
      {/* pointer spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--why-accent) 18%, transparent), transparent 60%)" }}
      />
      <Motif kind={v.motif} />
      <div className={cn("relative", wide && "lg:max-w-xl")}>
        <span className="font-mono text-xs tracking-[0.2em] text-[var(--why-accent)]">{v.index}</span>
        <h3 className={cn("mt-16 max-w-[14ch] font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.025em] lg:text-[2.4rem]", wide && "lg:mt-10")}>{v.title}</h3>
      </div>
      <p className={cn("relative mt-4 max-w-md text-[15px] leading-relaxed text-ink-2 lg:text-base", wide && "lg:mb-1 lg:mr-48")}>{v.text}</p>
    </article>
  );
}

export function Why() {
  return (
    <section id="why" className="relative py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index="05">Why SquashCode</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5">
              {why.title}
            </SplitHeading>
          </div>
          <Reveal className="lg:col-span-5 lg:pb-2">
            <p className="lead max-w-md">{why.text}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12">
          {why.values.map((v, i) => (
            <Reveal as="li" key={v.index} delay={(i % 3) * 0.08} className={SPANS[i]}>
              <ValueCard v={v} i={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
