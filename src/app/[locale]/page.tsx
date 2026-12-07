import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Container, Section, Stack } from "@/components/layout/primitives";
import { FoundationControls } from "@/components/navigation/foundation-controls";
import { localizedPath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [t, art] = await Promise.all([getTranslations({ locale, namespace: "home" }), getTranslations({ locale, namespace: "artDirection" })]);

  return (
    <main>
      <Section>
        <Container>
          <Stack gap="loose">
            <p className="wordmark type-h2">PDA.</p>
            <h1 className="type-display-hero">Pradipa D Ahnaf</h1>
            <p className="type-lead">{t("profession")}</p>
            <p className="type-small text-secondary-text">{t("status")}</p>
            <FoundationControls locale={locale} path="/" />
            {process.env.NODE_ENV === "development" && (
              <Stack gap="tight">
                <Link href={localizedPath(locale, "/prototype/signature-hero")} className="pda-link type-control">{art("open")} →</Link>
                <Link href={localizedPath(locale, "/prototype")} className="pda-link type-control">{t("prototype")} →</Link>
                <Link href={localizedPath(locale, "/design-system")} className="pda-link type-control">{t("preview")} →</Link>
              </Stack>
            )}
          </Stack>
        </Container>
      </Section>
    </main>
  );
}
