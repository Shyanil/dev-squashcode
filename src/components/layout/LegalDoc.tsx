import { legal } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import Link from "next/link";
import type { Metadata } from "next";

export const legalMetadata = (key: keyof typeof legal): Metadata => ({
  title: legal[key].title,
  description: legal[key].intro,
  alternates: { canonical: `/${key}` },
});

export function LegalDoc({ id }: { id: keyof typeof legal }) {
  const doc = legal[id];
  const covers = {
    "privacy-policy": "desk",
    "terms-and-conditions": "notes",
    "cancellation-refund-policy": "laptop",
  };
  return (
    <>
      <PageHero eyebrow={`Last updated ${doc.updated}`} title={doc.title} text={doc.intro} photo={`/editorial/${covers[id]}.webp`} compact />
      <div className="container-x pb-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <ol className="sticky top-28 flex flex-col gap-3 rounded-2xl bg-bg-2 p-6 text-sm text-ink-2">
              <li className="eyebrow">On this page</li>
              {doc.sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#s-${i}`} className="transition-colors hover:text-ink">{s.h}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-[720px] lg:col-span-8 lg:col-start-5">
            {doc.sections.map((s, i) => (
              <section key={s.h} id={`s-${i}`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="font-display text-xl lg:text-2xl font-medium tracking-[-0.02em]">
                  <span className="mr-3 font-mono text-xs text-pink-2">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                {s.p.map((p) => (
                  <p key={p} className="mt-4 text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-ink-2">{p}</p>
                ))}
              </section>
            ))}
            <nav aria-label="Other policies" className="flex flex-wrap gap-5 border-t border-line pt-6 text-sm font-medium">
              {Object.entries(legal).filter(([key]) => key !== id).map(([key, policy]) => (
                <Link key={key} href={`/${key}`} className="hover:text-pink">{policy.title} â†—</Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
