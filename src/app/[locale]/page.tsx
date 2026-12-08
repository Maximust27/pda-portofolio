import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { profile } from "@/content/profile";
import { pageUrl, serializeJsonLd, siteOrigin } from "@/lib/site";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { HomeExperience } from "@/features/portfolio/home/home-experience";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "metadata" });
  const url = pageUrl(locale);
  const person = {
    "@type": "Person", name: profile.name, jobTitle: "Software Engineer",
    sameAs: [profile.github, profile.linkedin],
    ...(siteOrigin ? { "@id": `${siteOrigin}/en#person`, url: pageUrl("en") } : {}),
    ...(siteOrigin && profile.portrait?.publicationApproved ? { image: new URL(profile.portrait.src, siteOrigin).href } : {}),
  };
  const schema = {
    "@context": "https://schema.org", "@type": "ProfilePage", name: t("title"), description: t("description"),
    inLanguage: locale, ...(url ? { url } : {}), mainEntity: person,
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} /><HomeExperience locale={locale} /></>;
}
