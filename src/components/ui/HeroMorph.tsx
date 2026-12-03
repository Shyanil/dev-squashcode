"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";
import { cn } from "@/lib/utils";

/** A waypoint of the flight, relative to the word box. `s` is depth (scale), `front` = drawn over the text. */
type Pt = { x: number; y: number; s: number; front: boolean };

/**
 * One flight around the word (Twain-style): the plane appears far away behind the
 * text, rushes toward the viewer across the word, dives past its end, hovers off to
 * the right, banks back over the top while the word melts into the next one, and
 * dives into the text until it vanishes. It never parks beside the word, so there
 * is no stop-and-take-off moment.
 */
function flightPath(w: number, h: number, em: number): Pt[] {
  return [
    { x: -0.12 * em, y: h * 0.45, s: 0.05, front: false }, // far away, behind the word
    { x: w * 0.3, y: h * 0.06, s: 1.15, front: true }, // rushes toward us over the word
    { x: w * 0.72, y: h * 0.55, s: 1.0, front: true },
    { x: w + 0.22 * em, y: h * 0.95, s: 0.62, front: true }, // dives past the end of the word
    { x: w + 0.42 * em, y: h * 0.62, s: 0.58, front: true }, // hover…
    { x: w + 0.4 * em, y: h * 0.36, s: 0.58, front: true }, // …drifting gently up
    { x: w * 0.86, y: h * 0.04, s: 1.0, front: true }, // banks back over the top
    { x: w * 0.5, y: h * 0.52, s: 0.03, front: false }, // dives into the text and is gone
  ];
}
/** seconds per segment of `flightPath` */
const LEGS = [0.9, 0.55, 0.55, 0.6, 1.15, 0.75, 0.8];
const MORPH_AT = LEGS.slice(0, 5).reduce((a, b) => a + b, 0) + 0.2;
const FLIGHT = LEGS.reduce((a, b) => a + b, 0);
const GAP = 1.9;
/** the SVG's nose points 40.5° above the +x axis (from the tail at 24,37 to the nose at 58,8) */
const NOSE = 40.5;

function catmull(a: number, b: number, c: number, d: number, t: number) {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * b +
      (-a + c) * t +
      (2 * a - 5 * b + 4 * c - d) * t2 +
      (-a + 3 * b - 3 * c + d) * t3)
  );
}

function sample(pts: Pt[], u: number) {
  const n = pts.length;
  const i = Math.min(n - 2, Math.max(0, Math.floor(u)));
  const t = Math.min(1, Math.max(0, u - i));
  const p0 = pts[Math.max(i - 1, 0)];
  const p1 = pts[i];
  const p2 = pts[i + 1];
  const p3 = pts[Math.min(i + 2, n - 1)];
  const st = t * t * (3 - 2 * t);
  return {
    x: catmull(p0.x, p1.x, p2.x, p3.x, t),
    y: catmull(p0.y, p1.y, p2.y, p3.y, t),
    s: p1.s + (p2.s - p1.s) * st,
    front: t < 0.5 ? p1.front : p2.front,
  };
}

/**
 * Monotone cubic (Fritsch–Carlson) through (xs, ys): smooth, with a continuous first
 * derivative and no overshoot. Used to turn waypoint times into a speed curve without jumps.
 */
function monotone(xs: number[], ys: number[]) {
  const n = xs.length;
  const d = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i]));
  const m = xs.map((_, i) =>
    i === 0
      ? d[0]
      : i === n - 1
        ? d[n - 2]
        : d[i - 1] * d[i] <= 0
          ? 0
          : (d[i - 1] + d[i]) / 2,
  );
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const h = a * a + b * b;
    if (h > 9) {
      const t = 3 / Math.sqrt(h);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (x: number) => {
    const i = Math.min(
      n - 2,
      Math.max(
        0,
        xs.findIndex((v, j) => j < n - 1 && x <= xs[j + 1]),
      ),
    );
    const k = i < 0 ? 0 : i;
    const hk = xs[k + 1] - xs[k];
    const t = Math.min(1, Math.max(0, (x - xs[k]) / hk));
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[k] +
      (t3 - 2 * t2 + t) * hk * m[k] +
      (-2 * t3 + 3 * t2) * ys[k + 1] +
      (t3 - t2) * hk * m[k + 1]
    );
  };
}

