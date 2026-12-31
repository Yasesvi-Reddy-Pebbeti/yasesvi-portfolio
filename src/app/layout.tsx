import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { profile } from "@/content/profile";
import { getSiteUrl, isPreview } from "@/lib/site-url";
const geistSans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});
const origin = getSiteUrl();
export const metadata: Metadata = {
  ...(origin ? { metadataBase: origin } : {}),
  title: {
    default: "Yasesvi Reddy Pebbeti | Software Engineer",
    template: "%s | Yasesvi Reddy Pebbeti",
  },
  description:
    "Software engineer with experience in full-stack development, machine learning, data processing, and academic research. Explore projects, professional experience, and publications.",
  robots:
    isPreview || !origin
      ? { index: false, follow: false }
      : { index: true, follow: true },
  ...(origin
    ? {
        alternates: { canonical: origin },
        openGraph: {
          type: "website",
          locale: "en_US",
          siteName: "Yasesvi Portfolio",
          images: [new URL("/social-image", origin).href],
        },
      }
    : {}),
  twitter: { card: "summary_large_image" },
};
const themeScript = `try{var t=localStorage.getItem("portfolio-theme");if(["light","dark","system"].includes(t)){document.getElementById("theme-"+t).checked=true}}catch(e){}`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geistSans.variable + " " + geistMono.variable}>
      <body id="top">
        <input
          hidden
          type="radio"
          name="site-theme"
          id="theme-system"
          defaultChecked
        />
        <input hidden type="radio" name="site-theme" id="theme-light" />
        <input hidden type="radio" name="site-theme" id="theme-dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#main" tabIndex={0}>
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {origin && !isPreview && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: profile.name,
                jobTitle: profile.title,
                url: origin.href,
                sameAs: [profile.linkedin, profile.github],
              }).replace(/</g, "\\u003c"),
            }}
          />
        )}
      </body>
    </html>
  );
}
