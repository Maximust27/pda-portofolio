import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { PortfolioShell } from "@/features/portfolio/shell";
import { HomeExperience } from "@/features/portfolio/home/home-experience";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return (
    <PortfolioShell locale={locale} path="/" overlay>
      <HomeExperience locale={locale} />
    </PortfolioShell>
  );
}
