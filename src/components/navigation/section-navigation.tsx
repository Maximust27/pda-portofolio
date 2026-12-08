"use client";

import { useEffect, useState, useRef } from "react";
import type { NavigationItem } from "./site-header";

// A single event-coalesced read, not a persistent animation loop. Native
// fragment links remain functional without JavaScript and preserve history.
export function SectionNavigation({ items, label }: { items: readonly NavigationItem[]; label: string }) {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const element = nav.current;
    if (!element) return;
    const header = element.closest("header");
    const targets = items.map(item => ({ href: item.href, node: document.getElementById(item.href.slice(1)) }));
    let frame = 0;
    let previous: string | null | undefined;

    function measure() {
      frame = 0;
      // Use the same sticky-header reference as native fragment navigation.
      // A viewport-relative threshold can mark a later chapter prematurely.
      const line = (header?.getBoundingClientRect().bottom ?? 0) + 24;
      let next: string | null = null;
      for (const target of targets) {
        if (target.node && target.node.getBoundingClientRect().top <= line) next = target.href;
      }
      const root = document.documentElement;
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 3 && targets.length) {
        next = targets[targets.length - 1].href;
      }
      if (next !== previous) {
        previous = next;
        setActive(next);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    if (header) resize?.observe(header);
    const main = document.getElementById("main-content");
    if (main) resize?.observe(main);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [items]);

  return (
    <nav ref={nav} aria-label={label} className="pda-header-nav">
      {items.map(item => <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined} className="pda-nav-link type-control pda-transition">{item.label}</a>)}
    </nav>
  );
}
