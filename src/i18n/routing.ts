import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "id", "de", "ja"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: false,
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];

export const localeNames = {
  en: "English",
  id: "Bahasa Indonesia",
  de: "Deutsch",
  ja: "日本語",
} as const satisfies Record<Locale, string>;
