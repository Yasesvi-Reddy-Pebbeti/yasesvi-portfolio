import type { Metadata } from "next";
import { getSiteUrl, isPreview } from "./site-url";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const origin = getSiteUrl();
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: origin ? { canonical: new URL(path, origin) } : undefined,
    robots: isPreview ? { index: false, follow: false } : undefined,
    openGraph: {
      title: path === "/" ? { absolute: title } : title,
      description,
      type: "website",
      ...(origin
        ? {
            url: new URL(path, origin),
            images: [new URL("/social-image", origin).href],
          }
        : {}),
    },
  };
}
