"use client";

import { CookieSettingsLink } from "@/components/ui/CookieConsent";
import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { nav, services, site } from "@/lib/content";
import { socialIcons } from "@/components/ui/Icons";

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".footer-inner", { yPercent: -18 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true } });
      gsap.fromTo(".footer-word", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power3.out", duration: 1.6, scrollTrigger: { trigger: ".footer-word", start: "top 95%", once: true } });
    },
    { scope: root },
  );

  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026,
  );

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={root} className="relative overflow-hidden rounded-t-[2.5rem] bg-[#0e0c1d] text-white lg:rounded-t-[3.5rem]">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-[10%] h-[26rem] w-[40rem] max-w-[120vw] rounded-full bg-[#e0306b]/[0.12] blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute top-20 -right-20 h-[24rem] w-[32rem] rounded-full bg-[#6e5bff]/[0.12] blur-[120px]" />

      <div className="footer-inner container-x relative pt-16 lg:pt-24">
        {/* top: pitch + contact actions */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
          <div>
            <Link href="/" aria-label="SquashCode home" className="inline-block">
              <Image src="/brand/logo.png" alt="SquashCode" width={170} height={33} className="h-8 w-auto" />
            </Link>
            <p className="mt-6 max-w-xl font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.02em]">
              Let&rsquo;s Build Something <span className="text-gradient">Great Together.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink transition-colors hover:bg-pink hover:text-white">
              {site.email}
            </a>
            {site.phones[0] && (
              <a href={site.phones[0].href} className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-[15px] font-medium text-white transition-colors hover:border-white/50">
                {site.phones[0].label}
              </a>
            )}
          </div>
        </div>

        {/* middle: about + link columns + offices */}
        <div className="grid gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-white/65">Great ideas deserve great execution. Tell us about your vision, and let&rsquo;s turn it into a powerful digital experience that moves your business forward.</p>
            <div className="mt-7 flex gap-3">
              {site.socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full border border-white/15 text-white/75 transition-[background-color,color,border-color] duration-300 hover:border-pink hover:bg-pink hover:text-white"
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Navigate</h3>
              <ul className="mt-5 flex flex-col gap-3 text-[15px]">
                {nav.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Services</h3>
              <ul className="mt-5 flex flex-col gap-3 text-[15px]">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link href={`/services/${s.id}`} className="text-white/75 transition-colors hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Offices</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {site.addresses.map((a) => (
                  <li key={a.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-[13px] font-medium text-white">{a.label}</p>
                    <address className="mt-1 text-[13.5px] not-italic leading-relaxed text-white/60">
                      {a.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </li>
                ))}
                {site.phones.slice(1).map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="text-[14px] text-white/75 transition-colors hover:text-white">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} SquashCode. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {site.legal.map((l) => (
              <Link key={l.label} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
            <CookieSettingsLink className="cursor-pointer transition-colors hover:text-white" />
            <button type="button" onClick={toTop} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/80 transition-colors hover:border-white/40 hover:text-white">
              Back to top
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* giant wordmark: SVG text stretched to the exact width, so it never gets cut */}
      <div aria-hidden className="footer-word container-x pointer-events-none relative select-none pb-6 lg:pb-10">
        <svg viewBox="0 0 1000 172" className="block w-full">
          <defs>
            <linearGradient id="ft-word" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#ff5c93" />
              <stop offset="0.55" stopColor="#c04dff" />
              <stop offset="1" stopColor="#6e5bff" />
            </linearGradient>
            <linearGradient id="ft-fade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.25" />
            </linearGradient>
            <mask id="ft-mask">
              <rect width="1000" height="172" fill="url(#ft-fade)" />
            </mask>
          </defs>
          <text
            x="500"
            y="132"
            textAnchor="middle"
            textLength="996"
            lengthAdjust="spacing"
            fontSize="166"
            fontWeight="600"
            className="font-display"
            fill="url(#ft-word)"
            mask="url(#ft-mask)"
          >
            SquashCode
          </text>
        </svg>
      </div>
    </footer>
  );
}
