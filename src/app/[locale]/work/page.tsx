import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Cluster, Container, EditorialGrid, GridItem, Section, Stack } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { ProjectMediaSpecimen } from "@/components/work/project-media-specimen";
import { PortfolioShell } from "@/features/portfolio/shell";
import { PageIntro } from "@/features/portfolio/page-intro";
import { ProjectImage } from "@/features/portfolio/media";
import { getPortfolioProjects, getProjectMedia, isInternalReview, projectPath, workLocalePaths } from "@/features/portfolio/content";
import { routing } from "@/i18n/routing";
import { localizedPath } from "@/i18n/paths";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  if (!getPortfolioProjects(locale).length) notFound();
  const t = await getTranslations({ locale, namespace: "pages" });
  return { title: `${t("workTitle")} | PDA.`, description: t("workIntro"), robots: { index: false, follow: false } };
}

export default async function WorkPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const projects = getPortfolioProjects(locale);
  if (!projects.length) notFound();
  const [t, p, n] = await Promise.all([getTranslations({ locale, namespace: "pages" }), getTranslations({ locale, namespace: "prototype" }), getTranslations({ locale, namespace: "navigation" })]);
  const review = isInternalReview();
  return (
    <PortfolioShell locale={locale} path="/work" localePaths={workLocalePaths()}>
      <main id="main-content" tabIndex={-1}>
        <PageIntro chapter={n("work")} title={t("workTitle")} description={t("workIntro")}>
          {review && <p className="type-caption text-secondary-text">{t("workDraft")}</p>}
        </PageIntro>
        <Section aria-label={t("workTitle")}>
          <Container>
            <ol className="pda-work-list">
              {projects.map((project, index) => {
                const media = getProjectMedia(project, locale)[0];
                return <li className="pda-work-item" key={project.slug}>
                  <EditorialGrid>
                    <GridItem wide={6}>{media ? <ProjectImage media={media} /> : review ? <ProjectMediaSpecimen title={project.title} label={p("mediaPending")} caption={p("mediaCaption")} index={String(index+1).padStart(2,"0")} /> : null}</GridItem>
                    <GridItem wide={6}><Stack gap="loose">
                      <p className="type-code text-secondary-text">{String(index+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</p>
                      <h2 className="type-display-section">{project.title}</h2>
                      <p className="type-lead">{project.copy[locale].summary}</p>
                      {project.contributionConfirmed && project.role && <p className="type-small">{t("projectRole")}: {project.role}</p>}
                      <Cluster gap="tight">{project.stack.map(item => <span key={item} className="pda-stack-tag squircle type-code" data-shape="xs">{item}</span>)}</Cluster>
                      <ActionLink variant="secondary" className="pda-inline-action" href={localizedPath(locale, projectPath(project.slug))}>{t("caseStudy")}<ArrowUpRight aria-hidden="true" /></ActionLink>
                    </Stack></GridItem>
                  </EditorialGrid>
                </li>;
              })}
            </ol>
          </Container>
        </Section>
      </main>
    </PortfolioShell>
  );
}
