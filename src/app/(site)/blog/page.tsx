import type { Metadata } from "next";
import { posts } from "@/lib/pages";
import { PageHero, ProjectInvite } from "@/components/layout/PageHero";
import { ArticlePreview } from "@/components/layout/ArticlePreview";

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
      <PageHero eyebrow="Insights" title="Field notes."
        text="Practical guides from the SquashCode team on finding your audience, turning clicks into enquiries and learning from your customers." />
      <section className="container-x">
        <ArticlePreview post={first} featured />
        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16">
          {rest.map(p => (
            <li key={p.slug} className="editorial-rise">
              <ArticlePreview post={p} />
            </li>
          ))}
        </ul>
      </section>
      <ProjectInvite title="Let’s talk marketing." />
    </>
  );
}
