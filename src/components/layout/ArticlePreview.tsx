import Link from "next/link";
import { formatDate, type Post } from "@/lib/pages";
import { Picture, RoundArrow } from "./PageHero";

export const articlePhotos: Record<Post["cover"], [string, string]> = {
  email: ["interior", "laptop"],
  landing: ["design", "desk"],
  feedback: ["feedback", "plan"],
  analytics: ["analytics", "discussion"],
  social: ["gym", "phone"],
};

export function ArticlePreview({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={featured ? "group grid overflow-hidden rounded-3xl bg-bg-2 lg:grid-cols-[1.2fr_1fr]" : "group block"}>
      <div className="relative">
        <Picture src={`/editorial/${articlePhotos[post.cover][0]}.webp`} eager={featured}
          className={featured ? "aspect-[1.6] h-full rounded-none! lg:aspect-auto lg:min-h-96" : "aspect-[1.8]"} />
        <span className="absolute top-4 left-4 rounded-full bg-white px-4 py-2 text-sm">{post.category}</span>
      </div>
      <div className={featured ? "self-center p-6 sm:p-10 lg:p-12" : "pt-5"}>
        <p className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-2">{formatDate(post.date)} · {post.readTime}</p>
        <h2 className={featured ? "display-lg mt-4" : "mt-3 text-2xl leading-tight lg:text-[1.65rem]"}>{post.title}</h2>
        <p className="mt-3 max-w-[55ch] text-[15px] leading-relaxed text-ink-2 sm:text-base lg:text-[17px]">{post.excerpt}</p>
        <span className="mt-5 flex items-center gap-3 text-sm font-medium"><RoundArrow /> Read article</span>
      </div>
    </Link>
  );
}
