import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Cluster, Container, EditorialGrid, GridItem, Section, Stack } from "@/components/layout/primitives";
import type { ProjectRecord } from "@/content/projects";
import { localizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { projectPath } from "./content";

// Show evidence-backed technologies, not proficiency scores or invented roles.
export async function Capabilities({ locale, projects }: { locale: Locale; projects: readonly ProjectRecord[] }) {
  if (!projects.length) return null;
  const t = await getTranslations({ locale, namespace: "pages" });
  return (
    <Section className="pda-editorial-section" aria-labelledby="capabilities-title">
      <Container><EditorialGrid>
        <GridItem wide={5}><Stack gap="tight"><h2 id="capabilities-title" className="type-display-section">{t("capabilities")}</h2><p className="type-body text-secondary-text">{t("capabilitiesIntro")}</p></Stack></GridItem>
        <GridItem wide={7}>
          <ul className="pda-capability-list">
            {projects.map(project => <li key={project.slug}><Stack gap="tight">
              <a href={localizedPath(locale, projectPath(project.slug))} className="pda-deck-link type-h3">{project.title}<ArrowUpRight aria-hidden="true" /></a>
              <Cluster gap="tight">{project.stack.map(item => <span key={item} className="pda-stack-tag squircle type-code" data-shape="xs">{item}</span>)}</Cluster>
            </Stack></li>)}
          </ul>
        </GridItem>
      </EditorialGrid></Container>
    </Section>
  );
}
