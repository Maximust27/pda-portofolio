import { defineRouting } from "next-intl/routing";
import { defaultLocale, localeCodes } from "./locales";

export type { Locale } from "./locales";
export { localeNames } from "./locales";

export const routing = defineRouting({
  locales: localeCodes,
  defaultLocale,
  localePrefix: "always",
  localeDetection: false,
  localeCookie: false,
});
