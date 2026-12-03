"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";
import { services } from "@/lib/content";
import { useIsLarge } from "@/lib/hooks";
import { useLenis } from "@/components/providers/SmoothScroll";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import Link from "next/link";
import { ArrowRight, glyphs, Plus } from "@/components/ui/Icons";
import { Scene } from "@/components/three/Scene";
import { cn } from "@/lib/utils";

const ServicesOrbit = dynamic(() => import("@/components/three/ServicesOrbit").then((m) => m.ServicesOrbit), { ssr: false });

const COUNT = services.length;

/**
 * One tall story card (WAX "customer stories" style). Shows a generated photo from
 * /public/services/<id>.webp once it exists; until then a tinted placeholder. Hover
 * widens the card and swaps the photo for the details.
 */
function StoryCard({ index }: { index: number }) {
  const s = services[index];
  const Glyph = glyphs[s.id as keyof typeof glyphs];
  const [img, setImg] = useState<"loading" | "ok" | "none">("loading");

  return (
    <article className="svc-card group" style={{ ["--hue" as string]: s.hue }} data-cursor="link">
      <div className="svc-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element -- optional local asset, falls back to the placeholder */}
        <img
          src={`/services/${s.id}.webp`}
          alt=""
          className={cn("svc-card__img", img === "ok" ? "opacity-100" : "opacity-0")}
          onLoad={() => setImg("ok")}
          onError={() => setImg("none")}
        />
        {img !== "ok" && (
          <div className="svc-card__ph" aria-hidden>
            <Glyph className="size-14 opacity-80" />
            <span className="font-mono text-[10px] tracking-[0.22em] opacity-70">IMAGE {s.index}</span>
          </div>
        )}
        <div className="svc-card__shade" aria-hidden />
      </div>

      <div className="svc-card__label">
        <span className="font-mono text-[11px] tracking-[0.22em] text-white/70">{s.index}</span>
        <h3 className="mt-2 font-display text-[1.5rem] font-medium leading-[1.08] tracking-[-0.02em] text-white xl:text-[1.7rem]">{s.title}</h3>
      </div>

      <div className="svc-card__detail">
        <div className="flex items-center justify-between">
          <span className="grid size-11 place-items-center rounded-full border border-line-2 bg-white" style={{ color: `hsl(${s.hue} 70% 42%)` }}>
            <Glyph className="size-5" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] text-ink-3">
            {s.index} / {String(COUNT).padStart(2, "0")}
          </span>
        </div>
        <div>
          <h3 className="font-display text-[1.6rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink">{s.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{s.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.deliverables.map((d) => (
              <li key={d} className="rounded-full border border-line-2 bg-white/70 px-3 py-1 text-xs text-ink-2">
                {d}
              </li>
            ))}
          </ul>
          <Link
            href={`/services/${s.id}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white"
            style={{ background: `hsl(${s.hue} 70% 40%)` }}
          >
            Explore {s.short}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function DesktopStage() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();

  useGSAP(
    () => {
      const el = root.current;
      const tr = track.current;
      if (!el || !tr) return;
      // how far the row has to travel so the last card ends at the container's right edge
      const travel = () => Math.max(0, tr.scrollWidth - (tr.parentElement?.clientWidth ?? window.innerWidth));
      let last = -1;
      const tween = gsap.to(tr, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollState.services = self.progress * (COUNT - 1);
            scrollState.servicesProgress = self.progress;
            const r = Math.round(self.progress * (COUNT - 1));
            if (r !== last) {
              last = r;
              setActive(r);
            }
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: root },
  );

  const jump = useCallback(
    (i: number) => {
      const el = root.current;
      if (!el) return;
      const n = Math.max(0, Math.min(COUNT - 1, i));
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      const y = top + (span * n) / (COUNT - 1) + 2;
      if (lenis?.current) lenis.current.scrollTo(y, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else window.scrollTo({ top: y, behavior: "smooth" });
    },
    [lenis],
  );

  return (
    <section id="services" ref={root} className="scheme-plum relative" style={{ height: `${COUNT * 55}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[88px] pb-[5vh]">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,92,147,0.18),transparent_70%)] blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(245,165,36,0.14),transparent_70%)] blur-3xl" />

        <div className="container-x relative flex items-end justify-between gap-10">
          <div>
            <Reveal>
              <Eyebrow index="02">Our Services</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-md mt-5 max-w-[16ch]">
              Everything a growing brand needs, under one roof.
            </SplitHeading>
          </div>
          <div className="flex shrink-0 items-center gap-5 pb-2">
            <span className="font-mono text-xs tracking-[0.22em] text-ink-3">
              <span className="text-ink">{services[active].index}</span> / {String(COUNT).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous service" onClick={() => jump(active - 1)} disabled={active === 0} className="svc-arrow">
                <ArrowRight className="size-4 rotate-180" />
              </button>
              <button type="button" aria-label="Next service" onClick={() => jump(active + 1)} disabled={active === COUNT - 1} className="svc-arrow">
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="container-x relative mt-[clamp(1.5rem,4vh,3rem)]">
          <div ref={track} className="svc-track">
            {services.map((s, i) => (
              <StoryCard key={s.id} index={i} />
            ))}
          </div>
          <div className="mt-6 h-px w-full bg-line">
            <div className="h-px bg-pink-2 transition-[width] duration-500 ease-out-expo" style={{ width: `${((active + 1) / COUNT) * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileList() {
  const [open, setOpen] = useState<string>(services[0].id);
  return (
    <section id="services" className="relative py-20">
      <div className="container-x">
        <Reveal>
          <Eyebrow index="02">Our Services</Eyebrow>
        </Reveal>
        <SplitHeading as="h2" className="display-md mt-5">
          Everything a growing brand needs, under one roof.
        </SplitHeading>
        <div className="relative mt-8 h-[46vh] min-h-[280px]">
          <Scene className="absolute inset-0">
            <ServicesOrbit autoplay />
          </Scene>
        </div>
        <ul className="mt-6 flex flex-col border-t border-line">
          {services.map((s) => {
            const Glyph = glyphs[s.id as keyof typeof glyphs];
            const on = open === s.id;
            return (
              <li key={s.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpen(on ? "" : s.id)}
                  aria-expanded={on}
                  className="flex w-full items-center gap-4 py-4 text-left"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-pink-2">{s.index}</span>
                  <span className="font-display text-xl font-medium tracking-[-0.01em]">{s.title}</span>
                  <Plus className={cn("ml-auto size-5 shrink-0 text-ink-3 transition-transform duration-500 ease-out-expo", on && "rotate-45 text-ink")} />
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out-expo", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <div className="flex gap-4 pb-6">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-fg/10" style={{ color: `hsl(${s.hue} 82% 54%)` }}>
                        <Glyph className="size-5" />
                      </span>
                      <div>
                        <p className="text-[15px] leading-relaxed text-ink-2">{s.description}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {s.deliverables.map((d) => (
                            <li key={d} className="rounded-full border border-fg/10 px-3 py-1 text-xs text-ink-2">
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  const large = useIsLarge();
  // hydrate with the mobile layout, then swap once we know the viewport, so SSR markup is stable
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  if (ready && large) return <DesktopStage />;
  return <MobileList />;
}
