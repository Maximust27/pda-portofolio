import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Stack, EditorialGrid, GridItem } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { localizedPath } from "@/i18n/paths";
import { ScrollProjectStack, type ProjectStory } from "./scroll-project-stack";

export async function SelectedWorkSection({ locale, entries, review }: { locale: Locale; entries: readonly ProjectStory[]; review: boolean }) {
  if (!entries.length) return null;
  const [t, p, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  return (
    <Section id="work" className="pda-art-work" aria-labelledby="art-work-title">
      <Container><Stack gap="loose"><EditorialGrid className="pda-art-work-heading"><GridItem wide={7}><Stack gap="tight"><p className="type-code text-secondary-text">{t("work")}</p><h2 id="art-work-title" className="type-display-section">{review ? t("index") : pages("workTitle")}</h2></Stack></GridItem><GridItem wide={5}><Stack gap="tight"><p className="type-body text-secondary-text">{pages("scrollNote")}</p><ActionLink variant="secondary" className="pda-inline-action" href={localizedPath(locale, "/work")}>{pages("allWork")}<ArrowUpRight aria-hidden="true" /></ActionLink></Stack></GridItem></EditorialGrid><ScrollProjectStack entries={entries} labels={{ problem: p("problem"), solution: p("solution"), stack: p("stack") }} previewLabel={review && entries.some(entry => !entry.image) ? t("preview") : undefined} /></Stack></Container>
    </Section>
  );
}
