import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/content";
import { author, formatDate, getPost, posts } from "@/lib/pages";
import Image from "next/image";
import { Kicker, PageHero, Picture } from "@/components/layout/PageHero";
import { ArticlePreview, articlePhotos } from "@/components/layout/ArticlePreview";
import { Button } from "@/components/ui/Button";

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
    openGraph: { type: "article", publishedTime: p.date, authors: [author.name], images: [`/editorial/${articlePhotos[p.cover][0]}.webp`] },
  };
}

function Body({ lines, image }: { lines: string[]; image: string }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  let section = 0;
  const flush = () => {
    if (!list.length) return;
    out.push(
      <ul key={`ul-${out.length}`} className="my-6 flex flex-col gap-3">
        {list.map((li) => (
          <li key={li} className="flex gap-4 text-[15px] leading-relaxed text-ink-2 sm:text-base lg:text-[17px]">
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
    if (l.startsWith("## ")) {
      if (section === 2) out.push(<Picture key="inline" src={image} className="editorial-rise my-10 aspect-[1.85]" />);
      out.push(<h2 id={`part-${section}`} key={i} className="mt-12 scroll-mt-28 text-2xl leading-tight lg:text-[1.65rem]">{l.slice(3)}</h2>);
      section++;
    } else out.push(<p key={i} className="mt-5 text-[15px] leading-relaxed text-ink-2 first:mt-0 first:text-ink sm:text-base lg:text-[17px]">{l}</p>);
  });
  flush();
  return <>{out}</>;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter(p => p.slug !== post.slug).slice(0, 2);
  const [cover, inline] = articlePhotos[post.cover];
  const headings = post.body.filter(line => line.startsWith("## "));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: `${site.url}/editorial/${cover}.webp`,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: author.name },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/logo.png` } },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <PageHero eyebrow={post.category} parent={{ label: "Insights", href: "/blog" }} title={post.title}
        text={post.excerpt} photo={`/editorial/${cover}.webp`} compact>
        <div className="flex items-center gap-3">
          <Image src="/about/founder-sagar-new.webp" width={48} height={48} alt="" className="size-12 rounded-full object-cover object-top" />
          <div>
            <p className="font-medium">{author.name}</p>
            <p className="text-sm text-ink-2">{formatDate(post.date)} · {post.readTime}</p>
          </div>
        </div>
      </PageHero>
      <div className="container-x grid gap-8 border-t border-line pt-10 lg:grid-cols-[1fr_2.2fr] lg:gap-[8%]">
        <nav aria-label="Article contents" className="self-start lg:sticky lg:top-28">
          <Kicker>In this article</Kicker>
          <ul className="mt-5 grid gap-3 text-sm text-ink-2">
            {headings.map((heading, i) => (
              <li key={heading}><a href={`#part-${i}`} className="hover:text-pink">{heading.slice(3)}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-[720px]">
          <article><Body lines={post.body} image={`/editorial/${inline}.webp`} /></article>
          <div className="mt-12 rounded-3xl bg-bg-2 p-6 lg:p-10">
            <p className="mb-5 font-display text-xl lg:text-2xl">Want to put this into practice?</p>
            <Button href={site.calendly} icon="external">Book a free strategy call</Button>
          </div>
        </div>
      </div>
      <section className="container-x editorial-space">
        <div className="flex items-center justify-between gap-4">
          <h2 className="display-lg">Keep reading</h2>
          <Link href="/blog" className="text-sm hover:text-pink">All insights ↗</Link>
        </div>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {related.map(p => <li className="editorial-rise" key={p.slug}><ArticlePreview post={p} /></li>)}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
