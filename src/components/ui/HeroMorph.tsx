"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";
import { cn } from "@/lib/utils";

/** seconds for one lap around the word */
const LAP = 4.6;
/** the SVG's nose points 40.5° above the +x axis (from the tail at 24,37 to the nose at 58,8) */
const NOSE = 40.5;
const MAX_PITCH = 30;

/**
 * The hero's changing word with a paper plane that keeps circling it, never vanishing:
 * it skims left to right across the front of the word (full size), swings up around its
 * end, glides back right to left behind it (small and faint, like it is far away), and
 * comes round the start again. Each time it passes in front, only one word is visible at a time.
 */
export function HeroMorph({
  words,
  layerClassName,
}: {
  words: readonly string[];
  layerClassName?: string;
}) {
  const root = useRef<HTMLSpanElement>(null);
  const filterId = `morph-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [size, setSize] = useState({ h: 0, em: 0, key: "" });

  // re-measure when the word box changes size (font load, resize)
  useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>(".morph-word");
    if (!el) return;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const em = parseFloat(getComputedStyle(el).fontSize) || 16;
        const key = `${Math.round(r.width)}x${Math.round(r.height)}@${em}`;
        setSize((s) => (s.key === key ? s : { h: r.height, em, key }));
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      const { h, em } = size;
      if (!el || !h) return;
      const layers = gsap.utils.toArray<HTMLElement>("[data-word]", el);
      const plane = el.querySelector<HTMLElement>(".hm-plane")!;
      const body = el.querySelector<HTMLElement>(".hm-plane__body")!;
      const flip = el.querySelector<HTMLElement>(".hm-plane__flip")!;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set(plane, { x: 0, y: 0, xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0, zIndex: -1 });
      gsap.set(layers, { opacity: 0 });
      gsap.set(layers[0], { opacity: 1 });
      if (reduced || layers.length < 2) return;

      const setX = gsap.quickSetter(plane, "x", "px");
      const setY = gsap.quickSetter(plane, "y", "px");
      const setSx = gsap.quickSetter(plane, "scaleX");
      const setSy = gsap.quickSetter(plane, "scaleY");
      const setO = gsap.quickSetter(plane, "opacity");
      const setRot = gsap.quickSetter(body, "rotation", "deg");
      const setFlip = gsap.quickSetter(flip, "scaleX");

      const widthOf = (layer: HTMLElement) => {
        const range = document.createRange();
        range.selectNodeContents(layer);
        return range.getBoundingClientRect().width || layer.offsetWidth;
      };

      let current = 0;
      let w = widthOf(layers[0]);
      // theta runs backwards so the front pass (sin > 0, the lower half) goes left to right
      const st = { theta: Math.PI * 0.95, fade: 0, pitch: 0, mirror: 1, front: false, running: false };

      const pos = (theta: number) => {
        const rx = w / 2 + 0.75 * em;
        return {
          x: w / 2 + rx * Math.cos(theta),
          // front pass skims the lower half of the word, back pass glides above it
          y: h * 0.4 + h * 0.42 * Math.sin(theta),
          depth: (1 + Math.sin(theta)) / 2, // 1 = closest (front), 0 = farthest (behind)
        };
      };

      let transition: gsap.core.Timeline | undefined;
      const morph = () => {
        const layer = layers[current];
        current = (current + 1) % layers.length;
        const next = layers[current];
        const width = { value: w };
        transition?.kill();
        transition = gsap.timeline()
          .set(layer, { opacity: 0 })
          .set(next, { opacity: 1 })
          .fromTo(next, { yPercent: 10 }, { yPercent: 0, duration: 0.32, ease: "power2.out" }, 0)
          .to(width, { value: widthOf(next), duration: 1.2, ease: "power2.inOut", onUpdate: () => { w = width.value; } }, 0);
      };

      const tick = (_t: number, deltaMs: number) => {
        if (!st.running) return;
        const dt = Math.min(0.05, deltaMs / 1000);
        const prevTheta = st.theta;
        st.theta -= ((Math.PI * 2) / LAP) * dt;
        st.fade = Math.min(1, st.fade + dt / 0.6);

        const p = pos(st.theta);
        const q = pos(st.theta - 0.02);
        const vx = q.x - p.x;
        const vy = q.y - p.y;

        // gentle pitch from the direction of travel; mirror the plane when it flies left
        const want = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, (Math.atan2(-vy, Math.abs(vx) + 1e-6) * 180) / Math.PI));
        st.pitch += (want - st.pitch) * (1 - Math.exp(-dt * 6));
        const facing = vx < 0 ? -1 : 1;
        st.mirror += (facing - st.mirror) * (1 - Math.exp(-dt * 5));

        const front = p.depth > 0.5;
        if (front !== st.front) {
          st.front = front;
          plane.style.zIndex = front ? "3" : "-1";
        }

        // the word changes as the plane crosses the middle of its front pass
        const s0 = Math.sin(prevTheta);
        const c0 = Math.cos(prevTheta);
        const c1 = Math.cos(st.theta);
        if (s0 > 0 && c0 <= 0.1 && c1 > 0.1) morph();

        setX(p.x);
        setY(p.y);
        const sc = 0.32 + 0.68 * p.depth;
        setSx(sc);
        setSy(sc);
        setO(st.fade * (0.5 + 0.5 * p.depth));
        setRot(NOSE - st.pitch);
        setFlip(Math.sign(st.mirror || 1) * Math.max(0.1, Math.abs(st.mirror)));
      };
      gsap.ticker.add(tick);

      // first lap once the preloader is gone and the headline has risen in
      let wait: gsap.core.Tween | null = null;
      let visible = false;
      let started = false;
      const start = () => {
        wait = gsap.delayedCall(1.2, () => {
          started = true;
          st.running = visible;
        });
      };
      if (scrollState.ready) start();
      else window.addEventListener("sq:ready", start, { once: true });

      // pause the loop while the hero is off screen
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        st.running = started && visible;
      });
      io.observe(el);

      return () => {
        window.removeEventListener("sq:ready", start);
        gsap.ticker.remove(tick);
        wait?.kill();
        transition?.kill();
        layers.forEach((layer, i) => {
          layer.style.opacity = i === 0 ? "1" : "0";
          layer.style.removeProperty("transform");
        });
        io.disconnect();
      };
    },
    { scope: root, dependencies: [size.key], revertOnUpdate: true },
  );

  return (
    <span ref={root} className="relative inline-block">
      <span className="sr-only">{words[0]}</span>
      <span className="morph-word" aria-hidden>
        {words.map((w, i) => (
          <span
            key={w}
            data-word
            className={cn("morph-word__layer", layerClassName)}
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            {w}
          </span>
        ))}
      </span>

      <span aria-hidden className="hm-plane">
        <span className="hm-plane__flip">
          <svg className="hm-plane__body" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient
                id={`${filterId}-top`}
                x1="6"
                y1="10"
                x2="58"
                y2="40"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#ff7aa6" />
                <stop offset="1" stopColor="#e82862" />
              </linearGradient>
              <linearGradient
                id={`${filterId}-under`}
                x1="20"
                y1="30"
                x2="40"
                y2="58"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#b9124f" />
                <stop offset="1" stopColor="#8b6bff" />
              </linearGradient>
            </defs>
            <path d="M58 8 6 30l18 7z" fill={`url(#${filterId}-top)`} />
            <path d="M58 8 24 37l4 19 8-12z" fill={`url(#${filterId}-under)`} />
            <path d="M58 8 36 44l14 7z" fill="#ff9dbd" />
          </svg>
        </span>
      </span>

    </span>
  );
}
