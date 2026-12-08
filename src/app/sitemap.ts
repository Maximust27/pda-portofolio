import type { MetadataRoute } from "next";
import { localeCodes } from "@/i18n/locales";
import { isIndexable, languageAlternates, pageUrl, siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable || !siteOrigin) return [];
  return localeCodes.map(locale => ({ url: pageUrl(locale)!, alternates: { languages: languageAlternates()! } }));
}
