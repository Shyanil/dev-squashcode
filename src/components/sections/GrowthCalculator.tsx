"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Button } from "@/components/ui/Button";

/**
 * Growth (ROI) calculator: estimates the campaign funnel and budget needed to sell N units.
 * Benchmarks are typical Indian real estate performance-marketing ranges; edit them here.
 */
const OPTIONS = {
  type: [
    { v: "residential", label: "Residential", cpl: 1, svToBooking: 1 },
    { v: "commercial", label: "Commercial", cpl: 1.4, svToBooking: 0.8 },
    { v: "plots", label: "Plots & villas", cpl: 0.85, svToBooking: 0.9 },
  ],
  stage: [
    { v: "prelaunch", label: "Pre-launch (EOI)", cpl: 0.85 },
    { v: "launch", label: "Launch", cpl: 1 },
    { v: "sustenance", label: "Sustenance", cpl: 1.2 },
    { v: "rtm", label: "Ready to move", cpl: 1.1 },
  ],
  city: [
    { v: "kolkata", label: "Kolkata", cpl: 0.9 },
    { v: "mumbai", label: "Mumbai (MMR)", cpl: 1.35 },
    { v: "delhi", label: "Delhi NCR", cpl: 1.25 },
    { v: "bengaluru", label: "Bengaluru", cpl: 1.2 },
    { v: "pune", label: "Pune", cpl: 1.1 },
    { v: "hyderabad", label: "Hyderabad", cpl: 1.1 },
    { v: "chennai", label: "Chennai", cpl: 1.05 },
    { v: "tier2", label: "Tier-2 city", cpl: 0.75 },
  ],
  ticket: [
    { v: "affordable", label: "Under ₹50 L", cpl: 450, svToBooking: 0.12 },
    { v: "mid", label: "₹50 L – 1 Cr", cpl: 900, svToBooking: 0.1 },
    { v: "premium", label: "₹1 – 3 Cr", cpl: 1600, svToBooking: 0.08 },
    { v: "luxury", label: "₹3 Cr +", cpl: 2800, svToBooking: 0.06 },
  ],
  mix: [
    { v: "gm", label: "Google Search + Meta", cpl: 1, quality: 0.24 },
    { v: "meta", label: "Meta lead ads only", cpl: 0.8, quality: 0.18 },
    { v: "google", label: "Google Search only", cpl: 1.5, quality: 0.32 },
    { v: "full", label: "Full funnel (+ YouTube & retargeting)", cpl: 1.1, quality: 0.27 },
  ],
  months: [
    { v: "3", label: "3 months", cpl: 1.1 },
    { v: "6", label: "6 months", cpl: 1 },
    { v: "9", label: "9 months", cpl: 0.95 },
    { v: "12", label: "12 months", cpl: 0.92 },
  ],
} as const;

