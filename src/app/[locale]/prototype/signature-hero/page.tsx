import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { PrototypeShell } from "@/features/portfolio-preview/shell";
import { HomeExperience } from "@/features/portfolio/home/home-experience";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function PreviewPage({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return (
    <PrototypeShell locale={locale} path="/prototype/signature-hero">
      <HomeExperience locale={locale} preview />
    </PrototypeShell>
  );
}
