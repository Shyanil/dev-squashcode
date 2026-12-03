"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";
import { hero, results, site } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { HeroMorph } from "@/components/ui/HeroMorph";
import { Reveal } from "@/components/ui/Reveal";

/** Google "G" mark (brand colours). */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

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
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const play = () => {
        gsap.fromTo(stage.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.6, ease: "power2.out", delay: 0.1 });
        // Twain-style headline entrance: each line rises out of a blur
        const lines = root.current ? Array.from(root.current.querySelectorAll<HTMLElement>(".hero-line")) : [];
        if (!lines.length) return;
        if (reduced) gsap.set(lines, { opacity: 1 });
        else
          gsap.fromTo(
            lines,
            { opacity: 0, y: 34, filter: "blur(10px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out", stagger: 0.14, delay: 0.05, clearProps: "filter" },
          );
      };
      if (scrollState.ready) play();
      else window.addEventListener("sq:ready", play, { once: true });
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="relative flex flex-col justify-center overflow-x-clip pt-24 pb-2 lg:pt-28 [@media(max-height:820px)]:lg:pt-24">
      {/* ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-12%] top-[-8%] size-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.30),transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-25%] left-[-15%] size-[65vh] rounded-full bg-[radial-gradient(closest-side,rgba(110,91,255,0.20),transparent_72%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgb(var(--fg-rgb)/.5)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--fg-rgb)/.5)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-0">
        <div className="hero-copy relative z-10 lg:pr-[clamp(3rem,4vw,4.5rem)]">
          <Reveal trigger="ready" className="mb-5 lg:mb-7 [@media(max-height:820px)]:lg:mb-5">
            <span className="hero-badge">
              <span className="hero-badge__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden>
                  <path d="M3.5 10.5 12 4l8.5 6.5" />
                  <path d="M5.5 9v10.5h13V9" />
                  <path d="M10 19.5v-5h4v5" />
                </svg>
              </span>
              {hero.badge}
              <span className="hero-badge__sep max-sm:hidden" aria-hidden />
              <span className="text-ink-3 max-sm:hidden">Kolkata · Worldwide</span>
            </span>
          </Reveal>
          <h1 className="hero-headline">
            <span className="hero-line block whitespace-nowrap">{hero.headline[0]}</span>
            <span className="hero-line relative block w-fit whitespace-nowrap">
              {hero.headline[1]} <HeroMorph words={hero.morph} layerClassName="text-gradient" />
            </span>
          </h1>
          <Reveal trigger="ready" delay={0.5} as="p" className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 sm:text-[16px] lg:mt-7 lg:text-[17px] [@media(max-height:820px)]:lg:mt-5">
            {hero.text}
          </Reveal>
          <Reveal trigger="ready" delay={0.65} className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8 [@media(max-height:820px)]:lg:mt-6">
            <Button href={hero.primary.href} size="lg" icon="external">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="ghost" size="lg">
              {hero.secondary.label}
            </Button>
          </Reveal>
          <Reveal trigger="ready" delay={0.85} className="mt-6 flex flex-wrap items-center gap-2.5 lg:mt-8 [@media(max-height:820px)]:lg:mt-5">
            <a href={site.googlePartner} target="_blank" rel="noopener noreferrer" className="hero-pill group" data-cursor="link">
              <GoogleG className="size-[18px]" />
              <span className="font-medium text-ink">Google Partner</span>
              <svg viewBox="0 0 20 20" className="size-4 text-[#1a73e8]" aria-hidden>
                <path fill="currentColor" d="M10 1.5 12.2 3l2.6-.1.8 2.5 2.1 1.6-.9 2.5.9 2.5-2.1 1.6-.8 2.5-2.6-.1L10 18.5 7.8 17l-2.6.1-.8-2.5-2.1-1.6.9-2.5-.9-2.5 2.1-1.6.8-2.5 2.6.1z" />
                <path d="m6.8 10.2 2.2 2.1 4.3-4.6" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            {results.stats.slice(0, 2).map((s, i) => (
              <span key={s.label} className={i === 1 ? "hero-pill max-sm:hidden" : "hero-pill"}>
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
          </Reveal>
        </div>

        {/* desktop: square crop of the photo, right-aligned with the container / header button (see .hero-media).
            Phones and tablets show it below the client logos instead (HeroPhotoMobile), so the logos stay on the first screen. */}
        <div ref={stage} className="hero-media relative hidden aspect-square opacity-0 lg:block">
          <div className="absolute inset-0 overflow-hidden rounded-[1.25rem] shadow-[0_24px_70px_-26px_rgba(34,15,35,0.55)]">
            <Image
              src="/hero/real-estate-marketing.webp"
              alt="A marketing strategist reviews a property campaign as buyers arrive for a site visit"
              fill
              priority
              sizes="600px"
              className="object-cover object-[center_38%]"
            />
          </div>
        </div>
      </div>

    </section>
  );
}

/** The hero photo for phones and tablets, placed after the client-logo strip. */
export function HeroPhotoMobile() {
  return (
    <div className="container-x pb-10 lg:hidden">
      <div className="relative mx-auto aspect-[4/3] max-w-[40rem] overflow-hidden rounded-[1.25rem] shadow-[0_24px_70px_-26px_rgba(34,15,35,0.55)]">
        <Image
          src="/hero/real-estate-marketing.webp"
          alt="A marketing strategist reviews a property campaign as buyers arrive for a site visit"
          fill
          sizes="(max-width: 767px) 100vw, 40rem"
          className="object-cover object-[center_36%]"
        />
      </div>
    </div>
  );
}