type Key = keyof typeof OPTIONS;
const QL_TO_SV = 0.28;

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const num = (n: number) => inr.format(Math.round(n));
const money = (n: number) => `₹${num(n)}`;
/** ₹1.8 Cr / ₹42.5 L */
const short = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} L` : money(n));

function pick<K extends Key>(k: K, v: string) {
  return (OPTIONS[k] as readonly { v: string }[]).find((o) => o.v === v) as (typeof OPTIONS)[K][number];
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink-3">{label}</span>
      {children}
    </label>
  );
}

function Select({ k, value, onChange }: { k: Key; value: string; onChange: (v: string) => void }) {
  return (
    <span className="relative block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-line-2 bg-white pr-10 pl-4 text-[14.5px] text-ink transition-colors outline-none hover:border-fg/30 focus-visible:border-pink"
      >
        {OPTIONS[k].map((o) => (
          <option key={o.v} value={o.v}>
            {o.label}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-3" aria-hidden>
        <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function GrowthCalculator() {
  const [s, setS] = useState({ type: "residential", stage: "launch", city: "kolkata", ticket: "mid", mix: "gm", months: "6" });
  const [units, setUnits] = useState(50);
  const set = (k: Key) => (v: string) => setS((p) => ({ ...p, [k]: v }));

  const r = useMemo(() => {
    const type = pick("type", s.type);
    const ticket = pick("ticket", s.ticket);
    const mix = pick("mix", s.mix);
    const months = Number(s.months);
    const cpl = ticket.cpl * type.cpl * pick("stage", s.stage).cpl * pick("city", s.city).cpl * mix.cpl * pick("months", s.months).cpl;
    const bookings = units;
    const sv = bookings / (ticket.svToBooking * type.svToBooking);
    const ql = sv / QL_TO_SV;
    const leads = ql / mix.quality;
    const budget = leads * cpl;
    return { leads, ql, sv, bookings, cpl, cpql: budget / ql, cpsv: budget / sv, cpb: budget / bookings, budget, monthly: budget / months };
  }, [s, units]);

  const stages = [
    { label: "Leads", value: r.leads, cost: r.cpl, costLabel: "Cost per lead" },
    { label: "Qualified leads", value: r.ql, cost: r.cpql, costLabel: "Cost per QL" },
    { label: "Site visits", value: r.sv, cost: r.cpsv, costLabel: "Cost per visit" },
    { label: "Bookings", value: r.bookings, cost: r.cpb, costLabel: "Cost per booking" },
  ];
  const max = Math.log10(r.leads + 1);

  return (
    <section id="calculator" className="relative py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index="04">Digital growth planner</Eyebrow>
            </Reveal>
            <SplitHeading as="h2" className="display-lg mt-5">
              Plan Smarter. Grow Faster.
            </SplitHeading>
          </div>
          <Reveal className="lg:col-span-5">
            <p className="lead">Tell us about your business goals, marketing budget and target audience. Get a personalised estimate of your advertising investment, potential reach, lead generation and growth opportunities to plan your next move with confidence.</p>
          </Reveal>
        </div>

        <Reveal className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12">
          {/* inputs */}
          <div className="rounded-[1.75rem] border border-line bg-[linear-gradient(160deg,#fbf6fd,#f4effb)] p-6 lg:col-span-5 lg:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Project type">
                  <Select k="type" value={s.type} onChange={set("type")} />
                </Field>
              </div>
              <Field label="Stage">
                <Select k="stage" value={s.stage} onChange={set("stage")} />
              </Field>
              <Field label="City">
                <Select k="city" value={s.city} onChange={set("city")} />
              </Field>
              <Field label="Ticket size">
                <Select k="ticket" value={s.ticket} onChange={set("ticket")} />
              </Field>
              <Field label="Campaign duration">
                <Select k="months" value={s.months} onChange={set("months")} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Ad mix">
                  <Select k="mix" value={s.mix} onChange={set("mix")} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <span className="mb-1.5 block text-xs font-medium text-ink-3">Units to sell</span>
                <div className="flex h-12 items-center rounded-xl border border-line-2 bg-white">
                  <button type="button" aria-label="Fewer units" onClick={() => setUnits((u) => Math.max(5, u - 5))} className="grid h-full w-12 place-items-center text-xl text-ink transition-colors hover:text-pink-2">
                    −
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    aria-label="Units to sell"
                    min={1}
                    max={2000}
                    value={units}
                    onChange={(e) => setUnits(Math.max(1, Math.min(2000, Number(e.target.value) || 1)))}
                    className="h-full flex-1 [appearance:textfield] bg-transparent text-center text-[15px] font-medium text-ink outline-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button type="button" aria-label="More units" onClick={() => setUnits((u) => Math.min(2000, u + 5))} className="grid h-full w-12 place-items-center text-xl text-ink transition-colors hover:text-pink-2">
                    +
                  </button>
                </div>
              </div>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-ink-3">
              Estimates use typical benchmarks from real estate campaigns across Indian markets, for planning only. Actual results depend on pricing, location, creative and sales follow-up.
            </p>
          </div>

          {/* results */}
          <div className="flex flex-col rounded-[1.75rem] border border-line bg-white p-6 lg:col-span-7 lg:p-8" aria-live="polite">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
              <div>
                <p className="text-sm text-ink-3">Estimated total ad budget</p>
                <p className="mt-1 font-display text-[2.4rem] font-medium leading-none tracking-[-0.03em] text-ink lg:text-[2.8rem]">{short(r.budget)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-ink-3">Per month</p>
                <p className="mt-1 font-display text-xl font-medium text-ink">{short(r.monthly)}</p>
              </div>
            </div>

            {/* funnel */}
            <ul className="mt-6 flex flex-1 flex-col justify-between gap-4">
              {stages.map((st, i) => {
                const w = Math.max(14, (Math.log10(st.value + 1) / max) * 100);
                return (
                  <li key={st.label} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 sm:grid-cols-[9.5rem_1fr_8.5rem]">
                    <p className="text-sm font-medium text-ink">{st.label}</p>
                    <div className="col-span-2 row-start-2 h-9 rounded-lg bg-fg/[0.04] sm:col-span-1 sm:row-start-auto">
                      <div
                        className="flex h-full items-center rounded-lg px-3 text-[14px] font-semibold text-white transition-[width] duration-700 ease-out-expo"
                        style={{ width: `${w}%`, background: `linear-gradient(90deg, hsl(${338 - i * 22} 80% ${58 - i * 3}%), hsl(${318 - i * 22} 75% ${52 - i * 3}%))` }}
                      >
                        {num(st.value)}
                      </div>
                    </div>
                    <p className="text-right text-sm text-ink-2 sm:row-start-auto">
                      <span className="block font-medium text-ink">{money(st.cost)}</span>
                      <span className="text-xs text-ink-3">{st.costLabel}</span>
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p className="max-w-sm text-sm text-ink-2">Want a plan built on your real numbers? We&rsquo;ll send a channel-by-channel media plan for free.</p>
              <Button href="/contact" size="lg" icon="external">
                Get my media plan
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
