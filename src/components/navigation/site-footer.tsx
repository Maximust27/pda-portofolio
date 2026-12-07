import Link from "next/link";
import { profile } from "@/content/profile";
import { ArrowUpRight } from "lucide-react";
import { Cluster, Container, EditorialGrid, GridItem, Stack } from "@/components/layout/primitives";
import type { NavigationItem } from "./site-header";

export function SiteFooter({ homeHref, homeLabel, navigationLabel, items, brandLine, githubLabel, revealMark = false }: {
  homeHref: string;
  homeLabel: string;
  navigationLabel: string;
  items: readonly NavigationItem[];
  brandLine: string;
  githubLabel: string;
  revealMark?: boolean;
}) {
  return (
    <footer className="pda-site-footer" data-variant={revealMark ? "reveal" : undefined}>
      <Container>
        <Stack gap="loose">
          <EditorialGrid>
            <GridItem medium={4} wide={7}>
              <Stack gap="tight">
                <Link className="wordmark type-display-section pda-brand-link" href={homeHref} aria-label={`PDA. — ${homeLabel}`}>PDA.</Link>
                <p className="type-small text-secondary-text">{brandLine}</p>
              </Stack>
            </GridItem>
            <GridItem medium={4} wide={5}>
              <nav className="pda-footer-nav pda-stack" data-gap="tight" aria-label={navigationLabel}>
                {items.map((item) => <Link key={item.href} className="pda-footer-link type-control pda-transition" href={item.href}>{item.label}</Link>)}
                <a className="pda-footer-link type-control pda-transition" href={profile.github}>{githubLabel}<ArrowUpRight aria-hidden="true" /></a>
              </nav>
            </GridItem>
          </EditorialGrid>
          {revealMark && <div className="pda-footer-giant-mark wordmark" aria-hidden="true">PDA.</div>}
          <Cluster className="pda-footer-meta" gap="tight">
            <span className="type-caption text-secondary-text">© {profile.name}</span>
            <span className="type-code text-secondary-text">PDA. / WEB ENGINEERING</span>
          </Cluster>
        </Stack>
      </Container>
    </footer>
  );
}
