import type { Locale } from "./routing";

// Only routes that exist today. Extend the shared manifest as pages are added.
export type LocalizedPath = "/" | "/design-system" | "/prototype" | "/prototype/work/flowmerce" | "/prototype/art-direction" | "/prototype/signature-hero";

export function localizedPath(locale: Locale, path: LocalizedPath = "/") {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
