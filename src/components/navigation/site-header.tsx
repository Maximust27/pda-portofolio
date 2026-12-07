import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/primitives";

export type NavigationItem = { href: string; label: string; compact?: boolean };

type HeaderProps = {
  homeHref: string;
  homeLabel: string;
  navigationLabel: string;
  skipLabel: string;
  items: readonly NavigationItem[];
  controls: ReactNode;
};

export function SiteHeader({ homeHref, homeLabel, navigationLabel, skipLabel, items, controls }: HeaderProps) {
  return (
    <header className="pda-site-header">
      <Container className="pda-header-inner">
        <a className="pda-skip-link squircle type-control" data-shape="control" href="#main-content">{skipLabel}</a>
        <Link href={homeHref} className="wordmark type-h3 pda-brand-link" aria-label={`PDA. — ${homeLabel}`}>PDA.</Link>
        <nav aria-label={navigationLabel} className="pda-header-nav" data-lenis-prevent>
          {items.map(item => <Link key={item.href} href={item.href} className="pda-nav-link type-control pda-transition">{item.label}</Link>)}
        </nav>
        <div className="pda-header-controls">{controls}</div>
      </Container>
    </header>
  );
}
