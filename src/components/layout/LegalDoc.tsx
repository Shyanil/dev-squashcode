import { legal } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { Metadata } from "next";

export const legalMetadata = (key: keyof typeof legal): Metadata => ({
  title: legal[key].title,
  description: legal[key].intro,
  alternates: { canonical: `/${key}` },
});

export function LegalDoc({ id }: { id: keyof typeof legal }) {
  const doc = legal[id];
  return (
    <>
      <PageHero eyebrow={`Last updated ${doc.updated}`} title={doc.title} text={doc.intro} crumbs={[{ label: doc.title }]} scene={{ kind: "orb", shape: "prism", hue: 250 }} compact />
      <Section className="pt-0 lg:pt-4">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink-3">
              {doc.sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#s-${i}`} className="transition-colors hover:text-ink">{s.h}</a>
                </li>
              ))}
            </ol>
          </nav>
          <Reveal className="max-w-[720px] lg:col-span-8 lg:col-start-5">
            {doc.sections.map((s, i) => (
              <section key={s.h} id={`s-${i}`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  <span className="mr-3 font-mono text-xs text-pink-2">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                {s.p.map((p) => (
                  <p key={p} className="mt-4 text-[16px] leading-relaxed text-ink-2">{p}</p>
                ))}
              </section>
            ))}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
