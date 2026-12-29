import type { Metadata } from "next";
import { applyHref, careers } from "@/lib/pages";
import { Kicker, PageHero, Picture, ProjectInvite } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/content";
import { twoTone } from "@/lib/two-tone";

export const metadata: Metadata = {
  title: "Careers",
  description: careers.text,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Join SquashCode" title="Build your career in Kolkata." text={careers.text}
        slides={[
          { src: "/about/life-workshop.webp", caption: "Studio sessions", alt: "Colleagues brainstorming together at a whiteboard" },
          { src: "/about/life-site-visit.webp", caption: "Field visits", alt: "Team members in hard hats on site" },
          { src: "/about/stock-strategy-meeting.webp", caption: "Strategy meetings", alt: "Three colleagues talking through plans" },
        ]}>
        <Button href="#roles" size="lg">See open roles</Button>
      </PageHero>

      <section id="roles" className="container-x scroll-mt-24">
        <h2 className="display-lg">{twoTone("Open roles")}</h2>
        <ul className="mt-7 divide-y divide-line border-y border-line">
          {careers.roles.map(role => (
            <li key={role.slug} className="grid items-center gap-5 py-8 lg:grid-cols-[1fr_1.2fr_auto] lg:gap-10">
              <div>
                <h3 className="text-2xl lg:text-[1.65rem]">{role.title}</h3>
                <p className="mt-2 text-sm text-ink-2">{role.department} · {role.location} · {role.level}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2 sm:text-base lg:text-[17px]">{role.text}</p>
              <Button href={applyHref(role.title)} className="justify-self-start" icon="external">Apply by email</Button>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x editorial-space">
        <Kicker>Life at SquashCode</Kicker>
        <h2 className="display-lg mt-5">{twoTone("Inside the team")}</h2>
        <div className="editorial-rise mt-8 grid aspect-[1.55] grid-cols-[1.25fr_1fr] gap-3 md:aspect-[3] md:grid-cols-[1.7fr_1fr_1fr] lg:gap-5">
          <Picture src="/about/team-hero.webp" alt="Discussing a real estate project around a screen" />
          <Picture src="/editorial/concept.webp" sizes="30vw" className="hidden md:block" />
          <Picture src="/about/life-speaking.webp" sizes="(min-width:768px) 25vw, 38vw" />
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {careers.perks.map(perk => (
            <li key={perk.title} className="editorial-rise border-t border-line pt-5">
              <h3 className="text-xl lg:text-2xl">{perk.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2 sm:text-base">{perk.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="editorial-space bg-bg-2">
        <div className="container-x grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <Picture src="/editorial/feedback.webp" className="aspect-[1.45]" />
          <div>
            <Kicker>Hiring process</Kicker>
            <h2 className="display-lg mt-5">{twoTone("What happens next?")}</h2>
            <ol className="my-6">
              {careers.process.map((stage, i) => (
                <li key={stage.title} className="flex gap-5 border-t border-line py-4">
                  <span className="mt-1 font-mono text-xs text-pink">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl">{stage.title}</h3>
                    <p className="mt-1 text-[15px] text-ink-2 sm:text-base">{stage.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href={`mailto:${site.email}`} className="font-medium text-pink hover:underline">Ask about a role ↗</a>
          </div>
        </div>
      </section>
      <ProjectInvite title="Looking for a different role?" hiring />
    </>
  );
}
