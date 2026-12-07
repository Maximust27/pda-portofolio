"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Keep the footer in document flow, above the final content chapter.
// The contact chapter briefly sticks; an equal spacer/negative margin
// provides overlap without changing the page's total scroll distance.
export function FooterOverlay({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const shell = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = shell.current;
    const footerPanel = panel.current;
    const stage = root?.querySelector<HTMLElement>("[data-footer-stage]");
    if (!root || !footerPanel || !stage) return;

    const header = document.querySelector<HTMLElement>(".pda-site-header");
    const preference = window.matchMedia("(min-width: 360px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
    let previous = "";

    function measure() {
      if (!root || !footerPanel || !stage) return;
      const viewport = window.innerHeight;
      const navHeight = header?.offsetHeight ?? 0;
      const available = viewport - navHeight;
      const stageHeight = stage.offsetHeight;
      const footerHeight = footerPanel.offsetHeight;
      const distance = Math.floor(Math.min(footerHeight, stageHeight, available * .85));
      const enabled = preference.matches && available >= 320 && distance > 0;
      // A tall contact section must scroll normally until its bottom is
      // reachable. Only then may the footer begin covering it.
      const top = Math.min(navHeight, viewport - stageHeight);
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
    preference.addEventListener("change", measure);
    measure();

    return () => {
      resize?.disconnect();
      window.removeEventListener("resize", measure);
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
