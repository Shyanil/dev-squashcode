"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { services, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const BUDGETS = ["Under ₹50k", "₹50k – ₹2L", "₹2L – ₹5L", "₹5L+", "Not sure yet"];

const field =
  "min-w-0 w-full rounded-2xl border border-line-2 bg-fg/[0.03] px-4 py-3 text-base text-ink placeholder:text-ink-3 outline-none transition-[border-color,background-color] duration-300 focus:border-pink focus:bg-fg/[0.05]";

export function ServiceContactForm() {
  const serviceId = useSearchParams().get("service");
  const service = services.find(s => s.id === serviceId);
  return <ContactForm key={service?.id} initial={service?.title} />;
}

export function ContactForm({ initial }: { initial?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [picked, setPicked] = useState<string[]>(initial ? [initial] : []);
  const [budget, setBudget] = useState("");

  const [draft, setDraft] = useState("");

  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    setDraft("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), service: picked.join(", "), budget }),
      });
      const data = await res.json();
      if (data.emailFallback) {
        const lines = [fd.get("name"), fd.get("email"), fd.get("phone"), picked.join(", "), budget, fd.get("message")];
        setDraft(`mailto:${site.email}?subject=Project%20enquiry&body=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`);
        setState("idle");
        return;
      }
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done")
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center gap-4">
        <span className="grid size-14 place-items-center rounded-full bg-pink text-2xl text-white">✓</span>
        <p className="display-md">Thank you. We&apos;ll be in touch within one working day.</p>
        <p className="text-ink-2">In a hurry? Call us on +91 7044 242 693.</p>
      </div>
    );

  const chip = (on: boolean) =>
    cn("min-h-11 rounded-full border px-4 py-2 text-sm transition-[background-color,border-color,color] duration-300", on ? "border-pink bg-pink text-white" : "border-fg/10 text-ink-2 hover:border-fg/30 hover:text-ink");

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6" onChange={() => setDraft("")}>
      <fieldset className="min-w-0" disabled={state === "sending"}>
        <legend className="eyebrow mb-4">I&apos;m interested in</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <button key={s.id} type="button" aria-pressed={picked.includes(s.title)} onClick={() => { setDraft(""); toggle(s.title); }} className={chip(picked.includes(s.title))}>
              {s.short}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-ink-2">Your name *</span>
          <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-ink-2">Email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className="text-sm text-ink-2">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+91" />
        </label>
      </div>
      <fieldset className="min-w-0" disabled={state === "sending"}>
        <legend className="eyebrow mb-4">Budget</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <button key={b} type="button" aria-pressed={budget === b} onClick={() => { setDraft(""); setBudget(budget === b ? "" : b); }} className={chip(budget === b)}>
              {b}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-ink-2">Tell us about your project *</span>
        <textarea name="message" required minLength={5} maxLength={4000} rows={4} className={cn(field, "resize-none")} placeholder="Goals, timelines, links…" />
      </label>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {draft && (
        <div role="status" className="rounded-2xl bg-white p-5">
          <p>Online delivery is unavailable. Your message hasn’t been sent. Open the draft and send it to {site.email}.</p>
          <a href={draft} className="mt-3 inline-block font-medium text-pink underline">Open email draft ↗</a>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-pink-2">{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        data-cursor="link"
        className="inline-flex h-14 w-fit items-center gap-3 rounded-full bg-pink px-8 text-[15px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(232,40,98,0.7)] transition-colors hover:bg-pink-2 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
