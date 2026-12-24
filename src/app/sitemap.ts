import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { localizedPaths } from "@/lib/alternates";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map(({ slug }) => `/proyectos/${slug}`)].flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(localizedPaths(path)).map(([locale, url]) => [locale, new URL(url, site.url).href]),
    );
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
