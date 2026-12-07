import { getTranslations } from "next-intl/server";
import { Cluster } from "@/components/layout/primitives";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { LanguageSwitcher } from "./language-switcher";
import type { LocalizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

// Temporary shared controls; final navigation composition belongs to Phase 03.
export async function FoundationControls({ locale, path }: { locale: Locale; path: LocalizedPath }) {
  const t = await getTranslations({ locale, namespace: "controls" });
  return (
    <Cluster gap="loose" className="pda-foundation-controls">
      <LanguageSwitcher locale={locale} path={path} label={t("language")} />
      <ThemeSwitcher labels={{
        theme: t("theme"),
        system: t("system"),
        light: t("light"),
        dark: t("dark"),
      }} />
    </Cluster>
  );
}
