import type { MetadataRoute } from "next";
import { isIndexable, siteOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Let crawlers read the noindex directive; robots.txt is not access control.
  return {
    // Search discovery stays allowed, including OAI-SearchBot and Bingbot.
    // Separate the proposed training opt-out from search (blueprint §11).
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: "GPTBot", disallow: "/" }],
    ...(isIndexable && siteOrigin ? { sitemap: `${siteOrigin}/sitemap.xml` } : {}),
  };
}
