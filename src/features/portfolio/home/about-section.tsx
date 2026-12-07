import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ArrowUpRight } from "lucide-react";
import { Container, EditorialGrid, GridItem, Stack, Prose, Section } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { localizedPath } from "@/i18n/paths";

export async function AboutSection({ locale, projectCount }: { locale: Locale; projectCount: number }) {
  const [t, n, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  return (
    <Section id="about" className="pda-art-about" aria-labelledby="art-about-title">
      <Container><EditorialGrid className="pda-art-about-grid"><GridItem wide={6}><Stack gap="loose"><p className="type-code text-secondary-text">{t("about")}</p><h2 id="art-about-title" className="type-display-section">{t("aboutTitle")}</h2><Prose><p className="type-lead">{pages("aboutBody")}</p></Prose><ActionLink variant="secondary" className="pda-inline-action" href={localizedPath(locale, "/about")}>{n("about")}<ArrowUpRight aria-hidden="true" /></ActionLink></Stack></GridItem><GridItem wide={6}><div className="pda-art-about-specimen" aria-hidden="true"><span className="wordmark">PDA.</span><span className="type-code">{t("focus")}{projectCount ? ` / 01—${String(projectCount).padStart(2, "0")}` : ""}</span></div></GridItem></EditorialGrid></Container>
    </Section>
  );
}
