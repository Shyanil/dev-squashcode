import Image from "next/image";
import { clients } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

export function TrustedBy({ homepage = false }: { homepage?: boolean } = {}) {
  return (
    <section aria-label="Trusted by" className={`relative pt-5 lg:pt-6 ${homepage ? "pb-3" : "pb-10 lg:pb-16"}`}>
      <div className="container-x">
        <Reveal className="flex items-center gap-6">
          <Eyebrow>Trusted by our clients</Eyebrow>
          <span className="h-px flex-1 bg-line" />
        </Reveal>
      </div>
      <Reveal delay={0.15} className="mt-5 lg:mt-7">
        <Marquee>
          {clients.map((c) => (
            <div key={c.name} className={homepage ? "group mx-4 flex h-14 w-28 shrink-0 items-center justify-center sm:mx-6 lg:w-36" : "group mx-9 flex h-12 items-center lg:mx-14"} title={c.name}>
              <Image
                src={c.src}
                alt={c.name}
                width={c.w}
                height={c.h}
                sizes={homepage ? "(min-width: 1024px) 144px, 112px" : undefined}
                className={`${homepage ? "max-h-11 w-auto max-w-full object-contain" : "h-7 w-auto lg:h-8"} brightness-0 opacity-45 transition-[opacity,transform] duration-500 ease-out-cubic group-hover:scale-[1.04] group-hover:opacity-90`}
              />
            </div>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
