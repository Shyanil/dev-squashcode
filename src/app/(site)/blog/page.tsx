import type { Metadata } from "next";
import { posts } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { PostCard } from "@/components/layout/PostCard";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guides on email marketing, conversion optimisation, social media and analytics from the SquashCode team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [first, ...rest] = sorted;
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas That Move the Numbers."
        text="Practical playbooks on marketing, conversion and growth, written by the people who run the campaigns."
        crumbs={[{ label: "Insights" }]}
        scene={{ kind: "orb", shape: "knot", hue: 330 }}
      />
      <Section className="pt-4 lg:pt-8">
        <Reveal>
          <PostCard post={first} featured />
        </Reveal>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 2) * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </ul>
      </Section>
      <FinalCta title="Want These Results for Your Brand?" />
    </>
  );
}
