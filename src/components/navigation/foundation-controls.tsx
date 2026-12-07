import { getTranslations } from "next-intl/server";
import { Cluster } from "@/components/layout/primitives";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { LanguageSwitcher } from "./language-switcher";
import type { LocalizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

// Shared localized controls for the foundation preview and navigation.
export async function FoundationControls({ locale, path, placement = "overlay", header = false, localePaths, fallbackLabel }: { locale: Locale; path: LocalizedPath; placement?: "overlay" | "inline"; header?: boolean; localePaths?: Partial<Record<Locale, LocalizedPath>>; fallbackLabel?: string }) {
  const t = await getTranslations({ locale, namespace: "controls" });
  return (
    <Cluster gap={header ? "tight" : "loose"} className="pda-foundation-controls" data-header={header || undefined}>
      <LanguageSwitcher locale={locale} path={path} label={t("language")} disclosure={header} localePaths={localePaths} fallbackLabel={fallbackLabel} />
      <ThemeSwitcher placement={placement} labels={{
        theme: t("theme"),
        system: t("system"),
        light: t("light"),
        dark: t("dark"),
      }} />
    </Cluster>
  );
}
