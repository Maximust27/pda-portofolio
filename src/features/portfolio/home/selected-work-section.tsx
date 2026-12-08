import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { ProjectRecord } from "@/content/projects";
import type { LocalMedia } from "@/content/media-types";
import { Container, Section, Stack, EditorialGrid, GridItem } from "@/components/layout/primitives";
import { ScrollProjectStack } from "./scroll-project-stack";
import { ProjectDetails } from "./project-details";

export async function SelectedWorkSection({ locale, entries, review }: {
  locale: Locale;
  entries: readonly { project: ProjectRecord; media: readonly LocalMedia[] }[];
  review: boolean;
}) {
  if (!entries.length) return null;
  const [t, p, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const stories = entries.map(({ project, media }) => ({
    slug: project.slug, title: project.title, summary: project.copy[locale].summary,
    problem: project.copy[locale].problem, solution: project.copy[locale].solution,
    stack: project.stack, image: media[0],
    details: <ProjectDetails project={project} locale={locale} media={media} review={review} />,
  }));
  return (
    <Section id="work" className="pda-art-work" aria-labelledby="art-work-title">
      <Container>
        <Stack gap="loose">
          <EditorialGrid className="pda-art-work-heading">
            <GridItem wide={7}><Stack gap="tight">
              <p className="type-code text-secondary-text">{t("work")}</p>
              <h2 id="art-work-title" className="type-display-section">{review ? t("index") : pages("workTitle")}</h2>
            </Stack></GridItem>
            <GridItem wide={5}><p className="type-body text-secondary-text">{pages("scrollNote")}</p></GridItem>
          </EditorialGrid>
          <ScrollProjectStack entries={stories} labels={{ problem: p("problem"), solution: p("solution"), stack: p("stack") }}
            previewLabel={review && stories.some(entry => !entry.image) ? t("preview") : undefined} />
        </Stack>
      </Container>
    </Section>
  );
}
