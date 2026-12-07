import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/primitives";
import { Divider } from "@/components/ui/primitives";
import { MenuDisclosure } from "./menu-disclosure";

export type NavigationItem = { href: string; label: string; compact?: boolean };

type HeaderProps = {
  homeHref: string;
  homeLabel: string;
  navigationLabel: string;
  menuLabel: string;
  skipLabel: string;
  items: readonly NavigationItem[];
  controls: ReactNode;
};

export function SiteHeader({ homeHref, homeLabel, navigationLabel, menuLabel, skipLabel, items, controls }: HeaderProps) {
  return (
    <header className="pda-site-header">
      <Container className="pda-header-inner">
        <a className="pda-skip-link squircle type-control" data-shape="control" href="#main-content">{skipLabel}</a>
        <Link href={homeHref} className="wordmark type-h3 pda-brand-link" aria-label={`PDA. — ${homeLabel}`}>PDA.</Link>
        <nav aria-label={navigationLabel} className="pda-header-nav">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="pda-nav-link type-control pda-transition" data-compact={item.compact || undefined}>{item.label}</Link>
          ))}
        </nav>
        <MenuDisclosure label={menuLabel}>
          <nav aria-label={navigationLabel} className="pda-menu-nav pda-stack" data-gap="tight">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="pda-menu-link squircle type-control pda-transition" data-shape="control">{item.label}</Link>
            ))}
          </nav>
          <Divider className="pda-menu-divider" />
          {controls}
        </MenuDisclosure>
      </Container>
    </header>
  );
}
