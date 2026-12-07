import { ArrowUpRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Container, EditorialGrid, GridItem, Stack, Cluster, Prose, Section } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { ContactForm, type ContactLabels } from "@/components/contact/contact-form";
import { PrototypeShell } from "@/features/portfolio-preview/shell";
import { getPreviewProjects } from "@/features/portfolio-preview/projects";
import { SpatialScene } from "@/features/portfolio-preview/spatial-scene";
import { ScrollProjectStack } from "@/features/portfolio-preview/scroll-project-stack";
import { FullWidthRibbon } from "@/features/portfolio-preview/full-width-ribbon";
import { MotionRuntime } from "@/features/portfolio-preview/motion-runtime";
import { SignatureHero } from "@/features/portfolio-preview/signature-hero";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export async function ArtDirectionExperience({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [t, p, n, c, hero] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "contactForm" }),
    getTranslations({ locale, namespace: "signatureHero" }),
  ]);
  const contactLabels: ContactLabels = {
    title: c("title"),
    name: c("name"),
    email: c("email"),
    message: c("message"),
    namePlaceholder: c("namePlaceholder"),
    emailPlaceholder: c("emailPlaceholder"),
    messagePlaceholder: c("messagePlaceholder"),
    send: c("send"),
    sending: c("sending"),
    accepted: c("accepted"),
    failed: c("failed"),
    invalid: c("invalid"),
    privacy: c("privacy"),
    providerDetails: c("providerDetails"),
    verification: c("verification"),
    directEmail: c("directEmail")
  };
  const projects = getPreviewProjects();
  const featured = projects.find((project) => project.featureCandidate);
  if (!featured) notFound();
  const caseHref = localizedPath(locale, "/prototype/work/flowmerce");
  const entries = projects.map((project) => ({
    slug: project.slug, title: project.title, summary: project.copy[locale].summary,
    stack: project.stack.slice(1, 3).join(" / "),
    href: project.featureCandidate ? caseHref : project.repositoryUrl,
    action: project.featureCandidate ? p("caseStudy") : p("source"),
  }));

  const notice = (
    <Container>
      <div className="pda-art-notice">
        <p className="type-caption text-secondary-text">{hero("notice")}</p>
      </div>
    </Container>
  );

  return (
    <PrototypeShell locale={locale} path="/prototype/signature-hero">
      <MotionRuntime />
      <main id="main-content" tabIndex={-1} className="pda-art-direction">
        <SignatureHero notice={notice} projects={projects.map(({ slug, title }) => ({ slug, title }))} labels={{
          chapter: t("chapter"), role: t("role"), focus: t("focus"),
          portrait: hero("portrait"), film: hero("film"), media: hero("media"),
          scroll: hero("scroll"), explore: p("explore"), contact: p("contact"),
        }} />
        <Section id="manifesto" className="pda-art-manifesto" aria-labelledby="art-manifesto-title">
          <Container>
            <p className="type-code text-secondary-text">{t("manifestoChapter")}</p>
            <SpatialScene className="pda-art-manifesto-scene">
              <div className="pda-art-manifesto-ghost wordmark" aria-hidden="true">PDA.</div>
              <div className="pda-art-manifesto-inner"><span className="pda-art-rule" aria-hidden="true" /><Stack gap="loose"><h2 id="art-manifesto-title" className="type-display-section">{p("manifesto")}</h2><p className="type-lead">{t("approach")}</p></Stack><span className="pda-art-rule" aria-hidden="true" /></div>
            </SpatialScene>
          </Container>
        </Section>
        <Section className="pda-art-feature" aria-labelledby="art-feature-title">
          <Container>
            <p className="type-code text-secondary-text">{t("feature")} / 01</p>
            <SpatialScene className="pda-art-feature-track" track>
              <div className="pda-art-feature-scene" data-scene-stage>
              <div className="pda-art-feature-back" aria-hidden="true"><span className="wordmark">01.</span><div className="pda-art-feature-aperture" /></div>
              <div className="pda-art-feature-panels" aria-hidden="true">
                {[t("inventory"), t("pos"), t("finance")].map((label, i) => (
                  <div className="pda-art-feature-panel squircle" data-shape="sm" data-panel={i + 1} key={label}><span className="type-code">FLOWMERCE / 0{i + 1}</span><span className="pda-art-frame-lines" /><span className="type-h3">{label}</span></div>
                ))}
              </div>
              <div className="pda-art-feature-title"><h2 id="art-feature-title" className="type-display-hero">{featured.title}</h2></div>
              <div className="pda-art-feature-meter" aria-hidden="true"><span /><span /><span /></div>
              </div>
            </SpatialScene>
            <p className="type-caption text-secondary-text pda-art-caption">{t("placeholder")}</p>
            <EditorialGrid className="pda-art-feature-info">
              <GridItem wide={7}><p className="type-lead pda-prose">{featured.copy[locale].solution}</p></GridItem>
              <GridItem wide={5}><Stack><p className="type-small text-secondary-text">{featured.copy[locale].engineering}</p><Cluster><ActionLink href={caseHref} variant="secondary">{p("caseStudy")}<ArrowUpRight aria-hidden="true" /></ActionLink><a className="pda-link type-control" href={featured.repositoryUrl}>{p("source")}</a></Cluster></Stack></GridItem>
            </EditorialGrid>
          </Container>
        </Section>
        <Section id="work" className="pda-art-work" aria-labelledby="art-work-title">
          <Container><Stack gap="loose"><p className="type-code text-secondary-text">{t("work")}</p><h2 id="art-work-title" className="type-display-section">{t("index")}</h2><p className="type-caption text-secondary-text">{t("workNote")}</p><ScrollProjectStack entries={entries} previewLabel={t("preview")} /></Stack></Container>
        </Section>
        <FullWidthRibbon text={t("ribbon")} pauseLabel={t("pauseRibbon")} resumeLabel={t("resumeRibbon")} />
        <Section id="about" className="pda-art-about" aria-labelledby="art-about-title">
          <Container><EditorialGrid className="pda-art-about-grid"><GridItem wide={6}><Stack gap="loose"><p className="type-code text-secondary-text">{t("about")}</p><h2 id="art-about-title" className="type-display-section">{t("aboutTitle")}</h2><Prose><p className="type-lead">{p("aboutBody")}</p></Prose></Stack></GridItem><GridItem wide={6}><div className="pda-art-about-specimen" aria-hidden="true"><span className="wordmark">PDA.</span><span className="type-code">{t("focus")} / 01—05</span></div></GridItem></EditorialGrid></Container>
        </Section>
        <Section id="contact" className="pda-art-contact" aria-labelledby="art-contact-title" data-footer-stage>
          <Container>
            <EditorialGrid className="pda-art-contact-grid">
              <GridItem wide={6}>
                <Stack gap="loose">
                  <p className="type-code text-secondary-text">{t("contact")}</p>
                  <h2 id="art-contact-title" className="type-display-section">{t("contactTitle")}</h2>
                  <p className="type-lead pda-prose text-secondary-text">{c("intro")}</p>
                  <Cluster><ActionLink variant="secondary" href="https://github.com/Maximust27">{n("github")}<ArrowUpRight aria-hidden="true" /></ActionLink></Cluster>
                </Stack>
              </GridItem>
              <GridItem wide={6}><ContactForm labels={contactLabels} /></GridItem>
            </EditorialGrid>
          </Container>
        </Section>
      </main>
    </PrototypeShell>
  );
}
