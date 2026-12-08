"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

// Native details/summary and real locale links work even before hydration.
export function LanguageDisclosure({ label, value, children }: { label: string; value: ReactNode; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      const element = details.current;
      if (element?.open && event.target instanceof Node && !element.contains(event.target)) element.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <details ref={details} className="pda-language-disclosure"
      onKeyDown={event => {
        if (event.key === "Escape" && details.current?.open) {
          event.preventDefault();
          event.stopPropagation();
          details.current.open = false;
          summary.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && details.current) details.current.open = false;
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a[href]") && details.current) details.current.open = false;
      }}>
      <summary ref={summary} aria-label={label} className="pda-language-trigger squircle type-control pda-transition" data-shape="control">
        {value}<ChevronDown aria-hidden="true" className="pda-language-chevron" />
      </summary>
      <div data-lenis-prevent className="pda-language-panel squircle" data-shape="md">{children}</div>
    </details>
  );
}
