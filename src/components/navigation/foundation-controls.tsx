import { getTranslations } from "next-intl/server";
import { Cluster } from "@/components/layout/primitives";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { LanguageSwitcher } from "./language-switcher";
import type { Locale } from "@/i18n/routing";

export async function FoundationControls({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "controls" });
  return (
    <Cluster gap="tight" className="pda-foundation-controls">
      <LanguageSwitcher locale={locale} label={t("language")} />
      <ThemeSwitcher labels={{ theme: t("theme"), system: t("system"), light: t("light"), dark: t("dark") }} />
    </Cluster>
  );
}
