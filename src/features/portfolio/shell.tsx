import { getTranslations } from "next-intl/server";
import { SiteShell, type SiteShellProps } from "@/components/navigation/site-shell";
import type { NavigationItem } from "@/components/navigation/site-header";
import { localizedPath } from "@/i18n/paths";
import { getPortfolioProjects } from "./content";

export async function PortfolioShell({ locale, path, children, overlay = false, localePaths }: Omit<SiteShellProps, "homeHref" | "items">) {
  const n = await getTranslations({ locale, namespace: "navigation" });
  const home = localizedPath(locale);
  const items: NavigationItem[] = [];
  if (getPortfolioProjects(locale).length) items.push({ href: localizedPath(locale, "/work"), label: n("work"), compact: true });
  items.push({ href: localizedPath(locale, "/about"), label: n("about") }, { href: localizedPath(locale, "/contact"), label: n("contact"), compact: !items.length });
  return <SiteShell locale={locale} path={path} homeHref={home} items={items} overlay={overlay} localePaths={localePaths}>{children}</SiteShell>;
}
