import Link from "next/link";
import { formatDate, type Post } from "@/lib/pages";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} data-cursor="link" className={cn("glass group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-pink/40", featured && "lg:flex-row")}>
      <div className={cn("relative aspect-[16/9] overflow-hidden", featured && "lg:aspect-auto lg:w-1/2")}>
        <div
          aria-hidden
          className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-105"
          style={{ background: `radial-gradient(circle at 25% 30%, hsl(${post.hue} 90% 60% / 0.65), transparent 55%), radial-gradient(circle at 80% 75%, hsl(${(post.hue + 60) % 360} 85% 60% / 0.45), transparent 60%), rgb(var(--fg-rgb) / 0.04)` }}
        />
        <span className="absolute inset-0 grid place-items-center p-8 text-center font-display text-3xl font-medium leading-tight tracking-[-0.03em] text-white/95 mix-blend-overlay lg:text-4xl">{post.category}</span>
      </div>
      <div className={cn("flex flex-1 flex-col p-7 lg:p-8", featured && "lg:justify-center lg:p-12")}>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
          <span className="text-pink-2">{post.category}</span> · {formatDate(post.date)} · {post.readTime}
        </p>
        <h3 className={cn("mt-4 font-display font-medium leading-tight tracking-[-0.02em] transition-colors group-hover:text-pink-2", featured ? "text-3xl lg:text-[2.6rem]" : "text-[1.45rem]")}>{post.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-2">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
          Read article <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
        </span>
      </div>
    </Link>
  );
}
