import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { HeroScene, type HeroSceneProps } from "./HeroScene";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs = [],
  scene,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs?: Crumb[];
  scene?: HeroSceneProps;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`relative overflow-x-clip pt-32 lg:pt-40 ${compact ? "pb-10 lg:pb-14" : "pb-16 lg:pb-24"}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-10%] size-[62vh] rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.26),transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-12%] size-[55vh] rounded-full bg-[radial-gradient(closest-side,rgba(110,91,255,0.18),transparent_72%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgb(var(--fg-rgb)/.5)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--fg-rgb)/.5)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
        <div className={scene ? "lg:col-span-7" : "lg:col-span-10"}>
          {crumbs.length > 0 && (
            <Reveal as="div" trigger="ready" className="mb-8">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                  <li>
                    <Link href="/" className="transition-colors hover:text-ink">Home</Link>
                  </li>
                  {crumbs.map((c) => (
                    <li key={c.label} className="flex items-center gap-2">
                      <span aria-hidden className="text-ink-3/60">/</span>
                      {c.href ? (
                        <Link href={c.href} className="transition-colors hover:text-ink">{c.label}</Link>
                      ) : (
                        <span aria-current="page" className="text-ink-2">{c.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            </Reveal>
          )}
          <Reveal trigger="ready">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading as="h1" start="ready" className="display-xl mt-6 max-w-[15ch]">
            {title}
          </SplitHeading>
          {text && (
            <Reveal trigger="ready" delay={0.3}>
              <p className="lead mt-8 max-w-2xl">{text}</p>
            </Reveal>
          )}
          {children && (
            <Reveal trigger="ready" delay={0.45} className="mt-10 flex flex-wrap items-center gap-3.5">
              {children}
            </Reveal>
          )}
        </div>

        {scene && (
          <Reveal trigger="ready" delay={0.2} y={30} className="relative h-[34vh] min-h-[260px] lg:col-span-5 lg:h-[56vh] lg:max-h-[560px]">
            <div aria-hidden className="absolute left-1/2 top-1/2 size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.22),transparent)] blur-2xl" />
            <HeroScene {...scene} className="absolute inset-0 lg:-right-[14%] lg:left-[-8%]" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
