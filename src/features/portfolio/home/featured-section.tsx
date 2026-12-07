import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Stack, Cluster, EditorialGrid, GridItem } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import type { ProjectRecord } from "@/content/projects";
import { localizedPath } from "@/i18n/paths";
import { getProjectMedia, projectPath } from "../content";
import { ProjectImage } from "../media";
import { SpatialScene } from "../motion/spatial-scene";

export async function FeaturedSection({ locale, featured, review }: { locale: Locale; featured: ProjectRecord; review: boolean }) {
  const [t, p, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const caseHref = localizedPath(locale, projectPath(featured.slug));
  const featuredMedia = getProjectMedia(featured, locale);
  return (
    <Section className="pda-art-feature" aria-labelledby="art-feature-title">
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
    </Section>
  );
}
