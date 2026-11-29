import type { MetadataRoute } from "next";
import { projects, services, site } from "@/lib/content";
import { legal, posts } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    "/work",
    "/blog",
    "/careers",
    "/contact",
    ...services.map((s) => `/services/${s.id}`),
    ...projects.map((p) => `/work/${p.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
    ...Object.keys(legal).map((k) => `/${k}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
