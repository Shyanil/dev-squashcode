import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { workDetails } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/Icons";
import { FinalCta } from "@/components/sections/FinalCta";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} — Case Study`, description: p.description, alternates: { canonical: `/work/${p.slug}` }, openGraph: { images: [p.image] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const d = workDetails[p.slug];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <PageHero eyebrow={p.sector} title={p.title} text={p.description} crumbs={[{ label: "Work", href: "/work" }, { label: p.title }]} compact>
        <Button href={p.href} size="lg" icon="external">Visit live site</Button>
      </PageHero>

      <Section className="pt-0 lg:pt-0">
        <Reveal y={40}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-line bg-bg-2 lg:rounded-[2.5rem]">
            <div className="absolute inset-x-0 top-0 z-10 flex h-10 items-center gap-2 border-b border-fg/[0.06] bg-bg/70 px-5 backdrop-blur-md">
              <span className="size-2.5 rounded-full bg-fg/15" />
              <span className="size-2.5 rounded-full bg-fg/15" />
              <span className="size-2.5 rounded-full bg-fg/15" />
              <span className="ml-3 font-mono text-[11px] tracking-[0.12em] text-ink-3">{p.href.replace("https://", "")}</span>
            </div>
            <Image src={p.image} alt={`${p.title} website`} fill priority sizes="(min-width: 1560px) 1440px, 100vw" className="object-cover object-top" />
          </div>
        </Reveal>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal cascade className="flex flex-col gap-8 lg:col-span-4">
            <div>
              <p className="eyebrow">Client</p>
              <p className="mt-2 text-lg">{p.client}</p>
            </div>
            <div>
              <p className="eyebrow">Service</p>
              <p className="mt-2 text-lg">{p.category}</p>
            </div>
            <div>
              <p className="eyebrow">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.stack.map((t) => (
                  <li key={t} className="rounded-full border border-fg/10 px-3 py-1 text-sm text-ink-2">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <span className="eyebrow"><span className="text-pink-2">01</span> The brief</span>
            </Reveal>
            <Reveal>
              <p className="display-md mt-5">{d.brief}</p>
            </Reveal>
            <Reveal>
              <span className="eyebrow mt-14"><span className="text-pink-2">02</span> What we delivered</span>
            </Reveal>
            <Reveal cascade as="ul" className="mt-6 grid gap-3 sm:grid-cols-2">
              {d.scope.map((x) => (
                <li key={x} className="flex items-center gap-3 rounded-2xl border border-line px-5 py-4">
                  <span className="size-1.5 rounded-full bg-pink" />
                  {x}
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="py-10 lg:py-16">
        <Link href={`/work/${next.slug}`} data-cursor="view" className="panel group relative flex items-center justify-between gap-6 overflow-hidden p-8 lg:p-14">
          <span className="relative z-10">
            <span className="eyebrow">Next project</span>
            <span className="display-md mt-4 block transition-colors group-hover:text-pink-2">{next.title}</span>
          </span>
          <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-fg/10 transition-[background-color,color] duration-500 group-hover:bg-pink group-hover:text-white lg:size-20">
            <ArrowRight className="size-6" />
          </span>
        </Link>
      </Section>

      <FinalCta />
    </>
  );
}
