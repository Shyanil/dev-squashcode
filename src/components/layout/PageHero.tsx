import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { twoTone } from "@/lib/two-tone";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { site } from "@/lib/content";
import { PhotoDeck, type Slide } from "./PhotoDeck";
import "./editorial.css";

export function Picture({ src, alt = "", className = "", sizes = "(min-width: 900px) 43vw, 92vw", eager = false }: {
  src: string; alt?: string; className?: string; sizes?: string; eager?: boolean;
}) {
  return (
    <div className={`editorial-photo relative overflow-hidden rounded-[1.4rem] bg-bg-2 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className="object-cover" />
    </div>
  );
}

export function Kicker({ children, parent }: { children: ReactNode; parent?: { label: string; href: string } }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[.16em]">
      <span className="size-2 rounded-full bg-pink" />
      {parent && <><Link href={parent.href} className="hover:text-pink">{parent.label}</Link><span aria-hidden>/</span></>}
      {children}
    </div>
  );
}

export function RoundArrow() {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-2 transition-colors group-hover:border-pink group-hover:bg-pink group-hover:text-white sm:size-13">
      <ArrowUpRight className="size-6 motion-safe:transition-transform motion-safe:group-hover:rotate-45" />
    </span>
  );
}

export function PageHero({ eyebrow, title, text, parent, photo, slides, children, compact = false }: {
  eyebrow: string; title: string; text?: string; parent?: { label: string; href: string };
  photo?: string; slides?: Slide[]; children?: ReactNode; compact?: boolean;
}) {
  return (
    <section className={`container-x editorial-top editorial-in ${slides ? "editorial-deck" : ""} ${photo || slides ? "grid items-center gap-8 lg:grid-cols-2 lg:gap-[5%]" : ""}`}>
      <div className={!photo && !slides ? "grid items-end gap-5 lg:grid-cols-[1.45fr_1fr] lg:gap-12" : ""}>
        <div>
          <Kicker parent={parent}>{eyebrow}</Kicker>
          <h1 className={`editorial-heading mt-5 ${compact ? "editorial-heading-small" : ""}`}>{twoTone(title)}</h1>
        </div>
        {(text || children) && (
          <div className={photo || slides ? "mt-6" : "lg:pb-1"}>
            {text && <p className="max-w-[34rem] text-[15px] leading-relaxed text-ink-2 sm:text-[16px] lg:text-[17px]">{text}</p>}
            {children && <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">{children}</div>}
          </div>
        )}
      </div>
      {photo && <Picture src={photo} eager className="editorial-zoom aspect-[16/10] lg:aspect-[5/4]" />}
      {slides && <PhotoDeck slides={slides} />}
    </section>
  );
}

export function NextFeature({ label, title, href, src }: { label: string; title: string; href: string; src: string }) {
  return (
    <Link href={href} className="group flex items-center gap-4 border-y border-line py-6 lg:gap-9">
      <Picture src={src} sizes="(min-width:768px) 180px, 22vw" className="aspect-square w-[21%] max-w-52 shrink-0 sm:aspect-[1.6]" />
      <div className="min-w-0 flex-1">
        <span className="eyebrow">{label}</span>
        <h2 className="mt-2 text-xl leading-tight tracking-tight [overflow-wrap:anywhere] group-hover:text-pink-2 sm:text-2xl lg:text-[1.65rem]">{title}</h2>
      </div>
      <RoundArrow />
    </Link>
  );
}

export function ProjectInvite({ title = "Planning a launch?", hiring = false }: { title?: string; hiring?: boolean }) {
  return (
    <section className="container-x editorial-space">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-[#17131f] text-white md:grid-cols-[1.2fr_1fr]">
        <div className="self-center p-7 sm:p-10 lg:p-16">
          <Kicker>{hiring ? "Open applications" : "Work with SquashCode"}</Kicker>
          <h2 className="mt-6 max-w-[16ch] display-lg">{title}</h2>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            {hiring ? <Button href={`mailto:${site.email}?subject=Portfolio`}>Send your portfolio</Button> : <>
              <Button href="/contact">Start a project</Button>
              <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-medium hover:underline">Book a call <ArrowUpRight className="size-5" /></a>
            </>}
          </div>
        </div>
        <Picture src={hiring ? "/about/stock-team-laptops.webp" : "/about/stock-client-conversation.webp"} className="min-h-52 rounded-none! max-md:aspect-[2]" />
      </div>
    </section>
  );
}
