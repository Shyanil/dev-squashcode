import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cn } from "@/lib/utils";

/** Standard inner-page section header: eyebrow + split heading + optional lead text. */
export function SectionHead({ eyebrow, index, title, text, className }: { eyebrow: string; index?: string; title: string; text?: string; className?: string }) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        <Reveal>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading as="h2" className="display-lg mt-5">
          {title}
        </SplitHeading>
      </div>
      {text && (
        <Reveal className="lg:col-span-5 lg:pb-2">
          <p className="lead">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("relative py-20 lg:py-32", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

/** Numbered glass card used for values, perks and process steps. */
export function InfoCard({ index, title, text }: { index?: string; title: string; text: string }) {
  return (
    <div className="glass group relative h-full overflow-hidden rounded-[1.6rem] p-7 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-pink/40 lg:p-8">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.22),transparent)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
      {index && <span className="font-mono text-xs tracking-[0.2em] text-pink-2">{index}</span>}
      <h3 className="mt-4 font-display text-[1.45rem] font-medium leading-tight tracking-[-0.02em]">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{text}</p>
    </div>
  );
}
