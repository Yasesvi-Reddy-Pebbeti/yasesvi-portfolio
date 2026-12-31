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
    robots: {
      index: Boolean(origin) && !isPreview,
      follow: Boolean(origin) && !isPreview,
    },
    openGraph: {
      title: path === "/" ? { absolute: title } : title,
      description,
      type: "website",
      siteName: "Yasesvi Portfolio",
      locale: "en_US",
      ...(origin
        ? {
            url: new URL(path, origin),
            images: [new URL("/social-image", origin).href],
          }
        : {}),
    },
  };
}
