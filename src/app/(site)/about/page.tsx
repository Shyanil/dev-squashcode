import type { Metadata } from "next";
import { twoTone } from "@/lib/two-tone";
import Image from "next/image";
import { about } from "@/lib/pages";
import { results, testimonials, why } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { InfoCard, Section, SectionHead } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About Us",
  description: about.text,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} text={about.text} crumbs={[{ label: "About" }]} scene={{ kind: "logo" }}>
        <Button href="/contact" size="lg">Work with us</Button>
        <Button href="/work" size="lg" variant="ghost">See our work</Button>
      </PageHero>

      <Section className="pt-8 lg:pt-12">
        <div className="panel noise grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:p-20">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Our story</span>
            </Reveal>
            <Reveal>
              <p className="display-md mt-6">One team. Three disciplines. A single goal: your growth.</p>
            </Reveal>
          </div>
          <Reveal cascade className="flex flex-col gap-6 text-[17px] leading-relaxed text-ink-2 lg:col-span-6 lg:col-start-7">
            {about.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section className="py-10 lg:py-16">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line lg:grid-cols-4">
          {results.stats.map((s) => (
            <li key={s.label} className="bg-bg p-7 lg:p-10">
              <p className="font-display text-5xl font-medium tracking-[-0.04em] lg:text-7xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-sm text-ink-2">{s.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead eyebrow="Why SquashCode" index="01" title="Simply Because We Care." text="Four principles shape every brief we take on and every result we report." />
        <Reveal cascade className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((p, i) => (
            <InfoCard key={p.title} index={`0${i + 1}`} title={p.title} text={p.text} />
          ))}
        </Reveal>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="panel relative aspect-[4/5] overflow-hidden">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,40,98,0.35),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(110,91,255,0.3),transparent_60%)]" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-[9rem] font-semibold leading-none tracking-[-0.06em] text-fg/90 lg:text-[12rem]">SM</span>
              </div>
              <div className="glass absolute inset-x-5 bottom-5 rounded-2xl p-5">
                <p className="font-display text-xl font-medium">{about.founder.name}</p>
                <p className="text-sm text-ink-2">{about.founder.role}</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <span className="eyebrow">Leadership</span>
            </Reveal>
            <Reveal>
              <h2 className="display-md mt-5">{twoTone("Led by a marketer who builds.")}</h2>
            </Reveal>
            <Reveal>
              <p className="mt-6 text-[17px] leading-relaxed text-ink-2">{about.founder.bio}</p>
            </Reveal>
            <Reveal cascade className="mt-8 flex flex-col gap-3">
              {results.awards.map((a) => (
                <div key={a.title} className="flex items-start gap-4 rounded-2xl border border-line p-5">
                  <span className="font-mono text-xs text-pink-2">{a.year}</span>
                  <div>
                    <p className="font-medium">{a.title}</p>
                    <p className="text-sm text-ink-3">{a.by}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="How we grow brands" index="02" title="Attract. Acquire. Retain." text="A growth loop that runs from first impression to repeat customer." />
        <Reveal cascade className="mt-14 grid gap-5 lg:grid-cols-3">
          {about.process.map((p, i) => (
            <InfoCard key={p.title} index={`0${i + 1}`} title={p.title} text={p.text} />
          ))}
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow="What we stand for" index="03" title={why.title} text={why.text} />
        <Reveal cascade className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.values.map((v) => (
            <InfoCard key={v.title} index={v.index} title={v.title} text={v.text} />
          ))}
        </Reveal>
      </Section>

      <TrustedBy />

      <Section>
        <Reveal cascade className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="glass flex h-full flex-col justify-between rounded-[1.6rem] p-7 lg:p-8">
              <blockquote className="text-[16px] leading-relaxed text-ink">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <Image src={t.image} alt={t.name} width={48} height={48} className="size-12 rounded-full object-cover" />
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-ink-3">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
