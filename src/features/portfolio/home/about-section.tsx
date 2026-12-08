import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { LocalMedia } from "@/content/media-types";
import type { Locale } from "@/i18n/routing";
import { ArrowUpRight } from "lucide-react";
import { Container, EditorialGrid, GridItem, Stack, Prose, Section } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";

export async function AboutSection({ locale, portrait, portraitMask, artwork, hasCareer }: { locale: Locale; portrait: LocalMedia | null; portraitMask?: string; artwork: readonly LocalMedia[]; hasCareer: boolean }) {
  const [t, n, pages] = await Promise.all([
    getTranslations({ locale, namespace: "artDirection" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  return (
    <Section id="about" className="pda-art-about" aria-labelledby="art-about-title">
      <Container>
        <EditorialGrid className="pda-art-about-grid">
          <GridItem wide={5}>
            <Stack gap="loose">
              <p className="type-code text-secondary-text">{t("about")}</p>
              <h2 id="art-about-title" className="type-display-section">{t("aboutTitle")}</h2>
              <Prose><p className="type-lead">{pages("aboutBody")}</p></Prose>
              <ActionLink variant="secondary" className="pda-inline-action" href={hasCareer ? "#experience" : "#contact"}>{n(hasCareer ? "experience" : "contact")}<ArrowUpRight aria-hidden="true" /></ActionLink>
            </Stack>
          </GridItem>
          <GridItem wide={7}>
            <div className="pda-art-about-scene" aria-hidden="true">
              {artwork.map((media, index) => <Image key={media.src} className="pda-art-about-echo" data-position={index + 1} src={media.src} alt="" width={media.width} height={media.height} sizes="(max-width: 767px) 45vw, 360px" />)}
              {portrait ? (
                <Image className="pda-art-about-portrait" data-cutout={portraitMask ? "true" : undefined} style={portraitMask ? { "--portrait-mask": `url("${portraitMask}")` } as CSSProperties : undefined} src={portrait.src} alt="" width={portrait.width} height={portrait.height} sizes="(max-width: 767px) 80vw, 480px" />
              ) : <span className="pda-art-about-mark wordmark">PDA.</span>}
              <span className="pda-art-about-registration type-code">PDA. / {t("focus")}</span>
            </div>
          </GridItem>
        </EditorialGrid>
      </Container>
    </Section>
  );
}
