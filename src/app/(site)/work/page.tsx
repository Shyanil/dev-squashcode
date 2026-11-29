import type { Metadata } from "next";
import { projects } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/sections/Work";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Websites and digital platforms SquashCode has designed and built for real estate developers, advisors and brands across India.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Work That Speaks for Itself."
        text="Live websites we have designed and built for real estate developers, advisors and brands. Every one of them is in production today."
        crumbs={[{ label: "Work" }]}
        scene={{ kind: "orb", shape: "rings", hue: 300 }}
      />
      <Section className="pt-4 lg:pt-8">
        <ul className="grid gap-10 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
          {projects.map((p, i) => (
            <li key={p.slug} className={cn(p.size === "wide" && "lg:col-span-2", i % 2 === 1 && p.size !== "wide" && "lg:mt-16")}>
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </Section>
      <Testimonials />
      <FinalCta title="Your Project Could Be Next." />
    </>
  );
}
