import type { MetadataRoute } from "next";
import { sitemapPaths, siteUrl } from "@/lib/site";
import { towns } from "@/lib/towns";

const priorContentDate = "2026-11-23";

export default function sitemap(): MetadataRoute.Sitemap {
  const localPaths = Object.values(towns).map((town) => town.path);
  const changed = new Set<string>(["/", "/service-area", "/side-discharge-heating-and-cooling", "/heating", "/air-conditioning", "/refrigeration", ...localPaths]);
  return [...sitemapPaths, ...localPaths].map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified: new Date(changed.has(path) ? "2026-12-28" : priorContentDate),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
