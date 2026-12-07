import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Stack, Cluster, EditorialGrid, GridItem } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import type { ProjectRecord } from "@/content/projects";
import { localizedPath } from "@/i18n/paths";
import { getProjectMedia, projectPath } from "../content";
import { SpatialScene } from "../motion/spatial-scene";

export async function FeaturedSection({ locale, featured, review }: { locale: Locale; featured: ProjectRecord; review: boolean }) {
  const [t, p, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const caseHref = localizedPath(locale, projectPath(featured.slug));
  const [cover, ...gallery] = getProjectMedia(featured, locale);
  return (
    <Section className="pda-art-feature" aria-labelledby="art-feature-title">
      <Container className="pda-art-feature-index">
        <p className="type-code text-secondary-text">{t("feature")} / 01</p>
        <a href={caseHref} className="pda-link type-control">{pages("caseStudy")} <ArrowUpRight aria-hidden="true" /></a>
      </Container>
      {cover ? (
        <SpatialScene className="pda-art-feature-track" track>
          <div className="pda-art-feature-scene" data-scene-stage>
            <div className="pda-art-feature-back" aria-hidden="true">
              <Image src={(gallery[0] ?? cover).src} alt="" fill sizes="100vw" className="pda-art-feature-back-image" />
            </div>
            <div className="pda-art-feature-panels">
              {gallery.slice(0, 2).map((media, i) => (
                <figure className="pda-art-feature-echo" data-panel={i + 1} key={media.src} aria-hidden="true">
                  <Image src={media.src} alt="" width={media.width} height={media.height} sizes="(max-width: 1023px) 1px, 420px" />
                </figure>
              ))}
              <figure className="pda-art-feature-cover">
                <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 1023px) 94vw, 70vw" />
                <figcaption className="type-caption">{cover.caption}</figcaption>
              </figure>
            </div>
            <Container className="pda-art-feature-title">
              <h2 id="art-feature-title" className="type-display-hero">{featured.title}</h2>
            </Container>
            <div className="pda-art-feature-meter" aria-hidden="true"><span /><span /><span /></div>
          </div>
        </SpatialScene>
      ) : (
        <Container><div className="pda-art-feature-empty"><h2 id="art-feature-title" className="type-display-hero">{featured.title}</h2>{review && <p className="type-caption text-secondary-text">{t("placeholder")}</p>}</div></Container>
      )}
      <Container>
        <EditorialGrid className="pda-art-feature-info">
          <GridItem wide={7}><p className="type-lead pda-prose">{featured.copy[locale].solution}</p></GridItem>
          <GridItem wide={5}><Stack><p className="type-body text-secondary-text">{featured.copy[locale].engineering}</p><Cluster><ActionLink href={caseHref} variant="secondary">{pages("caseStudy")}<ArrowUpRight aria-hidden="true" /></ActionLink><a className="pda-link type-control" href={featured.repositoryUrl}>{p("source")}</a></Cluster></Stack></GridItem>
        </EditorialGrid>
      </Container>
    </Section>
  );
}
