import { getTranslations } from "next-intl/server";
import { SiteShell, type SiteShellProps } from "@/components/navigation/site-shell";
import type { NavigationItem } from "@/components/navigation/site-header";
import { localizedPath } from "@/i18n/paths";
import { getPortfolioProjects } from "./content";
import { canViewCareer } from "@/content/career";

export async function PortfolioShell({ locale, path, children, overlay = false, localePaths }: Omit<SiteShellProps, "homeHref" | "items">) {
  const n = await getTranslations({ locale, namespace: "navigation" });
  const home = localizedPath(locale);
  const items: NavigationItem[] = [];
  if (getPortfolioProjects(locale).length) items.push({ href: localizedPath(locale, "/work"), label: n("work"), compact: true });
  const hasWork = items.length > 0;
  items.push({ href: localizedPath(locale, "/about"), label: n("about") });
  if (canViewCareer(locale)) items.push({ href: localizedPath(locale, "/experience"), label: n("experience") });
  items.push({ href: localizedPath(locale, "/contact"), label: n("contact"), compact: !hasWork });
  return <SiteShell locale={locale} path={path} homeHref={home} items={items} overlay={overlay} localePaths={localePaths}>{children}</SiteShell>;
}
