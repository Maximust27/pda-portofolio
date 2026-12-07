import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Cluster, Container, EditorialGrid, GridItem, Prose, Section, Stack } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { PortfolioShell } from "@/features/portfolio/shell";
import { PageIntro } from "@/features/portfolio/page-intro";
import { Capabilities } from "@/features/portfolio/capabilities";
import { getPortfolioProjects, getPortrait, isInternalReview } from "@/features/portfolio/content";
import { ProjectImage } from "@/features/portfolio/media";
import { profile } from "@/content/profile";
import { canViewCareer } from "@/content/career";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "pages" });
  return { title: `${t("aboutTitle")} | PDA.`, description: t("aboutIntro"), robots: { index: false, follow: false } };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [t, p, n, art] = await Promise.all([getTranslations({ locale, namespace: "pages" }), getTranslations({ locale, namespace: "prototype" }), getTranslations({ locale, namespace: "navigation" }), getTranslations({ locale, namespace: "artDirection" })]);
  const projects = getPortfolioProjects(locale);
  const portrait = getPortrait(locale);
  return (
    <PortfolioShell locale={locale} path="/about">
      <main id="main-content" tabIndex={-1}>
        <PageIntro chapter={n("about")} title={t("aboutTitle")} description={t("aboutIntro")} />
        <Section aria-labelledby="about-name"><Container><EditorialGrid className="pda-art-about-grid">
          <GridItem wide={6}><Stack gap="loose">
            <p className="type-code text-secondary-text">{art("role")} / {art("focus")}</p>
            <h2 id="about-name" className="type-display-section">{profile.name}</h2>
            <Prose><p className="type-lead">{t("aboutBody")}</p></Prose>
            <Cluster>{projects.length > 0 && <ActionLink href={localizedPath(locale, "/work")}>{n("work")}<ArrowUpRight aria-hidden="true" /></ActionLink>}<ActionLink variant="secondary" href={profile.github}>{n("github")}<ArrowUpRight aria-hidden="true" /></ActionLink><ActionLink variant="secondary" href={profile.linkedin}>LinkedIn<ArrowUpRight aria-hidden="true" /></ActionLink>{canViewCareer(locale) && <ActionLink variant="secondary" href={localizedPath(locale, "/experience")}>{n("experience")}<ArrowUpRight aria-hidden="true" /></ActionLink>}</Cluster>
          </Stack></GridItem>
          <GridItem wide={6}>{portrait ? <ProjectImage media={portrait}/> : <div className="pda-about-brand squircle" data-shape="lg" aria-hidden="true"><span className="wordmark">PDA.</span></div>}</GridItem>
        </EditorialGrid></Container></Section>
        <Section className="pda-art-manifesto" aria-labelledby="about-approach"><Container><Stack gap="loose"><h2 id="about-approach" className="type-display-section">{t("approachTitle")}</h2><p className="type-lead pda-prose">{p("manifesto")}</p><p className="type-body pda-prose">{art("approach")}</p></Stack></Container></Section>
        {isInternalReview() && projects.length > 0 && <Container><p className="pda-preview-notice type-caption text-secondary-text">{t("workDraft")}</p></Container>}
        <Capabilities locale={locale} projects={projects} />
        <Section className="pda-editorial-section"><Container><ActionLink href={localizedPath(locale, "/contact")}>{n("contact")}<ArrowUpRight aria-hidden="true" /></ActionLink></Container></Section>
      </main>
    </PortfolioShell>
  );
}
