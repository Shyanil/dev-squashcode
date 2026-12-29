import type { Metadata } from "next";
import { Suspense } from "react";
import { twoTone } from "@/lib/two-tone";
import { site } from "@/lib/content";
import { Kicker, Picture } from "@/components/layout/PageHero";
import { ContactForm, ServiceContactForm } from "@/components/layout/ContactForm";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, socialIcons } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to SquashCode about your next project. Call, email or visit us in Kolkata, or book a free growth strategy call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="container-x editorial-top grid items-start gap-8 lg:grid-cols-[.9fr_1fr] lg:gap-[6%]">
        <div className="editorial-in">
          <Kicker>Contact SquashCode</Kicker>
          <h1 className="editorial-heading mt-5">{twoTone("Tell us about your project.")}</h1>
          <p className="mt-6 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 sm:text-base lg:text-[17px]">
            Send a short brief and we’ll get back to you within one working day. Prefer to talk it through?
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button href={site.calendly} icon="external">Book a free call</Button>
            <a className="font-medium hover:text-pink" href={site.phones[0].href}>{site.phones[0].label}</a>
          </div>
          <Picture src="/about/stock-strategy-meeting.webp" className="editorial-zoom mt-8 aspect-[2.15] lg:aspect-[1.55]" eager />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <a className="font-medium hover:text-pink" href={`mailto:${site.email}`}>{site.email}</a>
            <div className="flex gap-2">
              {site.socials.map(s => {
                const Icon = socialIcons[s.icon];
                return <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-line-2 transition-colors hover:bg-pink hover:text-white"><Icon className="size-5" /></a>;
              })}
            </div>
          </div>
        </div>
        <div className="min-w-0 rounded-3xl bg-bg-2 p-5 sm:p-8 xl:p-10">
          <h2 className="mb-7 font-display text-2xl lg:text-[1.65rem]">Start a project</h2>
          <Suspense fallback={<ContactForm />}><ServiceContactForm /></Suspense>
        </div>
      </section>
      <section className="container-x pb-16 lg:pb-24">
        <h2 className="display-lg border-t border-line pt-10">{twoTone("Visit us in Kolkata")}</h2>
        <div className="mt-8 grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <Picture src="/editorial/office.webp" className="aspect-[1.65]" />
          <div className="grid gap-8">
            {site.addresses.map(address => (
              <div key={address.label} className="editorial-rise">
                <h3 className="text-xl lg:text-2xl">{address.label}</h3>
                <address className="mt-2 text-[15px] leading-relaxed text-ink-2 not-italic sm:text-base">{address.lines.join(", ")}</address>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.lines.join(", "))}`}
                  target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 py-2 font-medium text-pink hover:underline">
                  Open in Google Maps <ArrowUpRight className="size-5" />
                </a>
              </div>
            ))}
            <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5">
              {site.phones.map(p => <a href={p.href} key={p.href} className="font-medium hover:text-pink">{p.label}</a>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
