import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/content";
import { author, formatDate, getPost, posts } from "@/lib/pages";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { PostCard } from "@/components/layout/PostCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", publishedTime: p.date, authors: [author.name] },
  };
}

function Body({ lines }: { lines: string[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    out.push(
      <ul key={`ul-${out.length}`} className="my-6 flex flex-col gap-3">
        {list.map((li) => (
          <li key={li} className="flex gap-4 text-[17px] leading-relaxed text-ink-2">
            <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-pink" />
            {li}
          </li>
        ))}
      </ul>,
    );
    list = [];
  };
  lines.forEach((l, i) => {
    if (l.startsWith("- ")) return void list.push(l.slice(2));
    flush();
    if (l.startsWith("## "))
      out.push(<h2 key={i} className="mt-14 font-display text-[1.9rem] font-medium leading-tight tracking-[-0.02em] text-ink lg:text-[2.2rem]">{l.slice(3)}</h2>);
    else out.push(<p key={i} className="mt-5 text-[17px] leading-[1.75] text-ink-2 first:mt-0 first:text-[1.25rem] first:text-ink">{l}</p>);
  });
  flush();
  return <>{out}</>;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: author.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/logo.png` } },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        crumbs={[{ label: "Insights", href: "/blog" }, { label: post.category }]}
        scene={{ kind: "orb", shape: "prism", hue: post.hue }}
        compact
      />
      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="flex flex-col gap-6 border-t border-line pt-6 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-pink font-display text-sm font-semibold text-white">SM</span>
                <span>
                  <span className="block font-medium">{author.name}</span>
                  <span className="block text-sm text-ink-3">{author.role}</span>
                </span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                {formatDate(post.date)}
                <br />
                {post.readTime}
              </p>
              <Link href="/blog" className="text-sm text-ink-2 transition-colors hover:text-pink-2">← All insights</Link>
            </div>
          </aside>
          <Reveal as="div" className="max-w-[720px] lg:col-span-8 lg:col-start-5">
            <article>
              <Body lines={post.body} />
            </article>
            <div className="panel mt-16 flex flex-col items-start gap-5 p-8 lg:p-10">
              <p className="font-display text-2xl font-medium tracking-[-0.02em]">Want us to put this into practice for you?</p>
              <p className="text-ink-2">Book a free strategy call and we will audit what you have and show you where the quick wins are.</p>
              <Button href={site.calendly} icon="external">Book a free strategy call</Button>
            </div>
          </Reveal>
        </div>
      </Section>
      <Section className="pt-0 lg:pt-0">
        <p className="eyebrow">Keep reading</p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {related.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
