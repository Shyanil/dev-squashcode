"use client";

import { useState } from "react";
import Image from "next/image";
import { brands, brandCities, type Brand } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cn } from "@/lib/utils";

const ALL = "All";

function BrandTile({ b, i }: { b: Brand; i: number }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const inner = b.logo && !logoFailed ? (
    <Image
      src={b.logo.src}
      alt={b.name}
      width={b.logo.w}
      height={b.logo.h}
      sizes="160px"
      unoptimized={b.logo.src.startsWith("https://")}
      onError={() => setLogoFailed(true)}
      className={cn(
        "h-auto max-h-14 w-auto max-w-[78%] object-contain transition-transform duration-500 ease-out-expo group-hover:scale-[1.06]",
      )}
    />
  ) : (
    // no logo file yet: a clean wordmark
    <span className="max-w-[85%] text-center font-display text-[12px] font-semibold uppercase sm:text-[15px] leading-tight tracking-[0.08em] text-ink/80 transition-transform duration-500 ease-out-expo group-hover:scale-[1.06]">
      {b.name}
    </span>
  );

  const cls = "group relative grid aspect-[3/2] place-items-center bg-white p-4 transition-colors duration-300 hover:bg-[#fbf6fd]";
  return (
    <li className="brand-tile border-r border-b border-line" style={{ animationDelay: `${Math.min(i, 24) * 25}ms` }}>
      {b.url ? (
        <a href={b.url} target="_blank" rel="noopener noreferrer" title={b.name} data-cursor="link" className={cls}>
          {inner}
        </a>
      ) : (
        <div title={b.name} className={cls}>
          {inner}
        </div>
      )}
    </li>
  );
}

export function ClientBrands() {
  const [city, setCity] = useState<string>(ALL);
  // only offer cities that have clients, in the configured order
  const cities = [ALL, ...brandCities.filter((c) => brands.some((b) => b.city === c))];
  const list = city === ALL ? brands : brands.filter((b) => b.city === city);

  return (
    <section id="clients" className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index="07">Our clients</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5">
              Who we work with
            </SplitHeading>
          </div>
          <Reveal className="lg:col-span-5 lg:pb-2">
            <p className="lead">
              {brands.length}+ real estate developers, builders and business clients across India trust us with their marketing. Filter by city to see who we work with near you.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-10 lg:mt-14">
          <div role="tablist" aria-label="Filter clients by city" className="-mx-1 flex flex-wrap gap-2">
            {cities.map((c) => {
              const on = c === city;
              const n = c === ALL ? brands.length : brands.filter((b) => b.city === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCity(c)}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300",
                    on ? "border-ink bg-ink text-white" : "border-line-2 bg-white text-ink-2 hover:border-fg/30 hover:text-ink",
                  )}
                >
                  {c}
                  <span className={cn("text-xs tabular-nums", on ? "text-white/60" : "text-ink-3")}>{n}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white">
            <ul key={city} className="-mr-px -mb-px grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {list.map((b, i) => (
                <BrandTile key={b.name} b={b} i={i} />
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
