import { getTranslations } from "next-intl/server";
import { SiteShell, type SiteShellProps } from "@/components/navigation/site-shell";
import type { NavigationItem } from "@/components/navigation/site-header";
import { localizedPath } from "@/i18n/paths";

export async function PrototypeShell({ locale, path, children }: Pick<SiteShellProps, "locale" | "path" | "children">) {
  const t = await getTranslations({ locale, namespace: "navigation" });
  const artDirection = path === "/prototype/signature-hero";
  const home = localizedPath(locale, artDirection ? path : "/prototype");
  const items: readonly NavigationItem[] = [
    { href: `${home}#work`, label: t("work"), compact: true },
    { href: `${home}#about`, label: t("about") },
    { href: `${home}#contact`, label: t("contact") },
  ];
  return <SiteShell locale={locale} path={path} homeHref={home} items={items} overlay={artDirection}>{children}</SiteShell>;
}
