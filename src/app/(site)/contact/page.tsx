import type { Metadata } from "next";
import { twoTone } from "@/lib/two-tone";
import { site } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/components/layout/ContactForm";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { socialIcons } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to SquashCode about your next project. Call, email or visit us in Kolkata, or book a free growth strategy call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Create Your Growth Story."
        text="Tell us where you want to go. We'll reply within one working day, or we can talk it over on a free strategy call (cappuccino optional)."
        crumbs={[{ label: "Contact" }]}
        scene={{ kind: "bloom" }}
      >
        <Button href={site.calendly} size="lg" icon="external">Book a free strategy call</Button>
      </PageHero>

      <Section className="pt-4 lg:pt-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="panel noise p-7 sm:p-10 lg:col-span-7 lg:p-14">
            <h2 className="display-md">{twoTone("Start a project")}</h2>
            <p className="mt-3 text-ink-2">A few details help us come prepared.</p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>
          <Reveal cascade className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass rounded-[1.6rem] p-7 lg:p-9">
              <p className="eyebrow">Email</p>
              <a href={`mailto:${site.email}`} className="mt-3 block font-display text-2xl font-medium tracking-[-0.02em] transition-colors hover:text-pink-2 lg:text-3xl">{site.email}</a>
              <p className="eyebrow mt-8">Phone</p>
              <div className="mt-3 flex flex-col gap-1">
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="font-display text-xl font-medium transition-colors hover:text-pink-2">{p.label}</a>
                ))}
              </div>
            </div>
            {site.addresses.map((a) => (
              <div key={a.label} className="glass rounded-[1.6rem] p-7 lg:p-9">
                <p className="eyebrow">Office · {a.label}</p>
                <address className="mt-3 not-italic leading-relaxed text-ink">
                  {a.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.lines.join(", "))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm text-pink-2 hover:underline"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            ))}
            <div className="glass flex items-center justify-between rounded-[1.6rem] p-7 lg:p-9">
              <p className="eyebrow">Follow us</p>
              <div className="flex gap-3">
                {site.socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-fg/10 text-ink-2 transition-colors hover:border-pink hover:bg-pink hover:text-white">
                      <Icon className="size-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
