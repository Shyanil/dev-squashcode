import type { Metadata } from "next";
import { twoTone } from "@/lib/two-tone";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, site } from "@/lib/content";
import { serviceDetails } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import { InfoCard, Section, SectionHead } from "@/components/layout/Section";
import { Faq } from "@/components/layout/Faq";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/Icons";
import { FinalCta } from "@/components/sections/FinalCta";
import type { OrbShape } from "@/components/three/PageOrb";

const SHAPES: OrbShape[] = ["orb", "knot", "rings", "capsule", "prism", "knot", "orb", "rings"];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.id === slug);
  if (!s) return {};
  return { title: s.title, description: serviceDetails[s.id].intro, alternates: { canonical: `/services/${s.id}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.id === slug);
  if (i < 0) notFound();
  const s = services[i];
  const d = serviceDetails[s.id];
  const next = services[(i + 1) % services.length];

  return (
    <>
      <PageHero
        eyebrow={`Service ${s.index}`}
        title={s.title}
        text={d.intro}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.short }]}
        scene={{ kind: "orb", shape: SHAPES[i], hue: s.hue }}
      >
        <Button href="/contact" size="lg">Start a project</Button>
        <Button href={site.calendly} size="lg" variant="ghost" icon="external">Book a free call</Button>
      </PageHero>

      <Section className="pt-4 lg:pt-8">
        <Reveal cascade className="grid divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {d.outcomes.map((o, k) => (
            <div key={o} className="p-7 lg:p-10">
              <span className="font-mono text-xs text-pink-2">0{k + 1}</span>
              <p className="mt-4 font-display text-xl font-medium leading-snug tracking-[-0.01em] lg:text-2xl">{o}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow="What's included" index="01" title="What We Do for You." text={s.description} />
        <Reveal cascade className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.includes.map((x, k) => (
            <InfoCard key={x.title} index={String(k + 1).padStart(2, "0")} title={x.title} text={x.text} />
          ))}
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="eyebrow"><span className="text-pink-2">02</span> FAQ</span>
            </Reveal>
            <Reveal>
              <h2 className="display-md mt-5">{twoTone("Questions, answered.")}</h2>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8">
            <Faq items={d.faqs} />
          </Reveal>
        </div>
      </Section>

      <Section className="py-10 lg:py-16">
        <Link href={`/services/${next.id}`} data-cursor="link" className="panel group flex items-center justify-between gap-6 p-8 transition-colors hover:border-pink/40 lg:p-14">
          <span>
            <span className="eyebrow">Next service</span>
            <span className="display-md mt-4 block transition-colors group-hover:text-pink-2">{next.title}</span>
          </span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-fg/10 transition-[background-color,color] duration-500 group-hover:bg-pink group-hover:text-white lg:size-20">
            <ArrowRight className="size-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </span>
        </Link>
      </Section>

      <FinalCta />
    </>
  );
}
