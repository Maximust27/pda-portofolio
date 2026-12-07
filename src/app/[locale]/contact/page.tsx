import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PortfolioShell } from "@/features/portfolio/shell";
import { ContactSection } from "@/features/portfolio/contact";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [t, c] = await Promise.all([getTranslations({ locale, namespace: "pages" }), getTranslations({ locale, namespace: "contactForm" })]);
  return { title: `${t("contactTitle")} | PDA.`, description: c("intro"), robots: { index: false, follow: false } };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return <PortfolioShell locale={locale} path="/contact"><main id="main-content" tabIndex={-1}><ContactSection locale={locale} page /></main></PortfolioShell>;
}
