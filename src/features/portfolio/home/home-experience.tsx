import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/layout/primitives";
import { SiteShell } from "@/components/navigation/site-shell";
import { profile } from "@/content/profile";
import { canViewCareer } from "@/content/career";
import { ContactSection } from "../contact";
import { getHomeProjects, getProjectMedia, getPortrait, isInternalReview } from "../content";
import { MotionRuntime } from "../motion/motion-runtime";
import { FullWidthRibbon } from "./full-width-ribbon";
import { SignatureHero } from "./signature-hero";
import { ManifestoSection } from "./manifesto-section";
import { FeaturedSection } from "./featured-section";
import { SelectedWorkSection } from "./selected-work-section";
import { AboutSection } from "./about-section";
import { ExperienceSection } from "./experience-section";

// One document per locale. Derive navigation and section visibility together.
export async function HomeExperience({ locale }: { locale: Locale }) {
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
  const entries = projects.map(project => ({ project, media: getProjectMedia(project, locale) }));
  const hasCareer = canViewCareer(locale);
  const hasWork = entries.length > 0;
  const notice = review ? (
    <Container><p className="pda-art-notice type-caption text-secondary-text">{pages("reviewNotice")}</p></Container>
  ) : null;

  return (
    <SiteShell locale={locale} hasWork={hasWork} hasCareer={hasCareer}>
      <MotionRuntime />
      <main id="main-content" tabIndex={-1} className="pda-art-direction">
        <SignatureHero name={profile.name} notice={notice} portrait={portrait} portraitMask={profile.portrait?.heroMask}
          links={{ github: profile.github, linkedin: profile.linkedin }}
          projects={entries.map(({ project, media }) => ({ slug: project.slug, title: project.title, image: media[0] }))}
          labels={{
            chapter: t("chapter"), role: t("role"), focus: t("focus"), intro: hero("intro"), github: n("github"),
            portrait: review && !portrait ? hero("portrait") : undefined,
            film: hasWork ? pages("engineeringFilm") : undefined,
            media: review && entries.some(entry => !entry.media.length) ? hero("media") : undefined,
            scroll: hero("scroll"), explore: p("explore"), contact: p("contact"),
          }} />
        <ManifestoSection locale={locale} />
        {featured && <FeaturedSection locale={locale} featured={featured} review={review} />}
        <SelectedWorkSection locale={locale} entries={entries} review={review} />
        <FullWidthRibbon text={t("ribbon")} pauseLabel={t("pauseRibbon")} resumeLabel={t("resumeRibbon")} />
        <AboutSection locale={locale} portrait={portrait} portraitMask={profile.portrait?.heroMask}
          artwork={entries.flatMap(entry => entry.media.slice(0, 1)).slice(0, 2)} hasCareer={hasCareer} />
        {hasCareer && <ExperienceSection locale={locale} />}
        <ContactSection locale={locale} />
      </main>
    </SiteShell>
  );
}