/**
 * Plan one flight: the path, its arc length, and a smooth time → distance curve that hits each
 * waypoint at its scheduled time. The plane is placed exactly on the path every frame (no catch-up
 * easing), so it never lags behind or rubber-bands.
 */
function planFlight(pts: Pt[]) {
  const n = pts.length;
  const STEPS = 48;
  const us: number[] = [0];
  const ls: number[] = [0];
  let prev = sample(pts, 0);
  for (let j = 1; j <= (n - 1) * STEPS; j++) {
    const u = j / STEPS;
    const p = sample(pts, u);
    us.push(u);
    ls.push(ls[ls.length - 1] + Math.hypot(p.x - prev.x, p.y - prev.y));
    prev = p;
  }
  const times = [0];
  LEGS.forEach((d) => times.push(times[times.length - 1] + d));
  const dists = pts.map((_, i) => ls[i * STEPS]);
  const distAt = monotone(times, dists);
  const scaleAt = monotone(
    times,
    pts.map((p) => p.s),
  );
  const uAt = (dist: number) => {
    let lo = 0;
    let hi = ls.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (ls[mid] < dist) lo = mid;
      else hi = mid;
    }
    const span = ls[hi] - ls[lo] || 1;
    return us[lo] + ((dist - ls[lo]) / span) * (us[hi] - us[lo]);
  };
  return { distAt, scaleAt, uAt, total: ls[ls.length - 1] };
}

