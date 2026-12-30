import type { MetadataRoute } from "next";
import { getSiteUrl, isPreview } from "@/lib/site-url";
export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      ...(isPreview || !origin ? { disallow: "/" } : { allow: "/" }),
    },
    ...(origin && !isPreview
      ? { sitemap: new URL("/sitemap.xml", origin).href }
      : {}),
  };
}
