import { posts } from "@/lib/pages";
import { PostCard } from "@/components/layout/PostCard";
import { SectionHead } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function LatestInsights() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section id="insights" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="Insights" index="10" title="Marketing Insights & Playbooks." text="Practical guides on real estate ads, websites and lead conversion from the team that runs the campaigns." />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-12 flex justify-center">
          <Button href="/blog" size="lg" variant="ghost">All insights</Button>
        </Reveal>
      </div>
    </section>
  );
}
