"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { intro, proof, testimonials } from "@/lib/content";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IntroArt } from "@/components/ui/IntroArt";

/** Wrap the highlighted phrases of a quote in <mark>. */
function Highlighted({ text, phrases }: { text: string; phrases: readonly string[] }) {
  const parts = useMemo(() => {
    const re = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
    return text.split(re);
  }, [text, phrases]);
  return (
    <>
      {parts.map((p, i) =>
        phrases.some((h) => h.toLowerCase() === p.toLowerCase()) ? (
          <mark key={i} className="proof-card__hl">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function ProofCard({ card }: { card: (typeof proof)[number] }) {
  const t = testimonials[card.testimonial];
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((value) => !value);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <article
      className="proof-card"
      style={{ ["--h" as string]: card.hue }}
      data-flipped={flipped ? "1" : "0"}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${card.metric}. ${card.caption}. Review by ${t.name}: ${t.quote}`}
      onClick={toggle}
      onKeyDown={onKey}
      data-cursor="link"
    >
      <div className="proof-card__in">
        <div className="proof-card__flip">
          <div className="proof-card__face proof-card__front">
            <span className="proof-card__chip proof-bit">{card.chip}</span>
            <div>
              <p className="proof-card__metric proof-bit">{card.metric}</p>
              <p className="proof-card__caption proof-bit">{card.caption}</p>
            </div>
            <div className="proof-card__foot proof-bit">
              <Image src={t.image} alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
              <span className="truncate">{t.name}</span>
              <span className="proof-card__turn" aria-hidden>
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                  <path d="M15.5 8A6 6 0 0 0 4.4 6.5M4.5 12a6 6 0 0 0 11.1 1.5" />
                  <path d="M4 3.5v3.2h3.2M16 16.5v-3.2h-3.2" />
                </svg>
              </span>
            </div>
          </div>

          <div className="proof-card__face proof-card__back">
            <div>
              <svg viewBox="0 0 32 24" className="proof-card__qmark" aria-hidden>
                <path
                  fill="currentColor"
                  d="M0 24V14C0 6.6 3.7 1.9 11 0l1.6 3.4C8.4 5 6.6 7.6 6.4 11.2H12V24H0Zm19 0V14c0-7.4 3.7-12.1 11-14l1.6 3.4c-4.2 1.6-6 4.2-6.2 7.8H31V24H19Z"
                />
              </svg>
              <p className="proof-card__quote">
                <Highlighted text={t.quote} phrases={card.highlight} />
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Image src={t.image} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium">{t.name}</p>
                <p className="proof-card__caption truncate">{t.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Twain-style two-part intro story:
 * 1. Three metric/proof cards sit centered in the viewport while the rounded intro panel peeks below.
 * 2. Scrolling lifts the panel over the cards while they tuck behind it, unfolds the heading,
 *    flies a paper plane across the letters, reveals the skyline visual, and reads the copy word by word.
 * 3. Continuing to scroll lifts the panel off the top; the three cards emerge from underneath as a
 *    centered 3D-tilted stack, straighten, fan out into a row, and flip in 3D to reveal client reviews.
 */
export function Intro() {
  const root = useRef<HTMLElement>(null);
  const pinned = useMediaQuery("(min-width: 64rem) and (min-height: 38rem) and (prefers-reduced-motion: no-preference)");
  const reduced = useReducedMotion();
  const paragraphs = useMemo(() => intro.paragraphs.map((p) => p.split(" ")), []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reduced) return;

      const cards = gsap.utils.toArray<HTMLElement>(".proof-card", el);
      const ins = cards.map((c) => c.querySelector<HTMLElement>(".proof-card__in")!);
      const words = gsap.utils.toArray<HTMLElement>(".read-word", el);

      // 1. Card entrance (no filter on .proof-card__in so CSS preserve-3d is never flattened)
      const row = el.querySelector<HTMLElement>(".proof-row")!;
      gsap.set(ins, { opacity: 0, y: 36, scaleX: 0.985, scaleY: 1.02, transformOrigin: "50% 100%" });
      gsap.set(el.querySelectorAll(".proof-bit"), { opacity: 0, y: 12 });
      const enter = gsap.timeline({ paused: true });
      enter.to(ins, { opacity: 1, y: 0, scaleX: 1, scaleY: 1, duration: 0.95, ease: "power2.out", stagger: 0.1 });
      cards.forEach((c, i) =>
        enter.to(c.querySelectorAll(".proof-bit"), { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.06 }, 0.2 + i * 0.1),
      );
      if (row.getBoundingClientRect().top < window.innerHeight * 0.92) {
        enter.play();
      } else {
        ScrollTrigger.create({ trigger: row, start: "top 92%", once: true, onEnter: () => enter.play() });
      }

      // Word-by-word reading, driven by 0..1 progress
      let lastOn = -1;
      const read = (p: number) => {
        const n = words.length;
        const on = Math.min(n, Math.floor(p * (n + 4)));
        if (on === lastOn) return;
        for (let i = 0; i < n; i++) words[i].dataset.on = i < on ? "1" : "0";
        lastOn = on;
      };

      if (!pinned) {
        const st = ScrollTrigger.create({
          trigger: el.querySelector(".intro-read"),
          start: "top 78%",
          end: "bottom 55%",
          scrub: true,
          onUpdate: (s) => read(s.progress),
        });
        return () => st.kill();
      }

      // ---------- desktop: pinned, scrubbed sequence ----------
      const stage = el.querySelector<HTMLElement>(".intro-stage")!;
      const panel = el.querySelector<HTMLElement>(".intro-panel")!;
      const title = el.querySelector<HTMLElement>(".intro-title")!;
      const lines = gsap.utils.toArray<HTMLElement>(".intro-line", title);
      const side = el.querySelectorAll<HTMLElement>(".intro-fade");
      const trio = el.querySelector<HTMLElement>(".intro-trio");
      const plane = el.querySelector<HTMLElement>(".intro-plane")!;

      const midY = () => Math.max(92, (stage.clientHeight + 76 - cards[0].offsetHeight) / 2);
      const panelStartY = () => Math.max(240, stage.clientHeight - panel.parentElement!.offsetTop - 72);
      const step = () => Math.min(64, Math.max(20, (panel.clientWidth * 0.38 - title.offsetWidth) * 0.35));

      gsap.set(cards, { y: midY });
      if (trio) gsap.set(trio, { opacity: 0, y: 18, scale: 0.94 });
      gsap.set(side, { opacity: 0, y: 18 });
      gsap.set(plane, { opacity: 0 });
      read(0);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.45, invalidateOnRefresh: true },
      });

      // 2. Panel rises from below while initial cards gently fan and tuck behind it
      const fan = [
        { x: 42, y: 105, rotation: -7 },
        { x: 0, y: 55, rotation: -1.5 },
        { x: -42, y: 15, rotation: 6 },
      ];
      tl.fromTo(panel, { y: panelStartY }, { y: 0, duration: 2.2, ease: "power1.inOut" }, 0);
      cards.forEach((card, i) => {
        tl.to(card, { x: fan[i].x, y: () => midY() + fan[i].y, rotation: fan[i].rotation, scale: 0.93, duration: 2.0, ease: "power1.inOut" }, 0);
      });
      tl.to(cards, { autoAlpha: 0, duration: 0.25 }, 1.95);

      // 3. Stacked title folds into alignment; IntroArt and copy reveal
      tl.fromTo(lines[0], { x: () => step() * 0.45, y: 10 }, { x: 0, y: 0, duration: 1.45, ease: "power2.inOut" }, 0.75);
      tl.fromTo(lines[1], { x: step, y: 18 }, { x: 0, y: 0, duration: 1.6, ease: "power2.inOut" }, 0.85);
      tl.to(side, { opacity: 1, y: 0, duration: 1.0, stagger: 0.14, ease: "power2.out" }, 1.55);
      if (trio) tl.to(trio, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power2.out" }, 1.65);

      // 4. Paper plane cuts diagonally across the two title lines, knocking letters
      const split = new SplitText(lines, { type: "chars", charsClass: "intro-char" });
      const lh = lines[0].offsetHeight || 44;
      const tw = Math.max(lines[0].scrollWidth, lines[1]?.scrollWidth ?? 0, title.offsetWidth);
      const em = parseFloat(getComputedStyle(title).fontSize) || 40;
      const path = [
        { x: -1.2 * em, y: lh * 1.85 },
        { x: tw * 0.35, y: lh * 1.15 },
        { x: tw * 0.72, y: lh * 0.48 },
        { x: tw + 2.2 * em, y: -0.38 * lh },
      ];
      const T0 = 2.75;
      const FL = 1.55;
      tl.set(plane, { opacity: 1, x: path[0].x, y: path[0].y }, T0);
      tl.to(plane, { motionPath: { path, curviness: 1.1, autoRotate: 43 }, duration: FL, ease: "power1.inOut" }, T0);
      tl.to(plane, { opacity: 0, duration: 0.2 }, T0 + FL - 0.2);

      const pathY = (x: number) => {
        for (let k = 0; k < path.length - 1; k++) {
          const a = path[k], b = path[k + 1];
          if (x >= a.x && x <= b.x) return a.y + ((x - a.x) / (b.x - a.x)) * (b.y - a.y);
        }
        return path[path.length - 1].y;
      };
      split.chars.forEach((ch, idx) => {
        const c = ch as HTMLElement;
        const lineIdx = lines[0].contains(c) ? 0 : 1;
        const cx = c.offsetLeft + c.offsetWidth / 2;
        const cy = lineIdx * lh + lh / 2;
        const d = Math.abs(pathY(cx) - cy) / lh;
        if (d > 0.78) return;
        const power = 1 - d / 0.78;
        const at = T0 + Math.min(1, Math.max(0, (cx + 1.2 * em) / (tw + 3.4 * em))) * FL;
        const dir = idx % 2 ? 1 : -1;
        tl.to(c, { y: -0.32 * em * power, x: 0.08 * em * power * dir, rotation: 28 * power * dir, duration: 0.18, ease: "power2.out" }, at - 0.05)
          .to(c, { y: 0, x: 0, rotation: 0, duration: 0.55, ease: "back.out(2.2)" }, at + 0.13);
      });

      // 5. Word-by-word reading
      const proxy = { p: 0 };
      tl.to(proxy, { p: 1, duration: 3.3, onUpdate: () => read(proxy.p) }, 2.9);

      // 6. Twain-style reprise: panel slides up off-screen, cards emerge from under its bottom
      //    edge as a centered 3D stack, straighten, fan out into a row, and flip to show reviews.
      const toCentre = (card: HTMLElement) => row.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2;
      const stackTilt = [
        { rotation: -9, rotationX: 32, rotationY: -22, x: -24, y: 26 },
        { rotation: 5, rotationX: 32, rotationY: -16, x: 14, y: 12 },
        { rotation: -2, rotationX: 32, rotationY: -10, x: 0, y: 0 },
      ];
      const R = 6.55;
      const EXIT = 2.2;
      tl.to(panel, { y: () => -stage.clientHeight - 48, duration: EXIT, ease: "power1.inOut" }, R);

      cards.forEach((c, i) => {
        const k = stackTilt[i % 3];
        const stackStartY = () => Math.min(stage.clientHeight - c.offsetHeight * 0.35, midY() + 170) + k.y;
        tl.set(
          c,
          {
            autoAlpha: 1,
            scale: 0.84,
            x: () => toCentre(c) + k.x,
            y: stackStartY,
            rotation: k.rotation,
            rotationX: k.rotationX,
            rotationY: k.rotationY,
            transformPerspective: 1200,
          },
          R,
        )
          .to(
            c,
            {
              y: () => midY() + k.y * 0.45,
              rotationX: 12,
              rotationY: k.rotationY * 0.35,
              rotation: k.rotation * 0.65,
              scale: 0.9,
              duration: EXIT + 0.1,
              ease: "power1.out",
            },
            R + 0.15 + i * 0.05,
          )
          .to(
            c,
            {
              y: () => midY() + k.y * 0.15,
              rotation: k.rotation * 0.25,
              rotationX: 0,
              rotationY: 0,
              scale: 0.96,
              duration: 0.75,
              ease: "power2.inOut",
            },
            R + EXIT + 0.15,
          )
          .to(
            c,
            {
              x: 0,
              y: midY,
              rotation: 0,
              scale: 1,
              duration: 1.05,
              ease: "power3.inOut",
            },
            R + EXIT + 0.9 + i * 0.04,
          );
      });

      // Smoothly scrub 3D flip on .proof-card__in as the cards fan into their row
      ins.forEach((inner, i) =>
        tl.to(
          inner,
          {
            rotationY: 180,
            duration: 0.95,
            ease: "power2.inOut",
            onUpdate: () => {
              cards[i].dataset.back = Number(gsap.getProperty(inner, "rotationY")) > 90 ? "1" : "0";
            },
          },
          R + EXIT + 1.15 + i * 0.16,
        ),
      );
      tl.to({}, { duration: 0.9 });

      return () => {
        split.revert();
      };
    },
    { scope: root, dependencies: [pinned, reduced], revertOnUpdate: true },
  );

  return (
    <section id="about" ref={root} aria-label="Introducing SquashCode" className={pinned ? "relative h-[760vh]" : "relative"}>
      <div className={pinned ? "intro-stage sticky top-0 h-screen overflow-hidden" : "intro-stage relative"}>
        {/* proof cards */}
        <div className={pinned ? "proof-row-wrap absolute inset-x-0 top-0 z-0" : "pt-2"}>
          <div className="proof-row">
            {proof.map((c) => (
              <ProofCard key={c.metric} card={c} />
            ))}
          </div>
        </div>

        {/* the panel */}
        <div className={pinned ? "container-x pointer-events-none absolute inset-x-0 top-[92px] bottom-6 z-10" : "container-x"}>
          <div className="intro-panel panel noise pointer-events-auto relative flex h-full flex-col justify-center overflow-hidden px-6 py-10 sm:px-10 lg:px-14 lg:py-10 xl:px-20">
            <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(232,40,98,0.18),transparent_70%)] blur-2xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(110,91,255,0.14),transparent_70%)] blur-2xl" />

            <div className="intro-grid relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="intro-fade">
                  <Eyebrow index="01">Introducing SquashCode</Eyebrow>
                </div>
                <h2 className="intro-title display-md relative mt-5">
                  {["Built for", "builders"].map((line, i) => (
                    <span key={line} className={`intro-line${i === 1 ? " text-pink-2" : ""}`}>
                      {line}
                    </span>
                  ))}
                  <span aria-hidden className="intro-plane">
                    <svg viewBox="0 0 64 64" fill="none" className="size-full">
                      <path d="M58 8 6 30l18 7z" fill="#ff5c8f" />
                      <path d="M58 8 24 37l4 19 8-12z" fill="#b9124f" />
                      <path d="M58 8 36 44l14 7z" fill="#ff9dbd" />
                    </svg>
                  </span>
                </h2>
                <div className="intro-trio relative mt-6 h-52 sm:h-60 lg:mt-8 lg:h-[26vh] lg:min-h-[190px] lg:max-h-[260px]">
                  <IntroArt className="absolute inset-0 size-full" />
                </div>
              </div>

              <div className="intro-read intro-fade lg:col-span-7 lg:pl-6 xl:pl-12">
                <div className="flex flex-col gap-6 font-medium text-[clamp(1.3rem,1rem+1.25vw,1.95rem)] leading-[1.32] tracking-[-0.01em] lg:gap-7">
                  {paragraphs.map((words, pi) => (
                    <p key={pi}>
                      {words.map((w, wi) => (
                        <span key={wi} className="read-word" data-on="0">
                          {w}{" "}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
