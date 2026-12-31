import type { MetadataRoute } from "next";
import { getSiteUrl, isPreview } from "@/lib/site-url";
import { projects } from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  if (!origin || isPreview) return [];
  return [
    "/",
    "/about",
    "/projects",
    "/research",
    "/resume",
    ...projects.map((project) => `/projects/${project.slug}`),
  ].map((path) => ({ url: new URL(path, origin).href }));
}
