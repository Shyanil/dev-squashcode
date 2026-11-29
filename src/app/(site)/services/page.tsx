import type { Metadata } from "next";
import Link from "next/link";
import { approach, services } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { InfoCard, Section, SectionHead } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, glyphs } from "@/components/ui/Icons";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Services",
  description: "SEO, performance marketing, social media, email, websites, apps, branding and B2B lead generation from one growth team in Kolkata.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything You Need to Grow, Under One Roof."
        text="Eight disciplines, one connected team. Pick a single service or let us run the whole growth engine, from the first ad to the final line of code."
        crumbs={[{ label: "Services" }]}
        scene={{ kind: "orbit" }}
      >
        <Button href="/contact" size="lg">Get a proposal</Button>
      </PageHero>

      <Section className="pt-6 lg:pt-10">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Glyph = glyphs[s.id as keyof typeof glyphs];
            return (
              <Reveal as="li" key={s.id} delay={(i % 3) * 0.08}>
                <Link href={`/services/${s.id}`} data-cursor="link" className="glass group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] p-7 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-pink/40 lg:p-8">
                  <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-90" style={{ background: `radial-gradient(closest-side, hsl(${s.hue} 90% 60% / 0.45), transparent)` }} />
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full border border-fg/10 bg-fg/[0.04]" style={{ color: `hsl(${s.hue} 85% 60%)` }}>
                      <Glyph className="size-5" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-ink-3">{s.index}</span>
                  </div>
                  <h2 className="mt-8 font-display text-[1.6rem] font-medium leading-tight tracking-[-0.02em]">{s.title}</h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-2">{s.description}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-pink-2">
                    Explore service
                    <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section>
        <SectionHead eyebrow="How we work" index="01" title={approach.title} text={approach.text} />
        <Reveal cascade className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.stages.map((s) => (
            <InfoCard key={s.title} index={s.index} title={s.title} text={`${s.text} ${s.points.join(" · ")}.`} />
          ))}
        </Reveal>
      </Section>

      <FinalCta title="Not Sure Where to Start?" text="Book a free strategy call and we will tell you honestly which channels will move your numbers first." />
    </>
  );
}
