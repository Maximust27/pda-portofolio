"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The footer remains in normal document flow. Sticky bottom positioning
// exposes it beneath the opaque main layer without a fixed-height spacer.
export function FooterReveal({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const shell = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = shell.current;
    const element = panel.current;
    if (!root || !element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function measure() {
      if (!root || !element) return;
      const header = document.querySelector<HTMLElement>(".pda-site-header")?.offsetHeight ?? 0;
      // Never make a footer taller than the remaining viewport sticky.
      root.dataset.footerReveal = String(!preference.matches && element.offsetHeight <= window.innerHeight - header - 24);
    }
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    resize?.observe(element);
    window.addEventListener("resize", measure, { passive: true });
    preference.addEventListener("change", measure);
    measure();
    return () => {
      resize?.disconnect();
      window.removeEventListener("resize", measure);
      preference.removeEventListener("change", measure);
      delete root.dataset.footerReveal;
    };
  }, []);

  return (
    <div className="pda-footer-reveal-shell" ref={shell}>
      <div ref={main} className="pda-footer-reveal-main">{children}</div>
      <div className="pda-footer-reveal-panel" ref={panel}
        onFocusCapture={(event) => {
          if (!(event.target instanceof HTMLElement) || !main.current || !panel.current) return;
          if (event.target.getBoundingClientRect().top < main.current.getBoundingClientRect().bottom) {
            // A keyboard-focused footer link must never remain behind main.
            panel.current.dataset.keyboardReveal = "true";
            event.target.scrollIntoView({ block: "nearest", behavior: "instant" });
          }
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) delete event.currentTarget.dataset.keyboardReveal;
        }}>
        {footer}
      </div>
    </div>
  );
}
