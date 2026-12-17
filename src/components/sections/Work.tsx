"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { projects, type Project } from "@/lib/content";
import { useIsDesktop } from "@/lib/hooks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { AdShowcase } from "@/components/sections/AdShowcase";

/** projects left out of the home page (still listed on /work) */
const HIDDEN_ON_HOME = new Set(["acrux-realcon"]);

export function ProjectCard({ p }: { p: Project }) {
  const card = useRef<HTMLAnchorElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();

  useGSAP(
    () => {
      const f = frame.current;
      if (!f) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(f, { clipPath: "inset(0 0 0% 0 round 1.75rem)" });
        return;
      }
      gsap.fromTo(
        f,
        { clipPath: "inset(0 0 100% 0 round 1.75rem)" },
        { clipPath: "inset(0 0 0% 0 round 1.75rem)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: f, start: "top 85%", once: true } },
      );
      gsap.fromTo(".shot", { scale: 1.18, yPercent: -4 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: card },
  );

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!desktop || !frame.current) return;
    const r = frame.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(frame.current, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 1200, duration: 0.6, ease: "power3.out" });
  };
  const onLeave = () => {
    if (!frame.current) return;
    gsap.to(frame.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "power3.out" });
  };

  return (
    <Link
      ref={card}
      href={`/work/${p.slug}`}
      data-cursor="view"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group block"
    >
      <div
        ref={frame}
        className={cn(
          "relative overflow-hidden rounded-[1.75rem] border border-line bg-bg-2 [transform-style:preserve-3d]",
          p.size === "wide" ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]",
        )}
      >
        <div className="absolute inset-x-0 top-0 z-10 flex h-9 items-center gap-2 border-b border-fg/[0.06] bg-bg/70 px-4 backdrop-blur-md">
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="ml-3 truncate font-mono text-[10px] tracking-[0.12em] text-ink-3">{p.href.replace("https://", "")}</span>
        </div>
        <Image
          src={p.image}
          alt={`${p.title} website`}
          fill
          sizes={p.size === "wide" ? "(min-width: 1024px) 1400px, 100vw" : "(min-width: 1024px) 700px, 100vw"}
          className="shot object-cover object-top will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-fg/[0.06]" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] transition-colors duration-300 group-hover:text-pink-2 lg:text-[1.65rem]">{p.title}</h3>
          <p className="mt-1.5 text-sm text-ink-3">
            {p.category} <span className="mx-2 text-ink-3/60">·</span> {p.sector}
          </p>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-2">{p.description}</p>
        </div>
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-fg/10 text-ink-2 transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:-rotate-12 group-hover:bg-pink group-hover:text-white">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}

/** Compact website card for the home page's auto-scrolling row. */
function SiteCard({ p }: { p: Project }) {
  return (
    <Link href={`/work/${p.slug}`} data-cursor="view" className="group mx-3 block w-[19rem] shrink-0 sm:w-[24rem] lg:w-[28rem]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem] border border-line bg-white shadow-[0_24px_50px_-34px_rgba(42,20,58,0.45)]">
        <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-fg/[0.06] bg-white/85 px-3.5 backdrop-blur-md">
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="size-2 rounded-full bg-fg/15" />
          <span className="ml-2 truncate font-mono text-[10px] tracking-[0.1em] text-ink-3">{p.href.replace("https://", "")}</span>
        </div>
        <Image
          src={p.image}
          alt={`${p.title} website`}
          fill
          sizes="(min-width: 1024px) 448px, 384px"
          className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div className="min-w-0">
          <h4 className="truncate font-display text-[1.2rem] font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-pink-2">{p.title}</h4>
          <p className="mt-1 truncate text-[13px] text-ink-3">{p.sector}</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-fg/10 bg-white text-ink-2 transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:-rotate-12 group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

export function Work() {
  const homeSites = projects.filter((p) => !HIDDEN_ON_HOME.has(p.slug));
  return (
    <section id="work" className="relative overflow-x-clip bg-[linear-gradient(180deg,#f8f4ee_0%,#f3eee6_100%)] py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index="03">Our work &amp; success stories</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5">
              Ideas Into Impact. Projects Into Results.
            </SplitHeading>
          </div>
          <Reveal className="lg:col-span-5">
            <p className="lead">Explore how we combine creativity, technology and data-driven strategies to build powerful digital experiences, generate meaningful engagement and deliver measurable business growth.</p>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20">
          <AdShowcase />
        </div>

        <div className="mt-20 flex flex-wrap items-start justify-between gap-6 lg:mt-28">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-2">Our website portfolio</p>
            <h3 className="mt-2 font-display text-[1.6rem] font-medium tracking-[-0.02em] text-ink lg:text-[1.9rem]">Digital Experiences, Built to Impress.</h3>
          </div>
          <p className="max-w-[30rem] text-[15px] leading-relaxed text-ink-2 lg:text-[16px]">
            Explore our collection of thoughtfully designed, high-performing websites. Each project reflects our commitment to creativity, functionality and seamless user experiences that help businesses build a strong digital presence.
          </p>
        </div>
      </div>

      {/* one auto-scrolling row of live sites (pauses on hover so a card can be clicked) */}
      <div className="marquee mt-8 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
        <div className="marquee-track items-start" style={{ animationDuration: "55s" }}>
          {[0, 1, 2].map((copy) =>
            homeSites.map((p) => (
              <div key={`${copy}-${p.slug}`} aria-hidden={copy > 0 || undefined} inert={copy > 0 || undefined}>
                <SiteCard p={p} />
              </div>
            )),
          )}
        </div>
      </div>

      <div className="container-x">
        <Reveal className="mt-10 flex justify-center lg:mt-14">
          <Button href="/work" size="lg" variant="ghost">View all projects</Button>
        </Reveal>
      </div>
    </section>
  );
}
