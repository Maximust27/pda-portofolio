import { hasLocale } from "next-intl";
import { notFound, redirect } from "next/navigation";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

// Compatibility for old internal preview bookmarks. Hero A is retired.
export default async function RetiredHeroPreview({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  redirect(localizedPath(locale, "/prototype/signature-hero"));
}
