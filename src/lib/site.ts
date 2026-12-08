import { localeCodes, type Locale } from "../i18n/locales";

// Explicit source-controlled release decision. Preview environments never index.
// Set PDA_SITE_URL to the final verified HTTPS origin at build time.
export const launchApproved: boolean = false;

export function canonicalOrigin(value: string | undefined) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}
export const siteOrigin = canonicalOrigin(process.env.PDA_SITE_URL);

export function canIndex({ approved, origin, environment, deployment }: {
  approved: boolean; origin?: string; environment?: string; deployment?: string;
}) {
  return approved && Boolean(canonicalOrigin(origin)) && environment === "production" && (!deployment || deployment === "production");
}
export const isIndexable = canIndex({
  approved: launchApproved, origin: siteOrigin, environment: process.env.NODE_ENV, deployment: process.env.VERCEL_ENV,
});

export const openGraphLocales: Record<Locale, string> = { en: "en_US", id: "id_ID", de: "de_DE", ja: "ja_JP" };
export const pageUrl = (locale: Locale, origin = siteOrigin) => origin ? new URL(`/${locale}`, origin).href : undefined;
export function languageAlternates(origin = siteOrigin) {
  if (!origin) return undefined;
  return Object.fromEntries([...localeCodes.map(locale => [locale, pageUrl(locale, origin)!]), ["x-default", pageUrl("en", origin)!]]);
}

// Never interpolate unescaped markup into the JSON-LD script element.
export function serializeJsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
