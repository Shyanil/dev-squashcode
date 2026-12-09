"use client";

import { googleReviews } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoogleG } from "@/components/ui/GoogleG";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowUpRight } from "@/components/ui/Icons";

type Review = (typeof googleReviews.items)[number];

const AVATAR_HUES = [340, 255, 172, 28, 210, 300];

/** Five stars, filled to `value` (e.g. 4.8). */
function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={className} role="img" aria-label={`${value} out of 5 stars`}>
      <span className="relative inline-flex">
        <span className="flex gap-0.5 text-fg/15">{"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}</span>
        <span className="absolute inset-0 flex gap-0.5 overflow-hidden text-[#fbbc04]" style={{ width: `${(value / 5) * 100}%` }}>
          {"★★★★★".split("").map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </span>
      </span>
    </span>
  );
}

function ReviewCard({ r, i }: { r: Review; i: number }) {
  const hue = AVATAR_HUES[i % AVATAR_HUES.length];
  return (
    <figure className="mx-2.5 flex w-[22rem] shrink-0 flex-col rounded-[1.5rem] border border-line bg-white p-6 lg:w-[24rem]">
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full font-display text-[15px] font-medium text-white"
          style={{ background: `hsl(${hue} 62% 52%)` }}
        >
          {r.name.trim()[0].toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-medium text-ink">{r.name}</span>
          <span className="block text-xs text-ink-3">Google review · {r.year}</span>
        </span>
        <GoogleG className="size-5 shrink-0" />
      </figcaption>
      <blockquote className="mt-4 text-[14.5px] leading-relaxed text-ink-2">{r.text}</blockquote>
    </figure>
  );
}

/** One endless row (never pauses); the track holds three copies so the keyframe loops seamlessly. */
function Row({ items, offset, toRight }: { items: Review[]; offset: number; toRight?: boolean }) {
  return (
    <div className="overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
      <div className="marquee-track items-start" style={{ animationDuration: "70s", animationDirection: toRight ? "reverse" : "normal" }}>
        {[0, 1, 2].map((copy) =>
          items.map((r, i) => (
            <div key={`${copy}-${r.name}`} aria-hidden={copy > 0 || undefined}>
              <ReviewCard r={r} i={i + offset} />
            </div>
          )),
        )}
      </div>
    </div>
  );
}

export function Testimonials({ title = "Don’t Just Take Our Word for It.", index = "07" }: { title?: string; index?: string } = {}) {
  const { rating, count, url, items } = googleReviews;
  const half = Math.ceil(items.length / 2);

  return (
    <section id="testimonials" className="relative isolate overflow-hidden bg-[#faf9f7] py-24 lg:py-36">
      {/* soft mesh in Google's colours, a nod to where these reviews come from */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[10%] -top-[15%] h-[70%] w-[55%] rounded-full bg-[#dbe7fd] opacity-80 blur-[110px]" />
        <div className="absolute -right-[8%] top-[5%] h-[60%] w-[45%] rounded-full bg-[#fde2ec] opacity-80 blur-[110px]" />
        <div className="absolute bottom-[-20%] left-[20%] h-[60%] w-[45%] rounded-full bg-[#fdf0d2] opacity-80 blur-[110px]" />
        <div className="absolute -bottom-[15%] -right-[5%] h-[50%] w-[35%] rounded-full bg-[#dcf2e3] opacity-80 blur-[110px]" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgb(18_16_24/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,transparent,black_30%,black_70%,transparent)]" />
      </div>
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index={index}>Client testimonials</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5">
              {title}
            </SplitHeading>
          </div>

          {/* Google rating summary */}
          <Reveal className="lg:col-span-5 lg:flex lg:justify-end lg:pb-1">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="group inline-flex items-center gap-5 rounded-[1.5rem] border border-line bg-white px-6 py-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-2"
            >
              <GoogleG className="size-10 shrink-0" />
              <span>
                <span className="flex items-center gap-2.5">
                  <span className="font-display text-[2rem] font-medium leading-none tracking-[-0.02em] text-ink">{rating.toFixed(1)}</span>
                  <Stars value={rating} className="text-[1.15rem] leading-none" />
                </span>
                <span className="mt-1.5 block text-sm text-ink-2">
                  Based on {count} Google reviews
                </span>
              </span>
              <span className="ml-2 hidden items-center gap-1 text-sm font-medium text-ink sm:inline-flex">
                See all
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      {/* two rows: the first moves left to right, the second right to left */}
      <div className="mt-10 flex flex-col gap-1 lg:mt-16">
        <Row items={items.slice(0, half)} offset={0} toRight />
        <Row items={items.slice(half)} offset={half} />
      </div>

      <div className="container-x mt-10 flex justify-center">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="link"
          className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-fg/5"
        >
          <GoogleG className="size-4" />
          Read all {count} reviews on Google
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </section>
  );
}
