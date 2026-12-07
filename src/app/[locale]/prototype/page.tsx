import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Cluster, Container, EditorialGrid, GridItem, Prose, Section, Stack } from "@/components/layout/primitives";
import { ActionLink, Divider, MediaFrame } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProjectIndex } from "@/components/work/project-index";
import { ProjectMediaSpecimen } from "@/components/work/project-media-specimen";
import { PrototypeShell } from "@/features/portfolio-preview/shell";
import { getPreviewProjects } from "@/features/portfolio-preview/projects";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export default async function PrototypePage({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [t, n, art] = await Promise.all([
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "artDirection" }),
  ]);
  const projects = getPreviewProjects();
  const flagship = projects.find((project) => project.featureCandidate);
  if (!flagship) notFound();
  const featuredHref = localizedPath(locale, "/prototype/work/flowmerce");

  return (
    <PrototypeShell locale={locale} path="/prototype">
      <main id="main-content" tabIndex={-1}>
        <Container><div className="pda-preview-notice pda-cluster" data-gap="tight"><p className="type-caption text-secondary-text">{t("notice")}</p><a className="pda-link type-control" href={localizedPath(locale, "/prototype/signature-hero")}>{art("open")} →</a></div></Container>
        <Section className="pda-hero" aria-labelledby="hero-title">
          <Container>
            <EditorialGrid className="pda-hero-grid">
              <GridItem wide={7} medium={4}>
                <Stack gap="loose" className="pda-hero-copy">
                  <p className="type-code text-secondary-text">{t("identity")}</p>
                  <h1 id="hero-title" className="type-display-hero pda-identity-name">{profile.name}</h1>
                  <p className="type-h3">{t("focus")}</p>
                  <p className="type-lead pda-prose text-secondary-text">{t("manifesto")}</p>
                  <Cluster>
                    <ActionLink href="#work">{t("explore")}<ArrowDown aria-hidden="true" /></ActionLink>
                    <ActionLink variant="secondary" href="#contact">{t("contact")}<ArrowUpRight aria-hidden="true" /></ActionLink>
                  </Cluster>
                </Stack>
              </GridItem>
              <GridItem wide={5} medium={4}>
                <Stack gap="tight">
                  <MediaFrame caption={t("portraitCaption")} shape="xl">
                    <div className="pda-portrait-specimen">
                      <span className="type-code pda-portrait-top">PDA. / 01</span>
                      <div className="pda-portrait-center">
                        <span className="wordmark type-display-section" aria-hidden="true">PDA.</span>
                        <p className="type-small">{t("portrait")}</p>
                      </div>
                      <span className="type-code pda-portrait-bottom" aria-hidden="true">4:5 / +</span>
                    </div>
                  </MediaFrame>
                  <div className="pda-film-specimen" aria-hidden="true">
                    {["01", "02", "03"].map((frame) => <span className="type-code squircle" data-shape="sm" key={frame}>{frame} / +</span>)}
                  </div>
                  <p className="type-caption text-secondary-text">{t("film")}</p>
                </Stack>
              </GridItem>
            </EditorialGrid>
          </Container>
        </Section>

        <Section aria-labelledby="featured-title" className="pda-feature-section">
          <Container>
            <Stack gap="loose">
              <SectionHeading id="featured-title" kicker={t("featured")} title={flagship.title} description={flagship.copy[locale].summary}
                action={<ActionLink variant="secondary" href={featuredHref}>{t("caseStudy")}<ArrowUpRight aria-hidden="true" /></ActionLink>} />
              <ProjectMediaSpecimen title={flagship.title} label={t("mediaPending")} caption={t("mediaCaption")} index="01 / 05" />
              <EditorialGrid>
                <GridItem wide={7}>
                  <p className="type-lead pda-prose">{flagship.copy[locale].solution}</p>
                </GridItem>
                <GridItem wide={5}>
                  <p className="type-small text-secondary-text">{flagship.copy[locale].engineering}</p>
                </GridItem>
              </EditorialGrid>
            </Stack>
          </Container>
        </Section>

        <Section id="work" aria-labelledby="work-title">
          <Container>
            <Stack gap="loose">
              <SectionHeading id="work-title" kicker={t("workChapter")} title={t("index")} description={t("workIntro")} />
              <ProjectIndex projects={projects} locale={locale} featuredHref={featuredHref} caseLabel={t("caseStudy")} sourceLabel={t("source")} />
            </Stack>
          </Container>
        </Section>

        <Section id="about" className="pda-editorial-section" aria-labelledby="about-title">
          <Container>
            <EditorialGrid>
              <GridItem wide={6}>
                <SectionHeading id="about-title" kicker={t("aboutChapter")} title={t("aboutTitle")} />
              </GridItem>
              <GridItem wide={6}>
                <Prose><p className="type-lead">{t("aboutBody")}</p></Prose>
              </GridItem>
            </EditorialGrid>
          </Container>
        </Section>

        <Section id="contact" aria-labelledby="contact-title">
          <Container>
            <Stack gap="loose">
              <Divider />
              <SectionHeading id="contact-title" kicker={t("contactChapter")} title={t("contactTitle")} description={t("contactBody")}
                action={<ActionLink href={profile.github}>{n("github")}<ArrowUpRight aria-hidden="true" /></ActionLink>} />
            </Stack>
          </Container>
        </Section>
      </main>
    </PrototypeShell>
  );
}
