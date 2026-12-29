import Image from "next/image";
import type { Project } from "@/lib/content";

const backgrounds: Record<string, string> = {
  "ruchi-realty": "building",
  "sumeet-urban-nest": "homes",
  "maadhavam-realty": "interior",
  "aakash-india": "details",
  "sumeet-infracon": "towers",
  "acrux-realcon": "facade",
};

export function ProjectPreview({ project, large = false, eager = false }: {
  project: Project; large?: boolean; eager?: boolean;
}) {
  const loading = eager ? "eager" : "lazy";
  return (
    <div className={`relative isolate grid place-items-center overflow-hidden rounded-3xl bg-ink ${large ? "aspect-[1.45] md:aspect-[2]" : "aspect-[1.36]"}`}>
      <Image src={`/editorial/${backgrounds[project.slug]}.webp`} alt="" fill loading={loading}
        sizes={large ? "90vw" : "(min-width:768px) 42vw, 90vw"} className="absolute -z-10 object-cover opacity-65" />
      <div className={`overflow-hidden rounded-lg bg-white shadow-[0_20px_50px_#0006] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105 ${large ? "w-[88%] md:w-[66%]" : "w-[82%]"}`}>
        <div className="flex items-center gap-1 px-[2%] py-[1.2%]" aria-hidden>
          {[1, 2, 3].map(dot => <span key={dot} className="aspect-square w-[1.15%] rounded-full bg-ink/20" />)}
        </div>
        <Image src={project.image} alt={`${project.title} website preview`} width={1600} height={1000}
          loading={loading} fetchPriority={eager ? "high" : "auto"} sizes={large ? "(min-width:768px) 60vw, 80vw" : "(min-width:768px) 36vw, 75vw"} className="w-full" />
      </div>
    </div>
  );
}
