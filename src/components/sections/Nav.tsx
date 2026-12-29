"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { nav, site } from "@/lib/content";
import { useLenis, useScrollTo } from "@/components/providers/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { socialIcons } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // close the mobile menu on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // show/hide on scroll direction (Twain's "header away" behaviour)
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (!open) {
          if (y > 180 && y - last > 6) setHidden(true);
          else if (last - y > 6 || y < 180) setHidden(false);
        }
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // entrance after the intro
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (!document.documentElement.dataset.playIntro || document.documentElement.dataset.ready) return;
      const entrance = gsap.fromTo(el, { y: -16, opacity: 0 }, { paused: true, y: 0, opacity: 1, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" });
      const play = () => entrance.play();
      window.addEventListener("sq:ready", play, { once: true });
      return () => window.removeEventListener("sq:ready", play);
    },
    { scope: root },
  );

  // mobile menu open/close
  useGSAP(
    () => {
      const el = menu.current;
      if (!el) return;
      const items = el.querySelectorAll<HTMLElement>("[data-menu-item]");
      if (open) {
        lenis?.current?.stop();
        const previous = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        gsap.set(el, { pointerEvents: "auto" });
        gsap
          .timeline()
          .to(el, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" })
          .fromTo(items, { y: 40, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, stagger: 0.06, ease: "power3.out" }, "-=0.35");
        const wide = window.matchMedia("(min-width: 64rem)");
        const closeOnDesktop = () => { if (wide.matches) setOpen(false); };
        wide.addEventListener("change", closeOnDesktop);
        const close = (event: KeyboardEvent) => {
          if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", close);
        return () => {
          window.removeEventListener("keydown", close);
          wide.removeEventListener("change", closeOnDesktop);
          document.documentElement.style.overflow = previous;
          lenis?.current?.start();
        };
      } else {
        gsap.set(el, { pointerEvents: "none" });
        gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "expo.inOut" });
      }
    },
    { dependencies: [open, lenis], revertOnUpdate: true },
  );

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      requestAnimationFrame(() => scrollTo("#home"));
    }
  };

  return (
    <header ref={root} className="fixed inset-x-0 top-0 z-[60]">
      <div
        className={cn(
          "relative z-[70] border-b transition-[transform,background-color,border-color] duration-500 ease-out-expo",
          hidden ? "-translate-y-full" : "translate-y-0",
          // simple full-width bar (Twain-style): clear at the top, solid white with a hairline once scrolled
          scrolled || open ? "border-line bg-bg/90 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn("container-x flex h-[72px] items-center justify-between lg:h-[84px]", pathname === "/" && "home-nav")}
        >
          <Link href="/" onClick={(e) => go(e, "/")} aria-label="SquashCode home" className="relative z-[70] flex shrink-0 items-center" data-cursor="link">
            <Image src="/brand/logo-ink.png" alt="SquashCode" width={154} height={30} fetchPriority="high" loading="eager" className="h-[26px] w-auto lg:h-[30px]" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "group relative px-3 py-2 text-[14px] font-medium transition-colors duration-300 hover:text-ink xl:px-3.5",
                  isActive(l.href) ? "text-ink" : "text-ink-2",
                )}
              >
                {l.label}
                <span className={cn("absolute inset-x-3 -bottom-px h-px origin-left bg-pink-2 transition-transform duration-500 ease-out-expo group-hover:scale-x-100 xl:inset-x-3.5", isActive(l.href) ? "scale-x-100" : "scale-x-0")} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button href="/contact" size="md" icon="none" className="h-11 px-5">
                Get Started
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-[70] grid size-11 place-items-center rounded-full border border-fg/10 lg:hidden"
            >
              <span className={cn("absolute h-px w-5 bg-ink transition-transform duration-500 ease-out-expo", open ? "rotate-45" : "-translate-y-[3.5px]")} />
              <span className={cn("absolute h-px w-5 bg-ink transition-transform duration-500 ease-out-expo", open ? "-rotate-45" : "translate-y-[3.5px]")} />
            </button>
          </div>
        </div>
      </div>

      {/* mobile overlay */}
      <div
        id="mobile-menu"
        ref={menu}
        className="pointer-events-none fixed inset-0 z-[65] flex flex-col overflow-y-auto overscroll-contain bg-bg px-6 pb-8 pt-20 lg:hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
        inert={!open}
        data-lenis-prevent=""
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {nav.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              data-menu-item
              tabIndex={open ? 0 : -1}
              className="flex items-baseline gap-4 border-b border-line py-[clamp(.55rem,1.6svh,1rem)] font-display text-[clamp(1.65rem,4.5svh,2.4rem)] leading-none tracking-[-0.03em] text-ink"
            >
              <span className="font-mono text-xs text-pink-2">0{i + 1}</span>
              {l.label}
            </Link>
          ))}
        </nav>
        <div data-menu-item className="mt-8 flex flex-col gap-4">
          <Button href={site.calendly} size="lg" className="w-full justify-center">
            Get Started
          </Button>
          <a href={`mailto:${site.email}`} className="text-ink-2">
            {site.email}
          </a>
          <div className="flex gap-3">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-fg/10 text-ink-2">
                  <Icon className="size-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
