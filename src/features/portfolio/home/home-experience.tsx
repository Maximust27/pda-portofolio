import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/layout/primitives";
import { profile } from "@/content/profile";
import { localizedPath } from "@/i18n/paths";
import { ContactSection } from "../contact";
import { getHomeProjects, getProjectMedia, getPortrait, isInternalReview, projectPath } from "../content";
import { MotionRuntime } from "../motion/motion-runtime";
import { FullWidthRibbon } from "./full-width-ribbon";
import { SignatureHero } from "./signature-hero";
import { ManifestoSection } from "./manifesto-section";
import { FeaturedSection } from "./featured-section";
import { SelectedWorkSection } from "./selected-work-section";
import { AboutSection } from "./about-section";

// One composition for the real homepage and the development-only review.
export async function HomeExperience({ locale, preview = false }: { locale: Locale; preview?: boolean }) {
  const [t, p, hero, pages, n] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "signatureHero" }),
    getTranslations({ locale, namespace: "pages" }),
    getTranslations({ locale, namespace: "navigation" }),
  ]);
  const review = isInternalReview();
  const projects = getHomeProjects(locale);
  const featured = projects.find(project => review ? project.featureCandidate : project.featured);
  const portrait = getPortrait(locale);
  const entries = projects.map(project => ({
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

  return (
    <>
      <MotionRuntime />
      <main id="main-content" tabIndex={-1} className="pda-art-direction">
        <SignatureHero name={profile.name} notice={notice} portrait={portrait} portraitMask={profile.portrait?.heroMask} links={{ github: profile.github, linkedin: profile.linkedin }} projects={entries.map(({ slug, title, image }) => ({ slug, title, image }))} workHref={projects.length ? "#work" : undefined} labels={{
          chapter: t("chapter"), role: t("role"), focus: t("focus"), intro: hero("intro"), github: n("github"),
          portrait: review && !portrait ? hero("portrait") : undefined, film: projects.length ? pages("engineeringFilm") : undefined, media: review && entries.some(entry => !entry.image) ? hero("media") : undefined,
          scroll: hero("scroll"), explore: p("explore"), contact: p("contact"),
        }} />
        <ManifestoSection locale={locale} />
        {featured && <FeaturedSection locale={locale} featured={featured} review={review} />}
        <SelectedWorkSection locale={locale} entries={entries} review={review} />
        <FullWidthRibbon text={t("ribbon")} pauseLabel={t("pauseRibbon")} resumeLabel={t("resumeRibbon")} />
        <AboutSection locale={locale} portrait={portrait} portraitMask={profile.portrait?.heroMask} artwork={entries.flatMap(entry => entry.image ? [entry.image] : []).slice(0, 2)} />
        <ContactSection locale={locale} />
      </main>
    </>
  );
}
