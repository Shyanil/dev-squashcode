"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "@/components/ui/Icons";

export type Slide = { src: string; caption: string; alt: string };

export function PhotoDeck({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const move = (step: number) => setActive(i => (i + step + slides.length) % slides.length);

  return (
    <div className="photo-deck" role="region" aria-roledescription="carousel" aria-label="Photo collection">
      <div className="relative aspect-[1.38] touch-pan-y"
        onPointerDown={event => {
          start.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={event => {
          if (start.current !== null) {
            const distance = event.clientX - start.current;
            if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
          }
          start.current = null;
        }}>
        {slides.map((slide, i) => (
          <figure key={slide.src} className="deck-print" data-position={(i - active + slides.length) % slides.length} aria-hidden={i !== active}>
            <Image src={slide.src} alt={slide.alt} fill draggable={false} loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"} sizes="(min-width:1024px) 38vw, 81vw" className="object-cover" />
          </figure>
        ))}
        <div aria-hidden className="deck-stamp">
          <Image src="/brand/mark.png" alt="" width={56} height={56} className="w-[55%] brightness-0 invert motion-safe:animate-spin-slow" />
        </div>
      </div>
      <div className="relative mt-5 flex items-center justify-between gap-2 lg:mt-7">
        <p aria-live="polite" aria-atomic="true" className="flex items-center gap-2 text-sm font-medium sm:gap-4">
          <span className="font-mono text-xs text-pink">0{active + 1}</span>
          <span aria-hidden className="h-px w-6 bg-line-2 sm:w-12" />
          {slides[active].caption}
        </p>
        <div className="flex gap-2">
          {[-1, 1].map(step => (
            <button key={step} type="button" onClick={() => move(step)} aria-label={step === 1 ? "Next photo" : "Previous photo"}
              className="grid size-11 place-items-center rounded-full border border-line-2 bg-white transition-colors hover:border-ink hover:bg-ink hover:text-white">
              <ArrowRight className={step === 1 ? "size-5" : "size-5 rotate-180"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
