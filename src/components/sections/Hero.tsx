"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";
import { hero, results, site } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { GoogleG } from "@/components/ui/GoogleG";
import { HeroArt } from "@/components/ui/HeroArt";
import { HeroMorph } from "@/components/ui/HeroMorph";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollState.hero = self.progress;
        },
      });
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(".hero-copy", {
          yPercent: -14,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      }
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="relative flex flex-col justify-center overflow-x-clip pt-24 pb-2 lg:pt-28 [@media(max-height:820px)]:lg:pt-24">
      {/* ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-12%] top-[-8%] size-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.30),transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-25%] left-[-15%] size-[65vh] rounded-full bg-[radial-gradient(closest-side,rgba(110,91,255,0.20),transparent_72%)] blur-3xl" />
      </div>

      <div className="container-x grid items-center gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-0">
        <div className="hero-copy relative z-10 lg:pr-[clamp(3rem,4vw,4.5rem)]">
          <h1 className="hero-headline">
            <span className="hero-line relative block w-fit">
              {hero.headline} <HeroMorph words={hero.morph} layerClassName="text-pink-2" />
            </span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 sm:text-[16px] lg:mt-7 lg:text-[17px] [@media(max-height:820px)]:lg:mt-5">
            {hero.text}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8 [@media(max-height:820px)]:lg:mt-6">
            <Button href={hero.primary.href} size="lg" icon="external">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="ghost" size="lg">
              {hero.secondary.label}
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2.5 lg:mt-8 [@media(max-height:820px)]:lg:mt-5">
            <a href={site.googlePartner} target="_blank" rel="noopener noreferrer" className="hero-pill group" data-cursor="link">
              <GoogleG className="size-[18px]" />
              <span className="font-medium text-ink">Google Partner</span>
              <svg viewBox="0 0 20 20" className="size-4 text-[#1a73e8]" aria-hidden>
                <path fill="currentColor" d="M10 1.5 12.2 3l2.6-.1.8 2.5 2.1 1.6-.9 2.5.9 2.5-2.1 1.6-.8 2.5-2.6-.1L10 18.5 7.8 17l-2.6.1-.8-2.5-2.1-1.6.9-2.5-.9-2.5 2.1-1.6.8-2.5 2.6.1z" />
                <path d="m6.8 10.2 2.2 2.1 4.3-4.6" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            {results.stats.slice(0, 2).map((s, i) => (
              <span key={s.label} className={i === 1 ? "hero-pill hero-pill--extra" : "hero-pill"}>
                <span className={i === 0 ? "hero-pill__dot bg-violet" : "hero-pill__dot bg-teal"} aria-hidden />
                <span>
                  <span className="font-medium text-ink">
                    {s.value}
                    {s.suffix}
                  </span>{" "}
                  {s.label.split(" ")[0].toLowerCase()}
                  <span className="max-sm:hidden"> {s.label.split(" ").slice(1).join(" ").toLowerCase()}</span>
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="hero-media relative aspect-square">
          <HeroArt className="absolute inset-0 size-full" />
        </div>
      </div>
    </section>
  );
}
