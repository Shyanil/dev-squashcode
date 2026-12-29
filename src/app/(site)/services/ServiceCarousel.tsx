"use client";

import { ArrowRight } from "@/components/ui/Icons";

export function ServiceCarousel() {
  function move(direction: number) {
    const list = document.getElementById("service-list");
    if (!list || list.children.length < 2) return;
    const step = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    const end = list.scrollWidth - list.clientWidth;
    const target = list.scrollLeft + direction * step;
    const left = target < -1 ? end : target > end + 1 ? 0 : target;
    list.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div className="flex gap-2">
      {[-1, 1].map(direction => (
        <button key={direction} type="button" aria-controls="service-list"
          aria-label={direction === 1 ? "Next service" : "Previous service"}
          onClick={() => move(direction)}
          className="grid size-11 place-items-center rounded-full border border-line-2 hover:bg-ink hover:text-white">
          <ArrowRight className={direction === 1 ? "size-5" : "size-5 rotate-180"} />
        </button>
      ))}
    </div>
  );
}
