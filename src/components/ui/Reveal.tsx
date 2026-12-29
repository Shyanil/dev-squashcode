"use client";

import { useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ENTRANCE } from "@/lib/gsap";

type Props = {
  as?: "div" | "section" | "span" | "li" | "ul" | "p" | "figure" | "header";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
  blur?: boolean;
  /** animate direct children with a stagger instead of the wrapper */
  cascade?: boolean;
  stagger?: number;
  /** "scroll" (default) or "ready" (after intro) */
  trigger?: "scroll" | "ready";
};

/** Keep the original content visible until the element actually enters the viewport. */
export function Reveal({
  as = "div",
  children,
  className,
  style,
  delay = 0,
  y = 24,
  blur = true,
  cascade = false,
  stagger = ENTRANCE.stagger,
  trigger = "scroll",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const play = contextSafe(() => {
        const soften = blur && window.matchMedia("(min-width: 1024px)").matches;
        gsap.from(cascade ? Array.from(el.children) : el, {
          opacity: 0, y, ...(soften && { filter: "blur(5px)" }),
          duration: .75, ease: ENTRANCE.to.ease, delay,
          stagger: cascade ? stagger : 0,
          clearProps: soften ? "opacity,transform,filter" : "opacity,transform",
        });
      });
      if (trigger === "ready") {
        play();
        return;
      }
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Don't hide content already on screen when hydration or history restoration finishes.
        if (entry.boundingClientRect.top > window.innerHeight * .85) play();
      }, { rootMargin: "0px 0px 80px" });
      observer.observe(el);
      return () => observer.disconnect();
    },
    { scope: ref, dependencies: [cascade, delay, trigger, blur, y, stagger], revertOnUpdate: true },
  );

  const Tag = as as "div";
  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} className={className} style={style} data-reveal="">
      {children}
    </Tag>
  );
}
