"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsDesktop } from "@/lib/hooks";

/**
 * Pencil cursor: the tip sits exactly on the pointer and the pencil leans a little with the
 * motion (no trail). Over links it stands up and zooms slightly, a press pushes it down,
 * and over project cards it shows a "View" tag.
 */
export function Cursor() {
  const desktop = useIsDesktop();
  const pencil = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pen = pencil.current;
    const tag = label.current;
    if (!desktop || !pen || !tag) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    // the pencil's tip sits at (16.8%, 83.2%) of its box: put that point on the pointer and pivot around it
    gsap.set(pen, { opacity: 0, transformOrigin: "16.8% 83.2%", xPercent: -16.8, yPercent: -83.2 });
    gsap.set(tag, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.6 });
    const px = gsap.quickTo(pen, "x", { duration: 0.08, ease: "power3" });
    const py = gsap.quickTo(pen, "y", { duration: 0.08, ease: "power3" });
    const tilt = gsap.quickTo(pen, "rotation", { duration: 0.5, ease: "power3" });
    const lx = gsap.quickTo(tag, "x", { duration: 0.3, ease: "power3" });
    const ly = gsap.quickTo(tag, "y", { duration: 0.3, ease: "power3" });

    let shown = false;
    let mode = "default";
    let last = { x: 0, y: 0 };
    const base = () => (mode === "link" ? 10 : 0);
    const onMove = (e: PointerEvent) => {
      px(e.clientX);
      py(e.clientY);
      lx(e.clientX + 26);
      ly(e.clientY + 18);
      // lean into the movement (a little), settle back when still
      const vx = e.clientX - last.x;
      last = { x: e.clientX, y: e.clientY };
      tilt(base() + gsap.utils.clamp(-14, 14, vx * 0.9));
      if (!shown) {
        shown = true;
        gsap.set(pen, { x: e.clientX, y: e.clientY });
        gsap.to(pen, { opacity: 1, duration: 0.3 });
      }
    };
    const settle = window.setInterval(() => tilt(base()), 140);

    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button, [role=button], input, select, textarea, label");
      const tagName = el?.tagName;
      mode = el?.dataset.cursor ?? (el ? (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT" ? "text" : "link") : "default");
      if (mode === "view") {
        gsap.to(pen, { scale: 0.6, opacity: 0, duration: 0.25 });
        gsap.to(tag, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" });
      } else if (mode === "hide") {
        gsap.to(pen, { opacity: 0, duration: 0.2 });
        gsap.to(tag, { opacity: 0, scale: 0.6, duration: 0.2 });
      } else {
        gsap.to(pen, { scale: mode === "link" ? 1.25 : 1, opacity: 1, duration: 0.35, ease: "back.out(2)" });
        gsap.to(tag, { opacity: 0, scale: 0.6, duration: 0.25 });
        tilt(base());
      }
    };
    const onLeave = () => {
      shown = false;
      gsap.to([pen, tag], { opacity: 0, duration: 0.3 });
    };
    const onDown = () => {
      gsap.to(pen, { scale: 0.86, duration: 0.12, ease: "power2.out" });
    };
    const onUp = () => gsap.to(pen, { scale: mode === "link" ? 1.25 : 1, duration: 0.4, ease: "back.out(2.4)" });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    html.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      html.classList.remove("has-cursor");
      window.clearInterval(settle);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      html.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [desktop]);

  if (!desktop) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[999]">
      <div ref={pencil} className="absolute left-0 top-0 h-[34px] w-[34px] will-change-transform">
        <svg viewBox="0 0 34 34" className="size-full overflow-visible drop-shadow-[0_3px_4px_rgba(42,20,58,0.28)]">
          {/* drawn upright, then turned so the tip points down-left (tip lands at 5.7, 28.3) */}
          <g transform="rotate(45 17 17)">
            <rect x="12.5" y="-4" width="9" height="5" rx="1.6" fill="#ff8fb3" />
            <rect x="12.5" y="0.6" width="9" height="2.6" fill="#c9cbd6" />
            <rect x="12.5" y="3" width="9" height="20" fill="#e0306b" />
            <rect x="15.5" y="3" width="3" height="20" fill="#ff5c93" />
            <path d="M12.5 23h9l-4.5 10z" fill="#f3d3a6" />
            <path d="M15.6 30h2.8l-1.4 3z" fill="#2a143a" />
          </g>
        </svg>
      </div>
      <div ref={label} className="absolute left-0 top-0 rounded-full bg-pink px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white will-change-transform">
        View
      </div>
    </div>
  );
}
