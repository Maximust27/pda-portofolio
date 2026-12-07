"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { getFooterOverlayGeometry } from "./footer-geometry";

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
    let frame = 0;

    function measure() {
      if (!active || !root || !footerPanel || !stage || !stage.isConnected) return;
      const geometry = getFooterOverlayGeometry({
        viewport: window.innerHeight,
        headerHeight: header?.offsetHeight ?? 0,
        stageHeight: stage.offsetHeight,
        footerHeight: footerPanel.offsetHeight,
        motionAllowed: preference.matches,
      });
      const signature = geometry ? `${geometry.distance}:${geometry.top}` : "off";
      if (signature === previous) return;
      previous = signature;

      if (geometry) {
        root.style.setProperty("--footer-overlay-distance", `${geometry.distance}px`);
        root.style.setProperty("--footer-stage-top", `${geometry.top}px`);
        root.dataset.footerOverlay = "true";
      } else {
        delete root.dataset.footerOverlay;
        root.style.removeProperty("--footer-overlay-distance");
        root.style.removeProperty("--footer-stage-top");
      }
    }

    // Coalesce font, form and viewport reflows into a single geometry update.
    // No per-scroll callback or persistent animation frame loop.
    function scheduleMeasure() {
      if (!active || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    }
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleMeasure);
    resize?.observe(stage);
    resize?.observe(footerPanel);
    if (header) resize?.observe(header);
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("pageshow", scheduleMeasure);
    // Locale-specific fonts can alter contact/footer height after hydration.
    // ResizeObserver handles reflow; this also covers a cached-page restore.
    void document.fonts?.ready.then(scheduleMeasure);
    preference.addEventListener("change", scheduleMeasure);
    measure();

    return () => {
      active = false;
      if (frame) cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("pageshow", scheduleMeasure);
      preference.removeEventListener("change", scheduleMeasure);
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
