import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { about } from "@/lib/pages";
import { testimonials } from "@/lib/content";
import { Section, SectionHead } from "@/components/layout/Section";
import { Photo } from "@/components/layout/Photo";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About Us",
  description: about.text,
  alternates: { canonical: "/about" },
};

const { images, founder, method } = about;

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-x-clip pt-28 pb-14 lg:pt-32 lg:pb-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute right-[-10%] top-[-20%] size-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.12),transparent_72%)] blur-3xl" />
        </div>
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal as="div" trigger="ready" className="mb-6">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                  <li>
                    <Link href="/" className="transition-colors hover:text-ink">Home</Link>
                  </li>
                  <li aria-hidden className="text-ink-3/60">/</li>
                  <li aria-current="page" className="text-ink-2">About</li>
                </ol>
              </nav>
            </Reveal>
            <Reveal trigger="ready">
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal>
            <SplitHeading as="h1" start="ready" className="mt-5 max-w-[14ch] font-display text-[clamp(2.3rem,0.8rem+3.5vw,4rem)] font-medium leading-none tracking-[-0.035em]">
              {about.title}
            </SplitHeading>
            <Reveal trigger="ready" delay={0.3}>
              <p className="mt-6 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 sm:text-[16px] lg:text-[17px]">{about.text}</p>
            </Reveal>
            <Reveal trigger="ready" delay={0.45} className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button href="/contact" size="lg">Work with us</Button>
              <Button href="/work" size="lg" variant="ghost">See our work</Button>
            </Reveal>
          </div>
          <Reveal trigger="ready" delay={0.2} y={30} className="lg:col-span-6">
            <Photo {...images.hero} priority sizes="(min-width: 1024px) 46vw, 100vw" className="aspect-[5/4] w-full rounded-[2rem]" />
          </Reveal>
        </div>
      </section>

      {/* numbers: one ruled row */}
      <section>
        <div className="container-x">
          <Reveal as="div" className="grid grid-cols-2 gap-y-10 border-y border-line py-10 lg:grid-cols-4 lg:divide-x lg:divide-line lg:py-12">
            {about.stats.map((s) => (
              <div key={s.label} className="pr-6 lg:px-8 lg:first:pl-0">
                <p className="font-display text-4xl font-medium tracking-[-0.04em] lg:text-5xl">{s.value}</p>
                <p className="mt-3 text-[15px] text-ink-2">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* story */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Photo {...images.story} className="aspect-[4/3] w-full rounded-[2rem]" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow index="01">Our story</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5">
              Marketing and technology, in one room.
            </SplitHeading>
            <Reveal cascade className="mt-7 flex flex-col gap-5 text-[15px] leading-relaxed text-ink-2 sm:text-[16px] lg:text-[17px]">
              {about.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      {/* founder */}
      <Section className="bg-bg-2">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none">
            <Photo {...images.founder} position="50% 20%" className="aspect-[4/5] w-full rounded-[2rem] lg:sticky lg:top-28" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow index="02">Meet the founder</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5" accent={founder.name.split(" ")[1]}>
              {founder.name}
            </SplitHeading>
            <Reveal>
              <p className="mt-2 text-ink-2">{founder.role}, SquashCode</p>
            </Reveal>
            <Reveal>
              <blockquote className="mt-8 font-display text-xl leading-snug tracking-[-0.015em] lg:text-2xl">&ldquo;{founder.quote}&rdquo;</blockquote>
            </Reveal>
            <Reveal cascade className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed text-ink-2 lg:text-[16px]">
              {founder.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal as="ul" className="mt-10 border-t border-line-2">
              {founder.honours.map((h) => (
                <li key={h.title} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-line py-4">
                  <span className="pt-0.5 font-mono text-xs leading-6 text-pink-2">{h.year}</span>
                  <span>
                    <span className="block font-medium leading-snug">{h.title}</span>
                    <span className="mt-1 block text-sm text-ink-2">{h.by}</span>
                  </span>
                </li>
              ))}
            </Reveal>
            <Reveal className="mt-9">
              <Button href={founder.linkedin} variant="ghost" icon="external">Connect on LinkedIn</Button>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* method: heading stays put while the five stages scroll past */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow index="03">How we work</Eyebrow>
              </Reveal>
              <SplitHeading as="h2" className="display-lg mt-5">
                {method.title}
              </SplitHeading>
              <Reveal>
                <p className="lead mt-6 max-w-[26rem]">{method.text}</p>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-line-2">
              {method.steps.map((s, i) => (
                <li key={s.title} className="border-b border-line">
                  <Reveal className="grid grid-cols-[3.5rem_1fr] gap-x-4 py-7 lg:py-8">
                    <span className="font-mono text-sm leading-7 text-pink-2">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-[1.25rem] font-medium leading-7 tracking-[-0.02em] lg:text-[1.4rem]">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-2 lg:text-[16px]">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal cascade className="mt-12 grid gap-10 sm:grid-cols-2">
              {method.outcomes.map((o) => (
                <div key={o.value}>
                  <p className="font-display text-4xl font-medium tracking-[-0.04em] text-pink lg:text-5xl">{o.value}</p>
                  <p className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-ink-2">{o.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      {/* a look at the work: one wide photo, two below */}
      <Section className="pt-0 lg:pt-0">
        <SectionHead eyebrow="What it takes" index="04" title="From First Brief to Booking." />
        <Reveal cascade className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {images.life.map((img, i) => (
            <figure key={img.src} className={i === 0 ? "md:col-span-2" : undefined}>
              <Photo
                src={img.src}
                alt={img.alt}
                sizes={i === 0 ? "100vw" : "(min-width: 768px) 45vw, 100vw"}
                position={i === 0 ? "50% 25%" : "center"}
                className={i === 0 ? "aspect-[4/3] w-full rounded-[2rem] md:aspect-[21/10]" : "aspect-[16/10] w-full rounded-[2rem]"}
              />
              <figcaption className="mt-4 text-[15px] text-ink-2">
                <span className="font-medium text-ink">{img.caption}.</span> {img.text}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </Section>

      {/* values */}
      <Section className="bg-bg-2">
        <SectionHead eyebrow="Why SquashCode" index="05" title="Simply Because We Care." text="Four principles shape every brief we take on and every result we report." />
        <Reveal cascade className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((p) => (
            <div key={p.title} className="border-t border-ink pt-6">
              <h3 className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] lg:text-[1.35rem]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <div className="pt-14 lg:pt-20">
        <TrustedBy />
      </div>

      <Section>
        <SectionHead eyebrow="Client feedback" index="06" title="What Our Clients Say." />
        <Reveal className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-line">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between lg:px-10 lg:first:pl-0 lg:last:pr-0">
              <blockquote className="text-[16px] leading-relaxed lg:text-[17px]">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <Image src={t.image} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-ink-2">{t.role}</span>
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
