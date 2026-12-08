import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { EntrySplash } from "@/components/navigation/entry-splash";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { routing } from "@/i18n/routing";
import { isIndexable, languageAlternates, openGraphLocales, pageUrl, siteOrigin, verificationToken } from "@/lib/site";
import { profile } from "@/content/profile";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-latin-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-latin-mono",
  subsets: ["latin"],
  display: "swap",
});
const japanese = Noto_Sans_JP({
  variable: "--font-jp",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type LocaleParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");
  const url = pageUrl(locale);
  const portrait = profile.portrait?.publicationApproved ? profile.portrait : null;
  const images = siteOrigin && portrait ? [{
    url: new URL(portrait.src, siteOrigin).href, width: portrait.width, height: portrait.height, alt: portrait.alt[locale],
  }] : undefined;
  const google = isIndexable ? verificationToken(process.env.GOOGLE_SITE_VERIFICATION) : undefined;
  const bing = isIndexable ? verificationToken(process.env.BING_SITE_VERIFICATION) : undefined;
  return {
    title, description,
    ...(google || bing ? { verification: { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) } } : {}),
    ...(siteOrigin ? { metadataBase: new URL(siteOrigin), alternates: { canonical: url, languages: languageAlternates() } } : {}),
    robots: { index: isIndexable, follow: isIndexable },
    openGraph: {
      type: "website", title, description, siteName: "PDA.",
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales.filter(target => target !== locale).map(target => openGraphLocales[target]),
      ...(url ? { url } : {}), ...(images ? { images } : {}),
    },
    twitter: { card: "summary", title, description, ...(images ? { images } : {}) },
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${japanese.variable} antialiased`}
    >
      <body><ThemeProvider><EntrySplash />{children}</ThemeProvider></body>
    </html>
  );
}
