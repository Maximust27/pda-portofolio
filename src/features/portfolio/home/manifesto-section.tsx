import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Container, Section, Stack } from "@/components/layout/primitives";
import { SpatialScene } from "../motion/spatial-scene";

export async function ManifestoSection({ locale }: { locale: Locale }) {
  const [t, p] = await Promise.all([getTranslations({ locale, namespace: "artDirection" }), getTranslations({ locale, namespace: "prototype" })]);
  return (
    <Section id="manifesto" className="pda-art-manifesto" aria-labelledby="art-manifesto-title">
      <Container>
        <p className="type-code text-secondary-text">{t("manifestoChapter")}</p>
        <SpatialScene className="pda-art-manifesto-scene">
          <div className="pda-art-manifesto-ghost wordmark" aria-hidden="true">PDA.</div>
          <div className="pda-art-manifesto-inner"><span className="pda-art-rule" aria-hidden="true" /><Stack gap="loose"><h2 id="art-manifesto-title" className="type-display-section">{p("manifesto")}</h2><p className="type-lead">{t("approach")}</p></Stack><span className="pda-art-rule" aria-hidden="true" /></div>
        </SpatialScene>
      </Container>
    </Section>
  );
}
