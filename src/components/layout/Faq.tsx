"use client";

import { useState } from "react";
import { Plus } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(on ? -1 : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-medium tracking-[-0.01em] lg:text-xl"
            >
              {f.q}
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border border-fg/10 transition-[transform,background-color,color] duration-500 ease-out-expo", on && "rotate-45 bg-pink text-white")}>
                <Plus className="size-4" />
              </span>
            </button>
            <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out-expo", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-ink-2">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
