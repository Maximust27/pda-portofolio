import type { MetadataRoute } from "next";
import { isIndexable, siteOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Let crawlers read the noindex directive; robots.txt is not access control.
  return { rules: { userAgent: "*", allow: "/" }, ...(isIndexable && siteOrigin ? { sitemap: `${siteOrigin}/sitemap.xml` } : {}) };
}
