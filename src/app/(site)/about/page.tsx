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

/** pastel tints in the brand family: pink, violet, teal, amber, sky */
const TINTS = [
  { bg: "#ffe4ee", ink: "#c2185b" },
  { bg: "#ebe7ff", ink: "#5b47e0" },
  { bg: "#dcf7f1", ink: "#0f8f7c" },
  { bg: "#fff0d9", ink: "#b86e00" },
  { bg: "#e2f0ff", ink: "#1f6fd1" },
];

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-x-clip pt-28 pb-14 lg:pt-32 lg:pb-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute right-[-8%] top-[-12%] size-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.28),transparent_72%)] blur-3xl" />
          <div className="absolute bottom-[-20%] left-[-10%] size-[60vh] rounded-full bg-[radial-gradient(closest-side,rgba(110,91,255,0.22),transparent_72%)] blur-3xl" />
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
          <Reveal trigger="ready" delay={0.2} y={30} className="relative mx-auto w-full max-w-[34rem] lg:col-span-5 lg:col-start-8">
            <Photo {...images.hero} priority className="aspect-[5/4] w-full rounded-[2.25rem]" />
            <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl bg-pink px-6 py-4 text-white shadow-[0_24px_50px_-18px_rgba(232,40,98,0.7)] lg:-left-8">
              <span className="font-display text-3xl font-medium tracking-[-0.03em]">500+</span>
              <span className="text-sm leading-tight text-white/85">real estate campaigns<br />run in 2025</span>
            </div>
            <div className="absolute -top-5 right-6 rounded-2xl bg-violet px-5 py-3.5 text-white shadow-[0_24px_50px_-18px_rgba(110,91,255,0.7)]">
              <span className="font-display text-lg font-medium tracking-[-0.02em]">India · UK · South-East Asia</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* numbers */}
      <section className="py-10 lg:py-14">
        <div className="container-x">
          <Reveal cascade className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {about.stats.map((s, i) => (
              <div key={s.label} className="rounded-[1.75rem] p-7 lg:p-9" style={{ background: TINTS[i].bg }}>
                <p className="font-display text-4xl font-medium tracking-[-0.04em] lg:text-5xl" style={{ color: TINTS[i].ink }}>
                  {s.value}
                </p>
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

      {/* founder: deep navy band */}
      <section style={{ background: "#07061a" }} className="scheme-navy relative overflow-hidden rounded-[2.5rem] py-16 text-white lg:mx-6 lg:rounded-[3.5rem] lg:py-20">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 size-[38rem] rounded-full bg-[#e82862]/25 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[34rem] rounded-full bg-[#6e5bff]/25 blur-[140px]" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:max-w-none">
            <Photo {...images.founder} position="50% 20%" className="aspect-[4/5] w-full rounded-[2rem]" />
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <Eyebrow index="02">Meet the founder</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5 text-white" accent={founder.name.split(" ")[1]}>
              {founder.name}
            </SplitHeading>
            <Reveal>
              <p className="mt-2 text-white/60">{founder.role}, SquashCode</p>
            </Reveal>
            <Reveal>
              <blockquote className="mt-8 font-display text-xl leading-snug tracking-[-0.015em] text-white lg:text-2xl">
                <span className="text-gradient">&ldquo;</span>
                {founder.quote}
                <span className="text-gradient">&rdquo;</span>
              </blockquote>
            </Reveal>
            <Reveal cascade className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed text-white/75 lg:text-[16px]">
              {founder.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal cascade className="mt-9 grid gap-3 sm:grid-cols-2">
              {founder.honours.map((h) => (
                <div key={h.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <span className="font-mono text-xs text-[#ff5c93]">{h.year}</span>
                  <p className="mt-2 font-medium leading-snug text-white">{h.title}</p>
                  <p className="mt-1 text-sm text-white/55">{h.by}</p>
                </div>
              ))}
            </Reveal>
            <Reveal className="mt-9">
              <Button href={founder.linkedin} variant="white" icon="external">Connect on LinkedIn</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* method */}
      <Section>
        <SectionHead eyebrow="How we work" index="03" title={method.title} text={method.text} />
        <Reveal as="ul" cascade className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {method.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-[1.75rem] p-7" style={{ background: TINTS[i].bg }}>
              <span className="font-display text-4xl font-medium tracking-[-0.04em]" style={{ color: TINTS[i].ink }}>
                0{i + 1}
              </span>
              <h3 className="mt-8 font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] lg:text-[1.35rem]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </Reveal>
        <Reveal cascade className="mt-4 grid gap-4 sm:grid-cols-2">
          {method.outcomes.map((o, i) => (
            <div
              key={o.value}
              className="flex flex-col gap-2 rounded-[1.75rem] p-8 text-white lg:p-10"
              style={{ background: i === 0 ? "linear-gradient(120deg,#ff4d8a,#e82862)" : "linear-gradient(120deg,#8b6bff,#5b47e0)" }}
            >
              <span className="font-display text-4xl font-medium tracking-[-0.04em] lg:text-5xl">{o.value}</span>
              <span className="text-[15px] text-white/85 lg:text-[16px]">{o.label}</span>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* values */}
      <Section className="bg-bg-2 lg:mx-6 lg:rounded-[3.5rem]">
        <SectionHead eyebrow="Why SquashCode" index="04" title="Simply Because We Care." text="Four principles shape every brief we take on and every result we report." />
        <Reveal cascade className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((p, i) => (
            <div key={p.title} className="h-full rounded-[1.75rem] bg-white p-7 lg:p-8">
              <span className="grid size-12 place-items-center rounded-full font-mono text-sm font-medium text-white" style={{ background: TINTS[i].ink }}>
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] lg:text-[1.35rem]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* life at squashcode */}
      <Section>
        <SectionHead eyebrow="Life at SquashCode" index="05" title="The People Behind the Work." />
        <Reveal cascade className="mt-14 grid gap-5 md:grid-cols-3">
          {images.life.map((img, i) => (
            <figure key={img.src}>
              <Photo src={img.src} alt={img.alt} sizes="(min-width: 768px) 30vw, 100vw" position="50% 25%" className="aspect-[4/3] w-full rounded-[1.75rem]" />
              <figcaption className="mt-4 flex items-center gap-2.5 font-medium">
                <span className="size-2 rounded-full" style={{ background: TINTS[i].ink }} />
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </Section>

      <TrustedBy />

      <Section>
        <SectionHead eyebrow="Client feedback" index="06" title="What Our Clients Say." />
        <Reveal cascade className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.name} className="flex h-full flex-col justify-between rounded-[1.75rem] p-8" style={{ background: TINTS[i].bg }}>
              <div>
                <span className="font-display text-5xl leading-none" style={{ color: TINTS[i].ink }}>&ldquo;</span>
                <blockquote className="mt-2 text-[15px] leading-relaxed text-ink lg:text-[16px]">{t.quote}</blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-4">
                <Image src={t.image} alt={t.name} width={48} height={48} className="size-12 rounded-full object-cover" />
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
