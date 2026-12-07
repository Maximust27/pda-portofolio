export const localeCodes = ["en", "id", "de", "ja"] as const;
export type Locale = (typeof localeCodes)[number];
export const defaultLocale: Locale = "en";

export const localeNames = {
  en: "English",
  id: "Bahasa Indonesia",
  de: "Deutsch",
  ja: "日本語",
} as const satisfies Record<Locale, string>;
