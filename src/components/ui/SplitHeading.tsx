"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import { twoTone, type Accent } from "@/lib/two-tone";

type Props = {
  as?: "h1" | "h2" | "h3" | "p" | "div";
  children: ReactNode;
  className?: string;
  /** "scroll" = play when scrolled into view, "ready" = play once the intro is done */
  start?: "scroll" | "ready";
  delay?: number;
  stagger?: number;
  id?: string;
  /** The closing phrase drawn in the brand gradient. Default "auto" picks it from the text; false = all one colour. */
  accent?: Accent;
};

/**
 * Line-masked split reveal (SplitText 3.13+ autoSplit handles font loading & resize).
 */
export function SplitHeading({ as = "h2", children, className, start = "scroll", delay = 0, stagger = 0.09, id, accent = "auto" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let split: SplitText | undefined;
      const play = contextSafe(() => {
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: self => gsap.from(self.lines, {
            yPercent: 110, rotate: 1.5, transformOrigin: "0% 100%",
            duration: 1, ease: "expo.out", stagger, delay,
          }),
        });
      });
      if (start === "ready") {
        play();
        return () => split?.revert();
      }
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (entry.boundingClientRect.top > window.innerHeight * .85) play();
      }, { rootMargin: "0px 0px 80px" });
      observer.observe(el);
      return () => {
        observer.disconnect();
        split?.revert();
      };
    },
    { scope: ref, dependencies: [start, delay, stagger], revertOnUpdate: true },
  );

  const Tag = as as "div";
  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} id={id} className={className}>
      {twoTone(children, accent)}
    </Tag>
  );
}
