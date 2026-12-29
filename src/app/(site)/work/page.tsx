import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/content";
import { PageHero, ProjectInvite, RoundArrow } from "@/components/layout/PageHero";
import { ProjectPreview } from "@/components/layout/ProjectPreview";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Websites and digital platforms SquashCode has designed and built for real estate developers, advisors and brands across India.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Selected work."
        text="A collection of property launches, developer websites and advisory platforms. Explore the brief, the build and the live site for each project." />
      <section className="container-x">
        <ul className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:gap-y-16">
          {projects.map((project, i) => (
            <li key={project.slug} className="editorial-rise">
              <Link href={`/work/${project.slug}`} className="group block">
                <ProjectPreview project={project} eager={i === 0} />
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="mb-2 text-sm text-ink-2">{project.sector}</p>
                    <h2 className="text-2xl lg:text-[1.65rem] leading-none tracking-tight">{project.title}</h2>
                  </div>
                  <RoundArrow />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Testimonials />
      <ProjectInvite title="Have a project in mind?" />
    </>
  );
}
