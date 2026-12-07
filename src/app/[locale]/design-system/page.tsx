import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { FoundationControls } from "@/components/navigation/foundation-controls";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";
import { Cluster, Container, EditorialGrid, GridItem, Prose, Section, Stack } from "@/components/layout/primitives";
import { Button, Divider, IconButton, MediaFrame, Shape, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "PDA. — Internal Design System", robots: { index: false, follow: false } };

const specimens = [
  { lang: "en", name: "English", heading: "Engineering with purpose.", body: "Creating thoughtful, reliable digital experiences.", action: "Explore work" },
  { lang: "id", name: "Bahasa Indonesia", heading: "Rekayasa dengan tujuan.", body: "Menciptakan pengalaman digital yang andal.", action: "Lihat karya" },
  { lang: "de", name: "Deutsch", heading: "Engineering mit Anspruch.", body: "Zuverlässige digitale Lösungen entwickeln. Softwareentwicklungsprozess und Benutzerfreundlichkeit.", action: "Projekte entdecken" },
  { lang: "ja", name: "日本語", heading: "目的を持ったエンジニアリング。", body: "信頼性の高いデジタル体験を生み出す。技術とデザインを通じて課題を解決する。", action: "制作実績を見る" },
] as const;
const swatches = ["bg", "surface", "surface-raised", "text", "muted", "subtle", "line", "control-border", "accent", "focus"] as const;
const shapeSizes = ["square", "xs", "sm", "md", "lg", "xl"] as const;
const spacing = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40] as const;

export default async function DesignSystemPage({ params }: { params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return (
    <main>
      <Section density="compact">
        <Container>
          <Stack gap="loose">
            <Cluster>
              <Link href={localizedPath(locale)} className="wordmark type-h3">PDA.</Link>
              <span className="type-code text-secondary-text">INTERNAL / FOUNDATION 01B</span>
            </Cluster>
            <FoundationControls locale={locale} path="/design-system" />
            <Stack gap="loose" lang="en">
            <h1 className="type-display-section">Design system.</h1>
            <p className="type-lead pda-prose">Global tokens, typography, layout and continuous corners. Development specimen only; not a public portfolio page.</p>
            <Divider />
            <h2>Theme palettes</h2>
            <EditorialGrid>
              {(["light", "dark"] as const).map(theme => (
                <GridItem key={theme} wide={6} medium={4}>
                  <Shape data-theme={theme} className="pda-panel pda-stack" style={{ color: "var(--color-text)", background: "var(--color-bg)", border: "1px solid var(--color-line)" }} shape="lg">
                    <h3>{theme === "light" ? "Light" : "Dark"}</h3>
                    <p className="type-small" style={{ color: "var(--color-muted)" }}>Semantic surface and text contrast.</p>
                    <div className="grid grid-cols-2 gap-4">
                      {swatches.map(token => (
                        <Stack key={token} gap="tight">
                          <Shape shape="sm" style={{ background: `var(--color-${token})`, minHeight: "var(--space-10)", border: "1px solid var(--color-line)" }} />
                          <span className="type-code break-words">{token}</span>
                        </Stack>
                      ))}
                    </div>
                    <Cluster gap="tight"><Button>Primary sample</Button><Button variant="secondary">Secondary sample</Button></Cluster>
                  </Shape>
                </GridItem>
              ))}
            </EditorialGrid>
            <Divider />
            <h2>Global typography / locale specimens</h2>
            <EditorialGrid>
              {specimens.map(item => (
                <GridItem key={item.lang} medium={8} wide={6}>
                  <Shape className="pda-panel" shape="lg">
                    <Stack gap="loose" lang={item.lang}>
                      <p className="type-label text-secondary-text">{item.lang.toUpperCase()} / {item.name}</p>
                      <p className="type-display-section">{item.heading}</p>
                      <Prose><p className="type-body">{item.body}</p></Prose>
                      <Cluster><Button>{item.action}</Button><span className="type-code">PDA. / 01</span></Cluster>
                    </Stack>
                  </Shape>
                </GridItem>
              ))}
            </EditorialGrid>
            <Divider />
            <h2>Spacing & editorial grid</h2>
            <Stack gap="tight">
              {spacing.map(n => (
                <Cluster key={n} gap="tight">
                  <span className="type-code">{n * 4}px</span>
                  <div className="bg-action" style={{ inlineSize: `var(--space-${n})`, blockSize: "var(--space-2)", maxInlineSize: "100%" }} />
                </Cluster>
              ))}
            </Stack>
            <EditorialGrid>
              <GridItem compact={2} medium={3} wide={5}><Shape className="pda-panel type-code">2 / 3 / 5</Shape></GridItem>
              <GridItem compact={2} medium={5} wide={7}><Shape className="pda-panel type-code">2 / 5 / 7</Shape></GridItem>
            </EditorialGrid>
            <Divider />
            <h2>Shape & controls</h2>
            <EditorialGrid>
              {shapeSizes.map(size => (
                <GridItem compact={2} medium={2} wide={2} key={size}>
                  <Stack gap="tight">
                    <Shape shape={size} className="aspect-square bg-panel" />
                    <span className="type-code">{size}</span>
                  </Stack>
                </GridItem>
              ))}
            </EditorialGrid>
            <Cluster>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button disabled>Disabled</Button>
              <IconButton variant="secondary" label="Example arrow button">↗</IconButton>
              <TextLink href="#media-specimen">Media example</TextLink>
            </Cluster>
            <MediaFrame id="media-specimen" caption="Decorative test surface, not a real project screenshot." shape="lg">
              <div className="pda-panel aspect-video flex items-center justify-center type-h3">PDA. / Media</div>
            </MediaFrame>
            <p className="type-caption text-secondary-text">Squircle uses native corner-shape when supported; border-radius is the fallback. Change appearance using the reusable Dropdown above and switch locale to test routing. System follows OS preference. Test the menu with arrow keys, Escape, Tab, and pointer/touch.</p>
            </Stack>
          </Stack>
        </Container>
      </Section>
    </main>
  );
}
