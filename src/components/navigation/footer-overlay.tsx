"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

// Keep the footer in document flow, above the final content chapter.
// The contact chapter sticks only after half the footer is visible; an equal spacer/negative margin
// provides overlap without changing the page's total scroll distance.
export function FooterOverlay({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const shell = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = shell.current;
    const footerPanel = panel.current;
    const stage = root?.querySelector<HTMLElement>("[data-footer-stage]");
    if (!root || !footerPanel || !stage) return;

    const header = document.querySelector<HTMLElement>(".pda-site-header");
    const preference = window.matchMedia("(min-width: 360px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
    let previous = "";
    let active = true;

    function measure() {
      if (!active || !root || !footerPanel || !stage || !stage.isConnected) return;
      const viewport = window.innerHeight;
      const navHeight = header?.offsetHeight ?? 0;
      const available = viewport - navHeight;
      const stageHeight = stage.offsetHeight;
      const footerHeight = footerPanel.offsetHeight;
      // The first half of the footer enters exactly like a regular footer.
      // At that point its top and the contact chapter's bottom are both at
      // viewport - initialVisible; only then does the chapter become sticky.
      const initialVisible = footerHeight * 0.5;
      const distance = Math.floor(Math.min(
        footerHeight - initialVisible,
        stageHeight,
        available - initialVisible,
      ));
      // Do not pin a chapter when half of a tall footer cannot fit below
      // the header, or when there is too little room for a useful overlap.
      const enabled = preference.matches && available >= 320 && distance >= 48;
      const top = viewport - stageHeight - initialVisible;
      const signature = enabled ? `${distance}:${top}` : "off";
      if (signature === previous) return;
      previous = signature;

      if (enabled) {
        root.style.setProperty("--footer-overlay-distance", `${distance}px`);
        root.style.setProperty("--footer-stage-top", `${top}px`);
        root.dataset.footerOverlay = "true";
      } else {
        delete root.dataset.footerOverlay;
        root.style.removeProperty("--footer-overlay-distance");
        root.style.removeProperty("--footer-stage-top");
      }
    }

    // Geometry changes only on resize/content reflow, never on scroll.
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    resize?.observe(stage);
    resize?.observe(footerPanel);
    if (header) resize?.observe(header);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("pageshow", measure);
    // Locale-specific fonts can alter contact/footer height after hydration.
    // ResizeObserver handles reflow; this also covers a cached-page restore.
    void document.fonts?.ready.then(() => { if (active) measure(); });
    preference.addEventListener("change", measure);
    measure();

    return () => {
      active = false;
      resize?.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", measure);
      preference.removeEventListener("change", measure);
      delete root.dataset.footerOverlay;
      root.style.removeProperty("--footer-overlay-distance");
      root.style.removeProperty("--footer-stage-top");
    };
  }, []);

  return (
    <div ref={shell} className="pda-footer-overlay-shell">
      <div className="pda-footer-overlay-main">{children}</div>
      <div ref={panel} className="pda-footer-overlay-panel">{footer}</div>
    </div>
  );
}
