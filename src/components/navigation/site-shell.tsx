import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { FoundationControls } from "./foundation-controls";
import { SiteHeader, type NavigationItem } from "./site-header";
import { SiteFooter } from "./site-footer";
import { FooterOverlay } from "./footer-overlay";
import type { LocalizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

export type SiteShellProps = {
  locale: Locale;
  path: LocalizedPath;
  homeHref: string;
  items: readonly NavigationItem[];
  children: ReactNode;
  overlay?: boolean;
  localePaths?: Partial<Record<Locale, LocalizedPath>>;
};

// Both review and production use the same navigation and footer chrome.
export async function SiteShell({ locale, path, homeHref, items, children, overlay = false, localePaths }: SiteShellProps) {
  const [n, p, t] = await Promise.all([
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const footer = <SiteFooter homeHref={homeHref} homeLabel={n("home")} navigationLabel={n("footer")} items={items} brandLine={p("footerLine")} githubLabel={n("github")} revealMark={overlay} />;
  return (
    <>
      <SiteHeader homeHref={homeHref} homeLabel={n("home")} navigationLabel={n("primary")} menuLabel={n("menu")} skipLabel={n("skip")} items={items}
        controls={<FoundationControls locale={locale} path={path} placement="inline" localePaths={localePaths} fallbackLabel={localePaths ? t("localeFallback") : undefined} />} />
      {overlay ? <FooterOverlay key={`${locale}:${path}`} footer={footer}>{children}</FooterOverlay> : <>{children}{footer}</>}
    </>
  );
}
