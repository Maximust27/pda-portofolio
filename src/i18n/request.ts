import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { routing, type Locale } from "./routing";
import type en from "../../messages/en.json";

const dictionaries = {
  en: () => import("../../messages/en.json"),
  id: () => import("../../messages/id.json"),
  de: () => import("../../messages/de.json"),
  ja: () => import("../../messages/ja.json"),
} satisfies Record<Locale, () => Promise<{ default: typeof en }>>;

export default getRequestConfig(async ({ locale }) => {
  // Next.js 16.3+ exposes root route params without a request header or proxy.
  const requested = locale ?? await rootParams.locale();
  if (!hasLocale(routing.locales, requested)) notFound();

  return {
    locale: requested,
    messages: (await dictionaries[requested]()).default,
    // A deterministic default for server/client date formatting. Actual dates
    // should specify the relevant timezone when their meaning depends on it.
    timeZone: "UTC",
  };
});
