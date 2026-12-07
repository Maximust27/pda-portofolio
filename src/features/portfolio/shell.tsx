import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { FoundationControls } from "@/components/navigation/foundation-controls";
import { SiteHeader, type NavigationItem } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/navigation/site-footer";
import { FooterOverlay } from "@/components/navigation/footer-overlay";
import { localizedPath, type LocalizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { getPortfolioProjects } from "./content";

export async function PortfolioShell({ locale, path, children, overlay = false, localePaths }: {
  locale: Locale;
  path: LocalizedPath;
  children: ReactNode;
  overlay?: boolean;
  localePaths?: Partial<Record<Locale, LocalizedPath>>;
}) {
  const [n, p, t] = await Promise.all([
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const home = localizedPath(locale);
  const items: NavigationItem[] = [];
  if (getPortfolioProjects(locale).length) items.push({ href: localizedPath(locale, "/work"), label: n("work"), compact: true });
  items.push({ href: localizedPath(locale, "/about"), label: n("about") }, { href: localizedPath(locale, "/contact"), label: n("contact"), compact: !items.length });
  const footer = <SiteFooter homeHref={home} homeLabel={n("home")} navigationLabel={n("footer")} items={items} brandLine={p("footerLine")} githubLabel={n("github")} revealMark={overlay} />;

  return (
    <>
      <SiteHeader homeHref={home} homeLabel={n("home")} navigationLabel={n("primary")} menuLabel={n("menu")} skipLabel={n("skip")} items={items}
        controls={<FoundationControls locale={locale} path={path} placement="inline" localePaths={localePaths} fallbackLabel={t("localeFallback")} />} />
      {overlay ? <FooterOverlay key={`${locale}:${path}`} footer={footer}>{children}</FooterOverlay> : <>{children}{footer}</>}
    </>
  );
}
