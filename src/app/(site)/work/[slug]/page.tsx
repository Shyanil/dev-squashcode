import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { workDetails } from "@/lib/pages";
import { Kicker, NextFeature, PageHero, ProjectInvite } from "@/components/layout/PageHero";
import { ProjectPreview } from "@/components/layout/ProjectPreview";
import { Button } from "@/components/ui/Button";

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
      <PageHero eyebrow={p.sector} parent={{ label: "Work", href: "/work" }} title={p.title} text={p.description}>
        <Button href={p.href} icon="external">Visit live site</Button>
      </PageHero>
      <div className="container-x">
        <a href={p.image} target="_blank" rel="noopener" className="group block cursor-zoom-in" aria-label={`Open full-size preview of ${p.title}`}>
          <ProjectPreview project={p} large eager />
        </a>
        <section className="editorial-space grid gap-9 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <dl className="grid content-start gap-6 border-t border-line pt-6">
            {[["Client", p.client], ["Service", p.category], ["Technology", d.stack.join(" · ")]].map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd className="mt-2 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-line pt-6">
            <Kicker>The brief</Kicker>
            <h2 className="mt-5 text-xl leading-snug lg:text-2xl">{d.brief}</h2>
            <div className="mt-10"><Kicker>What we delivered</Kicker></div>
            <ul className="mt-5 grid gap-x-7 sm:grid-cols-2">
              {d.scope.map(item => <li key={item} className="editorial-rise border-b border-line py-3 text-lg">{item}</li>)}
            </ul>
          </div>
        </section>
        <NextFeature href={`/work/${next.slug}`} title={next.title} label="Next project" src={next.image} />
      </div>
      <ProjectInvite />
    </>
  );
}
