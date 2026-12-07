import { ArrowUpRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Container, EditorialGrid, GridItem, Stack, Cluster, Prose, Section } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import Image from "next/image";
import { PortfolioShell } from "@/features/portfolio/shell";
import { ContactSection } from "@/features/portfolio/contact";
import { ProjectImage } from "@/features/portfolio/media";
import { getHomeProjects, getProjectMedia, getPortrait, isInternalReview, projectPath } from "@/features/portfolio/content";
import { PrototypeShell } from "@/features/portfolio-preview/shell";
import { SpatialScene } from "@/features/portfolio-preview/spatial-scene";
import { ScrollProjectStack } from "@/features/portfolio-preview/scroll-project-stack";
import { FullWidthRibbon } from "@/features/portfolio-preview/full-width-ribbon";
import { MotionRuntime } from "@/features/portfolio-preview/motion-runtime";
import { SignatureHero } from "@/features/portfolio-preview/signature-hero";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export async function ArtDirectionExperience({ params, preview = true }: { params: Promise<{ locale: string }>; preview?: boolean }) {
  if (preview && !isInternalReview()) notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [t, p, n, hero, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "signatureHero" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const review = isInternalReview();
  const projects = getHomeProjects(locale);
  const featured = projects.find((project) => review ? project.featureCandidate : project.featured);
  const caseHref = featured ? localizedPath(locale, projectPath(featured.slug)) : undefined;
  const featuredMedia = featured ? getProjectMedia(featured, locale) : [];
  const portrait = getPortrait(locale);
  const entries = projects.map((project) => ({
    slug: project.slug, title: project.title, summary: project.copy[locale].summary,
    problem: project.copy[locale].problem, solution: project.copy[locale].solution,
    stack: project.stack,
    href: localizedPath(locale, projectPath(project.slug)), action: pages("caseStudy"),
    image: getProjectMedia(project, locale)[0],
  }));

  const notice = review ? (
    <Container>
      <div className="pda-art-notice">
        <p className="type-caption text-secondary-text">{pages("reviewNotice")}</p>
        {!preview && <a className="pda-link type-control" href={localizedPath(locale, "/design-system")}>{pages("designSystem")} ↗</a>}
      </div>
    </Container>
  ) : null;
  const Shell = preview ? PrototypeShell : PortfolioShell;

  return (
    <Shell locale={locale} path={preview ? "/prototype/signature-hero" : "/"} {...(!preview ? { overlay: true } : {})}>
      <MotionRuntime />
      <main id="main-content" tabIndex={-1} className="pda-art-direction">
        <SignatureHero notice={notice} portrait={portrait} projects={entries.map(({ slug, title, image }) => ({ slug, title, image }))} workHref={projects.length ? "#work" : undefined} labels={{
          chapter: t("chapter"), role: t("role"), focus: t("focus"),
          portrait: review && !portrait ? hero("portrait") : undefined, film: projects.length ? (review ? hero("film") : pages("engineeringFilm")) : undefined, media: review ? hero("media") : undefined,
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
        {featured && caseHref && <Section className="pda-art-feature" aria-labelledby="art-feature-title">
          <Container>
            <p className="type-code text-secondary-text">{t("feature")} / 01</p>
            {review || featuredMedia.length >= 3 ? <SpatialScene className="pda-art-feature-track" track>
              <div className="pda-art-feature-scene" data-scene-stage>
              <div className="pda-art-feature-back" aria-hidden="true"><span className="wordmark">01.</span><div className="pda-art-feature-aperture" /></div>
              <div className="pda-art-feature-panels" aria-hidden="true">
                {(featuredMedia.length >= 3 ? featuredMedia.slice(0, 3).map((media) => ({ label: media.caption, media })) : [t("inventory"), t("pos"), t("finance")].map((label) => ({ label, media: undefined }))).map(({ label, media }, i) => (
                  <div className="pda-art-feature-panel squircle" data-shape="sm" data-panel={i + 1} key={i}><span className="type-code">{featured.title} / 0{i + 1}</span>{media ? <Image className="pda-feature-image" src={media.src} alt="" width={media.width} height={media.height} sizes="(max-width: 767px) 50vw, 360px" /> : <span className="pda-art-frame-lines" />}<span className={media ? "type-small" : "type-h3"}>{label}</span></div>
                ))}
              </div>
              <div className="pda-art-feature-title"><h2 id="art-feature-title" className="type-display-hero">{featured.title}</h2></div>
              <div className="pda-art-feature-meter" aria-hidden="true"><span /><span /><span /></div>
              </div>
            </SpatialScene> : <Stack><h2 id="art-feature-title" className="type-display-section">{featured.title}</h2>{featuredMedia[0] && <ProjectImage media={featuredMedia[0]} />}</Stack>}
            {review && featuredMedia.length < 3 && <p className="type-caption text-secondary-text pda-art-caption">{t("placeholder")}</p>}
            <EditorialGrid className="pda-art-feature-info">
              <GridItem wide={7}><p className="type-lead pda-prose">{featured.copy[locale].solution}</p></GridItem>
              <GridItem wide={5}><Stack><p className="type-small text-secondary-text">{featured.copy[locale].engineering}</p><Cluster><ActionLink href={caseHref} variant="secondary">{pages("caseStudy")}<ArrowUpRight aria-hidden="true" /></ActionLink><a className="pda-link type-control" href={featured.repositoryUrl}>{p("source")}</a></Cluster></Stack></GridItem>
            </EditorialGrid>
          </Container>
        </Section>}
        {entries.length > 0 && <Section id="work" className="pda-art-work" aria-labelledby="art-work-title">
          <Container><Stack gap="loose"><p className="type-code text-secondary-text">{t("work")}</p><h2 id="art-work-title" className="type-display-section">{review ? t("index") : pages("workTitle")}</h2><p className="type-caption text-secondary-text">{pages("scrollNote")}</p><ScrollProjectStack entries={entries} labels={{ problem: p("problem"), solution: p("solution"), stack: p("stack") }} previewLabel={review ? t("preview") : undefined} /><ActionLink variant="secondary" className="pda-inline-action" href={localizedPath(locale, "/work")}>{pages("allWork")}<ArrowUpRight aria-hidden="true" /></ActionLink></Stack></Container>
        </Section>}
        <FullWidthRibbon text={t("ribbon")} pauseLabel={t("pauseRibbon")} resumeLabel={t("resumeRibbon")} />
        <Section id="about" className="pda-art-about" aria-labelledby="art-about-title">
          <Container><EditorialGrid className="pda-art-about-grid"><GridItem wide={6}><Stack gap="loose"><p className="type-code text-secondary-text">{t("about")}</p><h2 id="art-about-title" className="type-display-section">{t("aboutTitle")}</h2><Prose><p className="type-lead">{pages("aboutBody")}</p></Prose><ActionLink variant="secondary" className="pda-inline-action" href={localizedPath(locale, "/about")}>{n("about")}<ArrowUpRight aria-hidden="true" /></ActionLink></Stack></GridItem><GridItem wide={6}><div className="pda-art-about-specimen" aria-hidden="true"><span className="wordmark">PDA.</span><span className="type-code">{t("focus")}{projects.length ? ` / 01—${String(projects.length).padStart(2, "0")}` : ""}</span></div></GridItem></EditorialGrid></Container>
        </Section>
        <ContactSection locale={locale} />
      </main>
    </Shell>
  );
}
