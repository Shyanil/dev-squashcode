import type { Metadata } from "next";
import Link from "next/link";
import { services, approach } from "@/lib/content";
import { Kicker, PageHero, Picture, ProjectInvite, RoundArrow } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { ServiceCarousel } from "./ServiceCarousel";

export const metadata: Metadata = {
  title: "Services",
  description: "Real estate advertising, websites, chatbots, site visit scheduling, SEO, social media, branding and CRM services for developers and channel partners.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="From first click to site visit."
        text="Real estate marketing for developers and channel partners. We design the launch, reach buyers and help your sales team follow up on every enquiry."
        slides={[
          { src: "/about/story-office.webp", caption: "Campaign strategy", alt: "A strategist reviewing property campaign data" },
          { src: "/services/brand.webp", caption: "Creative direction", alt: "Brand and material samples for a new project" },
          { src: "/about/life-site-visit.webp", caption: "On site", alt: "Two people reviewing a construction site" },
        ]}
      >
        <Button href="#expertise" size="lg">Explore services</Button>
        <Link href="/contact" className="px-2 py-3 text-[15px] font-medium underline decoration-pink underline-offset-4">Get a proposal ↗</Link>
      </PageHero>

      <section id="expertise" className="container-x scroll-mt-24">
        <div className="mb-7 flex items-center justify-between border-t border-line pt-7">
          <h2 className="display-md">What we do</h2>
          <ServiceCarousel />
        </div>
        <ul id="service-list" className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5">
          {services.map((service) => (
            <li key={service.id} className="w-full shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
              <Link href={`/services/${service.id}`} className="group block">
                <div className="relative">
                  <Picture src={service.id === "email" ? "/editorial/phone.webp" : `/services/${service.id}.webp`} className="aspect-[1.85]" />
                  <span className="absolute top-4 left-4 rounded-full bg-white px-4 py-2 font-mono text-xs">{service.index} / {service.short}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="max-w-[23ch] text-2xl leading-[1.12] tracking-tight lg:text-[1.65rem]">{service.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{service.description}</p>
                  </div>
                  <RoundArrow />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="editorial-space scheme-navy mt-16 lg:mt-28">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <Kicker>Our process</Kicker>
            <h2 className="display-lg mt-5">From brief to launch.</h2>
            <Picture src="/editorial/discussion.webp" className="mt-8 aspect-[1.5]" />
          </div>
          <ol>
            {approach.stages.map(stage => (
              <li className="editorial-rise flex gap-5 border-b border-line py-5" key={stage.index}>
                <span className="mt-1 font-mono text-sm text-pink">{stage.index}</span>
                <div>
                  <h3 className="text-2xl">{stage.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-2 sm:text-base lg:text-[17px]">{stage.points.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ProjectInvite />
    </>
  );
}
