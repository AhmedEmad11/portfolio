import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { featured } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...featured.map((p) => ({ url: `${site.url}/projects/${p.slug}/` })),
  ];
}
