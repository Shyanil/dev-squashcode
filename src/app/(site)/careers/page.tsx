import type { Metadata } from "next";
import { applyHref, careers } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import { InfoCard, Section, SectionHead } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: careers.text,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title={careers.title} text={careers.text} crumbs={[{ label: "Careers" }]} scene={{ kind: "orb", shape: "capsule", hue: 270 }}>
        <Button href="#roles" size="lg">See open roles</Button>
      </PageHero>

      <Section id="roles" className="pt-6 lg:pt-10">
        <SectionHead eyebrow="Open roles" index="01" title="Join the Team." text="Don't see your role? Send your portfolio anyway. Good people always find a seat here." />
        <ul className="mt-14 divide-y divide-line border-y border-line">
          {careers.roles.map((r) => (
            <Reveal as="li" key={r.slug} className="grid gap-6 py-8 lg:grid-cols-12 lg:items-center lg:py-10">
              <div className="lg:col-span-4">
                <h3 className="font-display text-3xl font-medium tracking-[-0.02em]">{r.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs text-ink-2">
                  {[r.department, r.location, r.level].map((t) => (
                    <li key={t} className="rounded-full border border-fg/10 px-3 py-1">{t}</li>
                  ))}
                </ul>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2 lg:col-span-5">{r.text}</p>
              <div className="lg:col-span-3 lg:text-right">
                <Button href={applyHref(r.title)}>Apply now</Button>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead eyebrow="Life at SquashCode" index="02" title="Why You'll Love It Here." />
        <Reveal cascade className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careers.perks.map((p, i) => (
            <InfoCard key={p.title} index={`0${i + 1}`} title={p.title} text={p.text} />
          ))}
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow="Hiring process" index="03" title="Three Simple Rounds." text={`Questions about a role? Write to ${site.email}.`} />
        <Reveal cascade className="mt-14 grid gap-5 lg:grid-cols-3">
          {careers.process.map((p, i) => (
            <InfoCard key={p.title} index={`Round 0${i + 1}`} title={p.title} text={p.text} />
          ))}
        </Reveal>
      </Section>

      <FinalCta title="Ready to Start Your Odyssey?" text="Send us your CV and portfolio and tell us what you want to build." />
    </>
  );
}
