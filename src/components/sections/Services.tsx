"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowRight, glyphs } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";

const COUNT = services.length;
/** seconds each service stays in front before the carousel turns by itself */
const DWELL = 5;
const pad = (n: number) => String(n).padStart(2, "0");
/** signed distance from the front card, wrapped so the ring has no end */
const offset = (i: number, active: number) => {
  let d = (((i - active) % COUNT) + COUNT) % COUNT;
  if (d > COUNT / 2) d -= COUNT;
  return d;
};

/**
 * Services as a centred carousel: the open service stands in the middle with its photo and
 * details, the others sit flat on both sides, a little smaller and dimmed. A soft
 * glow behind it takes the colour of the open service. It turns by itself (paused on hover
 * and off screen), and can be dragged, swiped, clicked or driven with the arrows.
 * On desktop the section stays pinned while you scroll, and scrolling turns the carousel
 * one service at a time (no autoplay there).
 */
export function Services() {
  const root = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [scrollMode, setScrollMode] = useState(false);
  const st = useRef<ScrollTrigger | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    const el = root.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  // desktop: scrolling through the (pinned) section drives the carousel
  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 64rem) and (min-height: 720px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setScrollMode(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!scrollMode || !el) return;
    const t = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) =>
        setActive(Math.min(COUNT - 1, Math.floor(self.progress * COUNT))),
    });
    st.current = t;
    ScrollTrigger.refresh();
    return () => {
      t.kill();
      st.current = null;
    };
  }, [scrollMode]);

  const go = (n: number) => {
    const t = st.current;
    if (scrollMode && t) {
      // scroll to the middle of that service's slice of the pinned range
      const i = Math.max(0, Math.min(COUNT - 1, n));
      const y = t.start + ((i + 0.5) / COUNT) * (t.end - t.start);
      if (lenis?.current) lenis.current.scrollTo(y, { duration: 0.9 });
      else window.scrollTo({ top: y, behavior: "smooth" });
      return;
    }
    setActive(((n % COUNT) + COUNT) % COUNT);
  };
  const running = visible && !paused && !reduced && !scrollMode;

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50) {
      d.moved = true;
      go(active + (dx < 0 ? 1 : -1));
    }
  };

  const s = services[active];

  return (
    <section
      id="services"
      ref={root}
      className="relative"
      style={scrollMode ? { height: `${COUNT * 50 + 100}svh` } : undefined}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          scrollMode
            ? "sticky top-0 flex h-svh flex-col pt-10 pb-6"
            : "py-24 lg:py-32",
        )}
      >
        {/* glow in the open service's colour */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[38%] left-1/2 -z-10 h-[34rem] w-[60rem] max-w-[140vw] -translate-x-1/2 rounded-full opacity-60 blur-[90px] transition-[background-color] duration-1000"
          style={{ backgroundColor: `hsl(${s.hue} 85% 82%)` }}
        />

        <div className="container-x">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <Reveal>
                <Eyebrow index="02">Our digital solutions</Eyebrow>
              </Reveal>
              <SplitHeading
                as="h2"
                className="display-md mt-5 xl:whitespace-nowrap"
              >
                Solutions That Drive Growth.
              </SplitHeading>
            </div>
            <div className="flex min-w-[min(100%,20rem)] flex-1 items-end justify-end gap-6 max-sm:flex-wrap">
              <Reveal
                as="p"
                className="lead max-w-[34rem]"
              >
                From powerful websites and strategic digital marketing to
                creative branding and intelligent automation, we deliver the
                digital solutions businesses need to build, connect and grow.
              </Reveal>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous service"
                  onClick={() => go(active - 1)}
                  className="svc-arrow"
                >
                  <ArrowRight className="size-4 rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next service"
                  onClick={() => go(active + 1)}
                  className="svc-arrow"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* the ring */}
        <div
          className={cn(
            "svc-ring relative mx-auto mt-12 h-[30rem] w-full touch-pan-y select-none sm:h-[34rem]",
            scrollMode
              ? "lg:mt-[min(4rem,5svh)] lg:h-[min(36rem,calc(100svh-19rem))]"
              : "lg:mt-16 lg:h-[36rem]",
          )}
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onPointerDown={onDown}
          onPointerUp={onUp}
          role="region"
          aria-roledescription="carousel"
          aria-label="Services"
        >
          {services.map((sv, i) => {
            const d = offset(i, active);
            const a = Math.abs(d);
            const front = d === 0;
            const Glyph = glyphs[sv.id as keyof typeof glyphs];
            return (
              <article
                key={sv.id}
                aria-hidden={!front}
                className="svc-ring__card"
                style={{
                  transform:
                    a === 0
                      ? "none"
                      : `translateX(calc(${Math.sign(d)} * (${(0.94 + (a - 1) * 0.88).toFixed(2)} * var(--w) + ${a} * var(--gap)))) scale(0.88)`,
                  zIndex: 20 - a,
                  opacity: a > 3 ? 0 : 1,
                  pointerEvents: a > 3 ? "none" : "auto",
                }}
                onClick={() => {
                  if (!front && !drag.current?.moved) go(i);
                }}
              >
                <Image
                  src={`/home-services/${sv.id}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 420px, 80vw"
                  draggable={false}
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className={cn(
                    "absolute inset-0 transition-colors duration-700",
                    front ? "bg-black/0" : "bg-[rgb(24_10_32/0.45)]",
                  )}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,6,26,0.92),rgba(18,6,26,0.35)_45%,rgba(18,6,26,0)_70%)]"
                />

                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md">
                    <Glyph className="size-[18px]" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.22em] text-white/80">
                    {sv.index} / {pad(COUNT)}
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                  <h3 className="font-display text-[1.35rem] font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-[1.5rem]">
                    {sv.short}
                  </h3>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo",
                      front
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-white/80">
                        {sv.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {sv.deliverables.slice(0, 2).map((x) => (
                          <li
                            key={x}
                            className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-md"
                          >
                            {x}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/services/${sv.id}`}
                        tabIndex={front ? 0 : -1}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-pink hover:text-white"
                      >
                        Explore {sv.short}
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* progress: one segment per service, the open one fills while it waits */}
        <div
          className={cn(
            "container-x mt-10",
            scrollMode ? "lg:mt-[min(3rem,4svh)]" : "lg:mt-12",
          )}
        >
          <div className="mx-auto flex max-w-[44rem] items-center gap-5">
            <span className="shrink-0 whitespace-nowrap font-mono text-xs tracking-[0.18em] text-ink-3">
              <span className="text-ink">{s.index}</span> / {pad(COUNT)}
            </span>
            <div
              className="flex flex-1 gap-1.5"
              role="tablist"
              aria-label="Choose a service"
            >
              {services.map((sv, i) => (
                <button
                  key={sv.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={sv.title}
                  onClick={() => go(i)}
                  className="group/seg relative h-6 flex-1 cursor-pointer"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-fg/10 transition-colors group-hover/seg:bg-fg/20">
                    {scrollMode ? (
                      <span
                        className={cn(
                          "block h-full rounded-full bg-pink-2 transition-[width] duration-500",
                          i <= active ? "w-full" : "w-0",
                        )}
                      />
                    ) : (
                      i === active && (
                        <span
                          key={active}
                          className="svc-timer block h-full rounded-full bg-pink-2"
                          style={{
                            animationDuration: `${DWELL}s`,
                            animationPlayState: running ? "running" : "paused",
                          }}
                          onAnimationEnd={() => go(active + 1)}
                        />
                      )
                    )}
                  </span>
                </button>
              ))}
            </div>
            <span className="hidden w-[15rem] shrink-0 truncate text-right text-sm font-medium text-ink sm:block">
              {s.title}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