/**
 * The hero's changing word with a paper plane that flies through it. The word
 * melts into the next one as the plane banks back over it: a blur cross-fade fused
 * by an SVG alpha-threshold filter (gooey), applied only mid-morph so resting text
 * stays crisp.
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

  // re-plan when the word box changes size (font load, resize)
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
      const wrap = el.querySelector<HTMLElement>(".morph-word")!;
      const plane = el.querySelector<HTMLElement>(".hm-plane")!;
      const body = el.querySelector<HTMLElement>(".hm-plane__body")!;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      gsap.set(plane, {
        x: 0,
        y: 0,
        xPercent: -50,
        yPercent: -50,
        scale: 0.05,
        opacity: 0,
        zIndex: -1,
      });
      gsap.set(layers, { opacity: 0, filter: "blur(12px)" });
      gsap.set(layers[0], { opacity: 1, filter: "blur(0px)" });
      if (reduced || layers.length < 2) return;

      const setX = gsap.quickSetter(plane, "x", "px");
      const setY = gsap.quickSetter(plane, "y", "px");
      const setSx = gsap.quickSetter(plane, "scaleX");
      const setSy = gsap.quickSetter(plane, "scaleY");
      const setO = gsap.quickSetter(plane, "opacity");
      const flip = el.querySelector<HTMLElement>(".hm-plane__flip")!;
      const setRot = gsap.quickSetter(body, "rotation", "deg");
      const setFlip = gsap.quickSetter(flip, "scaleX");

      // flight clock (seconds), advanced linearly by GSAP; everything else is derived from it
      const f = { t: 0, o: 0, active: false };
      let pts: Pt[] = [];
      let plan: ReturnType<typeof planFlight> | null = null;
      // pitch: nose angle above level in degrees; facing: +1 right, -1 left (mirror animates between)
      const r = {
        pitch: 0,
        facing: 1,
        mirror: 1,
        front: false,
        fresh: true,
        clock: 0,
      };
      const minSpeed = 0.9 * em; // px/s below which the plane counts as hovering
      const MAX_PITCH = 28; // keep the nose near level, like a glider
      const MAX_TURN = 110; // deg per second

      const pitchFrom = (vx: number, vy: number) =>
        Math.max(
          -MAX_PITCH,
          Math.min(
            MAX_PITCH,
            (Math.atan2(-vy, Math.abs(vx) + 1e-6) * 180) / Math.PI,
          ),
        );

      const tick = (_t: number, deltaMs: number) => {
        if (!f.active || !plan) return;
        const dt = Math.min(0.05, deltaMs / 1000);
        r.clock += dt;
        const t = Math.min(FLIGHT, f.t);
        const dist = plan.distAt(t);
        const u = plan.uAt(dist);
        const p = sample(pts, u);
        // direction from the path tangent, speed from the time curve: exact even at low frame rates
        const ahead = sample(pts, Math.min(u + 0.02, pts.length - 1));
        const behind = sample(pts, Math.max(u - 0.02, 0));
        const tx = ahead.x - behind.x;
        const ty = ahead.y - behind.y;
        const tl = Math.hypot(tx, ty) || 1;
        const speed =
          Math.abs(
            plan.distAt(Math.min(FLIGHT, t + 0.02)) -
              plan.distAt(Math.max(0, t - 0.02)),
          ) / 0.04;
        const vx = (tx / tl) * speed;
        const vy = (ty / tl) * speed;

        if (r.fresh) {
          r.fresh = false;
          r.facing = tx < 0 ? -1 : 1;
          r.mirror = r.facing;
          r.pitch = pitchFrom(tx, ty);
        }
        let want: number;
        if (speed > minSpeed) {
          want = pitchFrom(vx, vy);
          // turn around only when clearly flying the other way
          if (vx < -0.5 * speed) r.facing = -1;
          else if (vx > 0.5 * speed) r.facing = 1;
        } else {
          // hovering: level, with a slow gentle sway
          want = Math.sin(r.clock * 2.2) * 4;
        }
        // smooth and rate-limited, so the nose never whips around
        const step = (want - r.pitch) * (1 - Math.exp(-dt * 4));
        const cap = MAX_TURN * dt;
        r.pitch += Math.max(-cap, Math.min(cap, step));
        // turning around: one slow roll through edge-on
        r.mirror += (r.facing - r.mirror) * (1 - Math.exp(-dt * 4.5));

        if (p.front !== r.front) {
          r.front = p.front;
          plane.style.zIndex = r.front ? "3" : "-1";
        }
        const sc = Math.max(0.001, plan.scaleAt(t));
        setX(p.x);
        setY(p.y);
        setSx(sc);
        setSy(sc);
        setO(f.o);
        // the SVG nose sits NOSE° above level; rotate it to the pitch, then mirror the whole plane when facing left
        setRot(NOSE - r.pitch);
        setFlip(Math.sign(r.mirror || 1) * Math.max(0.08, Math.abs(r.mirror)));
      };
      gsap.ticker.add(tick);

      let current = 0;
      let tl: gsap.core.Timeline | null = null;
      let wait: gsap.core.Tween | null = null;
      const goo = `url(#${filterId})`;

      const fly = () => {
        const layer = layers[current];
        const nextIndex = (current + 1) % layers.length;
        const next = layers[nextIndex];
        // layers share one grid cell sized to the longest word: measure this word's own text
        const range = document.createRange();
        range.selectNodeContents(layer);
        pts = flightPath(
          range.getBoundingClientRect().width || layer.offsetWidth,
          h,
          em,
        );
        plan = planFlight(pts);
        Object.assign(f, { t: 0, o: 0, active: true });
        Object.assign(r, { fresh: true, front: false });
        plane.style.zIndex = "-1";

        tl = gsap.timeline({
          onComplete: () => {
            f.active = false;
            setO(0);
            current = nextIndex;
            wait = gsap.delayedCall(GAP, fly);
          },
        });
        tl.to(f, { t: FLIGHT, duration: FLIGHT, ease: "none" }, 0);
        tl.to(f, { o: 1, duration: 0.3, ease: "power1.out" }, 0)
          .to(f, { o: 0, duration: 0.3, ease: "power1.in" }, FLIGHT - 0.3)
          // the word melts into the next one as the plane banks back over it
          .set(wrap, { filter: goo }, MORPH_AT)
          .to(
            layer,
            {
              opacity: 0,
              filter: "blur(12px)",
              duration: 0.85,
              ease: "power2.inOut",
            },
            MORPH_AT,
          )
          .to(
            next,
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.85,
              ease: "power2.inOut",
            },
            MORPH_AT,
          )
          .set(wrap, { filter: "none" }, MORPH_AT + 0.9);
      };

      // first flight once the preloader is gone and the headline has risen in
      const start = () => {
        wait = gsap.delayedCall(1.3, fly);
      };
      if (scrollState.ready) start();
      else window.addEventListener("sq:ready", start, { once: true });

      return () => {
        window.removeEventListener("sq:ready", start);
        gsap.ticker.remove(tick);
        tl?.kill();
        wait?.kill();
      };
    },
    { scope: root, dependencies: [size.key] },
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

      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden
        focusable="false"
      >
        <defs>
          <filter id={filterId} x="-30%" y="-100%" width="160%" height="320%">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>
    </span>
  );
}
