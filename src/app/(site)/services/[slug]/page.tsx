import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, site } from "@/lib/content";
import { serviceDetails } from "@/lib/pages";
import { Kicker, NextFeature, PageHero, Picture, ProjectInvite } from "@/components/layout/PageHero";
import { Faq } from "@/components/layout/Faq";
import { Button } from "@/components/ui/Button";

const supportingPhotos: Record<string, string> = {
  ppc: "analytics", web: "design", email: "desk", app: "interior",
  seo: "laptop", social: "homes", brand: "details", b2b: "plan",
};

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
        eyebrow={s.short}
        parent={{ label: "Services", href: "/services" }}
        title={s.title}
        text={d.intro}
        photo={s.id === "email" ? "/editorial/phone.webp" : `/services/${s.id}.webp`}
        compact
      >
        <Button href={`/contact?service=${s.id}`}>Start a project</Button>
        <Button href={site.calendly} variant="ghost" icon="external">Book a free call</Button>
      </PageHero>
      <section className="container-x">
        <ul className="grid gap-5 rounded-3xl bg-[#181422] p-6 text-white md:grid-cols-3 md:gap-8 lg:p-10">
          {d.outcomes.map((outcome, index) => (
            <li key={outcome} className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#ff89ad]">0{index + 1}</span>
              <span className="max-w-[21ch] font-display text-xl leading-tight lg:text-2xl">{outcome}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x editorial-space grid gap-8 lg:grid-cols-[.85fr_1fr] lg:gap-[8%]">
        <div className="self-start lg:sticky lg:top-28">
          <Kicker>What’s included</Kicker>
          <h2 className="display-lg mt-5">The work behind it.</h2>
          <div className="mt-8 grid aspect-[1.4] grid-cols-[1fr_0.65fr] gap-3">
            <Picture src={`/home-services/${s.id}.webp`} sizes="(min-width:1024px) 22vw, 53vw" />
            <Picture src={`/editorial/${supportingPhotos[s.id]}.webp`} sizes="(min-width:1024px) 15vw, 35vw" className="my-[15%]" />
          </div>
        </div>
        <ol className="border-t border-line">
          {d.includes.map((item, k) => (
            <li className="editorial-rise flex gap-5 border-b border-line py-5 lg:py-7" key={item.title}>
              <span className="mt-1 font-mono text-sm text-pink">0{k + 1}</span>
              <div>
                <h3 className="text-2xl leading-tight">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2 sm:text-base lg:text-[17px]">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="container-x grid gap-7 pb-16 lg:grid-cols-[.85fr_1fr] lg:gap-[8%] lg:pb-24">
        <h2 className="display-lg">Common questions</h2>
        <Faq items={d.faqs} />
      </section>
      <div className="container-x">
        <NextFeature label="Next service" href={`/services/${next.id}`} title={next.title} src={`/services/${next.id}.webp`} />
      </div>
      <ProjectInvite />
    </>
  );
}
