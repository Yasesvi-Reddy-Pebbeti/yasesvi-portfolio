// Only an explicitly configured origin or Vercel's production environment may supply public URLs.
export function getSiteUrl(): URL | undefined {
  const value =
    process.env.SITE_URL ??
    (process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : undefined);
  if (!value) return undefined;
  try {
    const url = new URL(
      value.startsWith("https://") ? value : `https://${value}`,
    );
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.hostname === "localhost" ||
      url.hostname.endsWith(".localhost") ||
      !url.hostname.includes(".") ||
      /^\d[\d.]+$/.test(url.hostname)
    )
      return undefined;
    return url;
  } catch {
    return undefined;
  }
}
export const isPreview = process.env.VERCEL_ENV === "preview";
