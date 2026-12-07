import type { Locale } from "./locales";

// Only routes that exist today. Extend the shared manifest as pages are added.
export type LocalizedPath = "/" | "/design-system" | "/prototype" | "/prototype/work/flowmerce" | "/prototype/signature-hero" | "/work" | `/work/${string}` | "/about" | "/contact" | "/experience";

export function localizedPath(locale: Locale, path: LocalizedPath = "/") {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
