import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A rounded photo that falls back to a soft gradient placeholder (labelled with the file it expects)
 * until the image is added to /public, so pages can be laid out before the photography exists.
 */
export function Photo({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  position = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** CSS object-position, e.g. "50% 20%" to keep faces in frame */
  position?: string;
}) {
  const exists = existsSync(path.join(process.cwd(), "public", src));
  return (
    <div className={cn("relative overflow-hidden rounded-[1.75rem] bg-bg-2", className)}>
      {exists ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,92,147,0.55),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(110,91,255,0.5),transparent_60%),linear-gradient(135deg,#ffe3ec,#ece8ff)]">
          <span className="absolute bottom-4 left-4 rounded-full bg-white/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
            {src.split("/").pop()}
          </span>
        </div>
      )}
    </div>
  );
}
