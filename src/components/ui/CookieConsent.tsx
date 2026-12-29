"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Saved in localStorage. Read it (or listen for "sc:consent") before loading analytics or ad tags. */
export type Consent = { necessary: true; analytics: boolean; marketing: boolean; date: string; v: 1 };
const KEY = "sc-consent";
const OPEN_EVENT = "sc:cookie-settings";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    const c = raw ? (JSON.parse(raw) as Consent) : null;
    return c && c.v === 1 ? c : null;
  } catch {
    return null;
  }
}

/** Opens the cookie preferences (for a "Cookie settings" link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function Toggle({ checked, disabled, onChange, label }: { checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200",
        checked ? "bg-pink" : "bg-fg/15",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
      )}
    >
      <span className={cn("absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-200", checked && "translate-x-4")} />
    </button>
  );
}

const CATEGORIES = [
  { id: "necessary", title: "Strictly necessary", text: "Keep the site secure and working, and remember your cookie choice. Always on." },
  { id: "analytics", title: "Analytics", text: "Help us understand which pages people visit so we can improve the site." },
  { id: "marketing", title: "Marketing", text: "Measure our ad campaigns (for example Google and Meta) and show you relevant ads." },
] as const;

/** The banner's cookie: rolls in, wobbles, and gets eaten (two bites + crumbs) on "Accept all". */
function CookieArt({ eating }: { eating: boolean }) {
  return (
    <span className="cc-cookie relative block size-14 shrink-0" data-eat={eating ? "1" : "0"} aria-hidden>
      <svg viewBox="0 0 64 64" className="cc-cookie__body size-full overflow-visible">
        <defs>
          <mask id="cc-bite">
            <rect x="-10" y="-10" width="84" height="84" fill="#fff" />
            <circle className="cc-bite cc-bite--1" cx="56" cy="12" r="11" fill="#000" />
            <circle className="cc-bite cc-bite--2" cx="60" cy="30" r="9" fill="#000" />
          </mask>
          <radialGradient id="cc-dough" cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#f6c66f" />
            <stop offset="0.7" stopColor="#d99a3e" />
            <stop offset="1" stopColor="#b97628" />
          </radialGradient>
        </defs>
        <g mask="url(#cc-bite)">
          <circle cx="32" cy="32" r="27" fill="url(#cc-dough)" />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#a5661f" strokeOpacity="0.35" strokeWidth="1.5" />
          {[
            [21, 22, 3.6],
            [37, 18, 3],
            [45, 34, 3.8],
            [27, 40, 4],
            [16, 34, 2.6],
            [38, 47, 2.8],
            [31, 29, 2.2],
          ].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.82} fill="#5a3214" transform={`rotate(${i * 37} ${x} ${y})`} />
          ))}
          <ellipse cx="24" cy="18" rx="7" ry="3" fill="#fff" opacity="0.25" transform="rotate(-30 24 18)" />
        </g>
      </svg>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`cc-crumb cc-crumb--${i}`} />
      ))}
    </span>
  );
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // drives the enter transition
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [eating, setEating] = useState(false);

  useEffect(() => {
    const show = (withDetails: boolean) => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setDetails(withDetails);
      setOpen(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    };
    const onOpen = () => show(true);
    window.addEventListener(OPEN_EVENT, onOpen);

    let timer: number | undefined;
    if (!readConsent()) {
      // wait for the home-page intro (if it plays) so the banner doesn't sit on top of it
      const html = document.documentElement;
      const start = () => (timer = window.setTimeout(() => show(false), 900));
      if (html.dataset.ready === "1" || !document.querySelector("[data-preloader]")) start();
      else window.addEventListener("sq:ready", start, { once: true });
    }
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.clearTimeout(timer);
    };
  }, []);

  const save = (a: boolean, m: boolean) => {
    const c: Consent = { necessary: true, analytics: a, marketing: m, date: new Date().toISOString(), v: 1 };
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch {}
    window.dispatchEvent(new CustomEvent("sc:consent", { detail: c }));
    // accepting cookies = eating the cookie: let the bites play, then close
    const munch = a && m && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (munch) setEating(true);
    window.setTimeout(() => setShown(false), munch ? 1050 : 0);
    window.setTimeout(() => {
      setOpen(false);
      setEating(false);
    }, munch ? 1350 : 300);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      data-lenis-prevent=""
      aria-labelledby="cc-title"
      aria-describedby="cc-text"
      className={cn(
        "fixed z-[900] max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:w-[25rem]",
        "rounded-[1.5rem] border border-line bg-bg/95 p-4 sm:p-6 text-ink shadow-[0_30px_80px_-30px_rgba(34,15,35,0.45)] backdrop-blur-xl",
        "transition-all duration-300 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <div className="flex items-center gap-4">
        <CookieArt eating={eating} />
        <div>
          <p id="cc-title" className="font-display text-[1.1rem] font-medium tracking-[-0.01em]">
            {eating ? "Yum, thank you!" : details ? "Cookie preferences" : "Fancy a cookie?"}
          </p>
          <p className="text-[12.5px] text-ink-3">We value your privacy</p>
        </div>
      </div>

      <p id="cc-text" className="mt-3 text-[14px] leading-relaxed text-ink-2">
        We use cookies to run this site, understand how it&rsquo;s used and measure our marketing. You choose what to allow. Read our{" "}
        <Link href="/privacy-policy" className="font-medium text-ink underline decoration-pink/50 underline-offset-2 hover:decoration-pink">
          privacy policy
        </Link>
        .
      </p>

      {details && (
        <ul className="mt-5 divide-y divide-line rounded-2xl border border-line">
          {CATEGORIES.map((c) => (
            <li key={c.id} className="flex items-start gap-4 p-4">
              <div className="flex-1">
                <p className="text-[14px] font-medium text-ink">{c.title}</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-ink-3">{c.text}</p>
              </div>
              {c.id === "necessary" ? (
                <Toggle checked disabled label={c.title} />
              ) : (
                <Toggle
                  checked={c.id === "analytics" ? analytics : marketing}
                  onChange={c.id === "analytics" ? setAnalytics : setMarketing}
                  label={c.title}
                />
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {details ? (
          <button type="button" onClick={() => save(analytics, marketing)} className="min-h-11 flex-1 rounded-full bg-pink px-5 text-[14px] font-medium text-white transition-colors hover:bg-pink-2">
            Save preferences
          </button>
        ) : (
          <button type="button" onClick={() => save(true, true)} className="min-h-11 flex-1 rounded-full bg-pink px-5 text-[14px] font-medium text-white transition-colors hover:bg-pink-2">
            Accept all
          </button>
        )}
        <button type="button" onClick={() => save(false, false)} className="min-h-11 flex-1 rounded-full border border-line-2 px-5 text-[14px] font-medium text-ink transition-colors hover:bg-fg/5">
          Reject all
        </button>
      </div>
      {!details && (
        <button type="button" onClick={() => setDetails(true)} className="mt-3 w-full text-center text-[13px] font-medium text-ink-2 underline-offset-2 hover:text-ink hover:underline">
          Customise
        </button>
      )}
    </div>
  );
}

/** Footer link that reopens the preferences. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
