// Only an explicitly configured origin or Vercel's production environment may supply public URLs.
export function getSiteUrl(
  environment: Record<string, string | undefined> = process.env,
): URL | undefined {
  const value =
    environment.SITE_URL ??
    (environment.VERCEL_ENV === "production"
      ? environment.VERCEL_PROJECT_PRODUCTION_URL
      : undefined);
  if (!value) return undefined;
  try {
    const url = new URL(
      /^https?:\/\//i.test(value) ? value : `https://${value}`,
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
