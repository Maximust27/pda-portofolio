import type { Metadata } from "next";
import Link from "next/link";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Cluster, Container, EditorialGrid, GridItem, Prose, Section, Stack } from "@/components/layout/primitives";
import { ActionLink, Divider, TextLink } from "@/components/ui/primitives";
import { ProjectMediaSpecimen } from "@/components/work/project-media-specimen";
import { PortfolioShell } from "@/features/portfolio/shell";
import { PageIntro } from "@/features/portfolio/page-intro";
import { ProjectImage } from "@/features/portfolio/media";
import { getPortfolioProject, getPortfolioProjects, getProjectMedia, isInternalReview, projectLocalePaths, projectPath } from "@/features/portfolio/content";
import { routing } from "@/i18n/routing";
import { localizedPath } from "@/i18n/paths";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!hasLocale(routing.locales, params.locale)) return [];
  return getPortfolioProjects(params.locale).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const project = getPortfolioProject(locale, slug);
  return { title: `${project.title} | PDA.`, description: project.copy[locale].summary, robots: { index: false, follow: false } };
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const project = getPortfolioProject(locale, slug);
  const [t, p, n] = await Promise.all([getTranslations({ locale, namespace: "pages" }), getTranslations({ locale, namespace: "prototype" }), getTranslations({ locale, namespace: "navigation" })]);
  const review = isInternalReview();
  const copy = project.copy[locale];
  const media = getProjectMedia(project, locale);
  const related = getPortfolioProjects(locale).filter(entry => entry.slug !== slug).slice(0, 2);
  const chapters = [
    { title: p("problem"), body: copy.problem },
    { title: p("solution"), body: copy.solution },
    ...(project.contributionConfirmed && project.role ? [{ title: t("projectRole"), body: project.role }] : review ? [{ title: p("contribution"), body: p("contributionBody") }] : []),
    { title: p("engineering"), body: copy.engineering },
    { title: p("limitations"), body: copy.limitations },
  ];

  return (
    <PortfolioShell locale={locale} path={projectPath(slug)} localePaths={projectLocalePaths(slug)}>
      <main id="main-content" tabIndex={-1}>
        <PageIntro chapter={n("work")} title={project.title} description={copy.summary}>
          <nav aria-label={t("breadcrumb")}><ol className="pda-breadcrumbs type-control"><li><Link href={localizedPath(locale)} className="pda-link">{n("home")}</Link></li><li><ChevronRight aria-hidden="true" size={14}/><Link href={localizedPath(locale, "/work")} className="pda-link">{n("work")}</Link></li><li aria-current="page"><ChevronRight aria-hidden="true" size={14}/>{project.title}</li></ol></nav>
          {review && <p className="type-caption text-secondary-text">{t("projectDraft")}</p>}
          <Cluster gap="tight">{project.stack.map(item => <span key={item} className="pda-stack-tag squircle type-code" data-shape="xs">{item}</span>)}</Cluster>
          {media[0] ? <ProjectImage media={media[0]} /> : review ? <ProjectMediaSpecimen title={project.title} label={p("mediaPending")} caption={p("mediaCaption")} index="PDA. / WORK" /> : null}
        </PageIntro>
        <Section aria-label={p("overview")}>
          <Container><EditorialGrid>
            <GridItem wide={4}><Stack>
              <h2 className="type-h3">{p("evidence")}</h2>
              <ul className="pda-evidence-list pda-stack" data-gap="tight">{project.evidence.map(item => <li key={item.path}><TextLink className="type-small" href={item.url}>{item.path}</TextLink></li>)}</ul>
              <ActionLink variant="secondary" href={project.repositoryUrl}>{p("source")}<ArrowUpRight aria-hidden="true" /></ActionLink>
            </Stack></GridItem>
            <GridItem wide={8}><Stack gap="loose">
              {chapters.map((chapter,index) => <section key={chapter.title}><Stack><Divider /><p className="type-code text-secondary-text">{String(index+1).padStart(2,"0")}</p><h2 className="type-h2">{chapter.title}</h2><Prose><p>{chapter.body}</p></Prose></Stack></section>)}
            </Stack></GridItem>
          </EditorialGrid></Container>
        </Section>
        {media.length > 1 && <Section className="pda-editorial-section" aria-labelledby="gallery-title"><Container><Stack gap="loose"><h2 id="gallery-title" className="type-display-section">{t("gallery")}</h2><EditorialGrid className="pda-case-gallery">{media.slice(1).map(asset => <GridItem wide={6} key={asset.src}><ProjectImage media={asset} /></GridItem>)}</EditorialGrid></Stack></Container></Section>}
        <Section className="pda-editorial-section" aria-labelledby="related-title"><Container><Stack gap="loose"><h2 id="related-title" className="type-display-section">{t("relatedWork")}</h2><EditorialGrid>{related.map(entry => <GridItem wide={6} key={entry.slug}><Stack gap="tight"><h3 className="type-h2">{entry.title}</h3><p className="type-small text-secondary-text">{entry.copy[locale].summary}</p><ActionLink variant="secondary" className="pda-inline-action" href={localizedPath(locale, projectPath(entry.slug))}>{t("caseStudy")}<ArrowUpRight aria-hidden="true" /></ActionLink></Stack></GridItem>)}</EditorialGrid><Cluster><ActionLink href={localizedPath(locale, "/work")}>{t("backWork")}</ActionLink><ActionLink variant="secondary" href={localizedPath(locale, "/contact")}>{n("contact")}<ArrowUpRight aria-hidden="true" /></ActionLink></Cluster></Stack></Container></Section>
      </main>
    </PortfolioShell>
  );
}
