import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { FoundationControls } from "./foundation-controls";
import { SiteHeader, type NavigationItem } from "./site-header";
import { SiteFooter } from "./site-footer";
import { FooterOverlay } from "./footer-overlay";
import { sectionIds } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";

export async function SiteShell({ locale, hasWork, hasCareer, children }: {
  locale: Locale; hasWork: boolean; hasCareer: boolean; children: ReactNode;
}) {
  const [n, p] = await Promise.all([
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "prototype" }),
  ]);
  const items: NavigationItem[] = sectionIds({ hasWork, hasCareer }).map(id => ({ href: `#${id}`, label: n(id) }));
  const footer = <SiteFooter homeHref="#home" homeLabel={n("home")} navigationLabel={n("footer")} items={items} brandLine={p("footerLine")} githubLabel={n("github")} />;
  return (
    <>
      <SiteHeader homeHref="#home" homeLabel={n("home")} navigationLabel={n("primary")} skipLabel={n("skip")} items={items}
        controls={<FoundationControls locale={locale} />} />
      <FooterOverlay key={locale} footer={footer}>{children}</FooterOverlay>
    </>
  );
}
