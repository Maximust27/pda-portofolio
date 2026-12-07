import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container, EditorialGrid, GridItem, Section, Stack } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { canViewCareer, careerEntries } from "@/content/career";
import { PortfolioShell } from "@/features/portfolio/shell";
import { PageIntro } from "@/features/portfolio/page-intro";
import { routing, type Locale } from "@/i18n/routing";
import { localizedPath, type LocalizedPath } from "@/i18n/paths";

type Props = { params: Promise<{ locale: string }> };
const groups = ["work", "education", "organization", "certification", "competition"] as const;

function formatMonth(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale) || !canViewCareer(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "career" });
  return { title: `${t("title")} | PDA.`, description: t("intro"), robots: { index: false, follow: false } };
}

export default async function ExperiencePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale) || !canViewCareer(locale)) notFound();
  const [t, n] = await Promise.all([getTranslations({ locale, namespace: "career" }), getTranslations({ locale, namespace: "navigation" })]);
  const localePaths = Object.fromEntries(routing.locales.map(target => [target, canViewCareer(target) ? "/experience" : "/about"])) as Record<Locale, LocalizedPath>;
  return (
    <PortfolioShell locale={locale} path="/experience" localePaths={localePaths}>
      <main id="main-content" tabIndex={-1}>
        <PageIntro chapter={n("experience")} title={t("title")} description={t("intro")}>
          {process.env.NODE_ENV === "development" && <p className="type-caption text-secondary-text">{t("review")}</p>}
        </PageIntro>
        {groups.map(group => (
          <Section key={group} className="pda-editorial-section" aria-labelledby={`career-${group}`}>
            <Container><EditorialGrid>
              <GridItem wide={4}><h2 id={`career-${group}`} className="type-display-section">{t(group)}</h2></GridItem>
              <GridItem wide={8}>
                <ul className="pda-capability-list">
                  {careerEntries.filter(entry => entry.group === group).map(entry => (
                    <li key={entry.id}><Stack gap="tight">
                      <p className="type-code text-secondary-text">{entry.to ? `${formatMonth(entry.from, locale)} — ${formatMonth(entry.to, locale)}` : group === "work" || group === "education" || group === "organization" ? t("since", { date: formatMonth(entry.from, locale) }) : formatMonth(entry.from, locale)}</p>
                      <h3 className="type-h2">{entry.role[locale]}</h3>
                      <p className="type-body text-secondary-text">{entry.organization}</p>
                      {entry.description && <p className="type-body pda-prose">{entry.description[locale]}</p>}
                    </Stack></li>
                  ))}
                </ul>
              </GridItem>
            </EditorialGrid></Container>
          </Section>
        ))}
        <Section className="pda-editorial-section"><Container><ActionLink href={localizedPath(locale, "/contact")}>{n("contact")}<ArrowUpRight aria-hidden="true" /></ActionLink></Container></Section>
      </main>
    </PortfolioShell>
  );
}
