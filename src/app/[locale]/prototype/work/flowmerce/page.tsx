import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Cluster, Container, EditorialGrid, GridItem, Prose, Section, Stack } from "@/components/layout/primitives";
import { ActionLink, Divider, TextLink } from "@/components/ui/primitives";
import { ProjectMediaSpecimen } from "@/components/work/project-media-specimen";
import { PrototypeShell } from "@/features/portfolio-preview/shell";
import { getPreviewProject } from "@/features/portfolio-preview/projects";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export default async function FlowmercePrototype({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "prototype" });
  const project = getPreviewProject("flowmerce");
  const copy = project.copy[locale];
  const chapters = [
    { title: t("problem"), body: copy.problem },
    { title: t("solution"), body: copy.solution },
    { title: t("engineering"), body: copy.engineering },
    { title: t("contribution"), body: t("contributionBody") },
    { title: t("limitations"), body: copy.limitations },
  ];
  return (
    <PrototypeShell locale={locale} path="/prototype/work/flowmerce">
      <main id="main-content" tabIndex={-1}>
        <Container><p className="pda-preview-notice type-caption text-secondary-text">{t("notice")}</p></Container>
        <Section className="pda-hero" aria-labelledby="case-title">
          <Container>
            <Stack gap="loose">
              <ActionLink className="pda-inline-action" variant="secondary" href={`${localizedPath(locale, "/prototype")}#work`}><ArrowLeft aria-hidden="true" />{t("back")}</ActionLink>
              <p className="type-code text-secondary-text">{t("caseNotice")} / 01</p>
              <h1 id="case-title" className="type-display-hero">{project.title}</h1>
              <p className="type-lead pda-prose">{copy.summary}</p>
              <Cluster gap="tight">
                {project.stack.map((item) => <span key={item} className="pda-stack-tag squircle type-code" data-shape="xs">{item}</span>)}
              </Cluster>
              <ProjectMediaSpecimen title={project.title} label={t("mediaPending")} caption={t("mediaCaption")} index="01 / 05" />
            </Stack>
          </Container>
        </Section>
        <Section aria-label={t("overview")} className="pda-editorial-section">
          <Container>
            <EditorialGrid>
              <GridItem wide={4}>
                <Stack>
                  <h2 className="type-h3">{t("evidence")}</h2>
                  <ul className="pda-evidence-list pda-stack" data-gap="tight">
                    {project.evidence.map((item) => <li key={item.path}><TextLink className="type-small" href={item.url}>{item.path}</TextLink></li>)}
                  </ul>
                  <ActionLink variant="secondary" href={project.repositoryUrl}>{t("source")}<ArrowUpRight aria-hidden="true" /></ActionLink>
                </Stack>
              </GridItem>
              <GridItem wide={8}>
                <Stack gap="loose">
                  {chapters.map((chapter, index) => (
                    <section key={chapter.title}>
                      <Stack>
                        <Divider />
                        <p className="type-code text-secondary-text">{String(index + 1).padStart(2, "0")}</p>
                        <h2 className="type-h2">{chapter.title}</h2>
                        <Prose><p>{chapter.body}</p></Prose>
                      </Stack>
                    </section>
                  ))}
                </Stack>
              </GridItem>
            </EditorialGrid>
          </Container>
        </Section>
      </main>
    </PrototypeShell>
  );
}
