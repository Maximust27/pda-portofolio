import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { FoundationControls } from "@/components/navigation/foundation-controls";
import { SiteHeader, type NavigationItem } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/navigation/site-footer";
import { FooterOverlay } from "@/components/navigation/footer-overlay";
import { localizedPath, type LocalizedPath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

export async function PrototypeShell({ locale, path, children }: {
  locale: Locale;
  path: LocalizedPath;
  children: ReactNode;
}) {
  const [t, p] = await Promise.all([
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "prototype" }),
  ]);
  const artDirection = path === "/prototype/art-direction" || path === "/prototype/signature-hero";
  const home = localizedPath(locale, artDirection ? path : "/prototype");
  const items: readonly NavigationItem[] = [
    { href: `${home}#work`, label: t("work"), compact: true },
    { href: `${home}#about`, label: t("about") },
    { href: `${home}#contact`, label: t("contact") },
  ];

  const footer = <SiteFooter homeHref={home} homeLabel={t("home")} navigationLabel={t("footer")} items={items} brandLine={p("footerLine")} githubLabel={t("github")} revealMark={artDirection} />;

  return (
    <>
      <SiteHeader homeHref={home} homeLabel={t("home")} navigationLabel={t("primary")} menuLabel={t("menu")} skipLabel={t("skip")} items={items}
        controls={<FoundationControls locale={locale} path={path} placement="inline" />} />
      {artDirection ? <FooterOverlay key={`${locale}:${path}`} footer={footer}>{children}</FooterOverlay> : <>{children}{footer}</>}
    </>
  );
}
