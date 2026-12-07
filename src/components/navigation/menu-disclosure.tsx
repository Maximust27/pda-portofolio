"use client";

import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

// Native disclosure is usable before hydration and without JavaScript.
// The enhancement dismisses on outside pointer, Escape and link activation.
export function MenuDisclosure({ label, children }: { label: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  useEffect(() => {
    function outside(event: PointerEvent) {
      const element = details.current;
      if (element?.open && event.target instanceof Node && !element.contains(event.target)) {
        element.open = false;
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <details
      ref={details}
      className="pda-nav-disclosure"
      onKeyDown={(event) => {
        // Nested choice menus handle Escape first and stop propagation.
        if (event.key === "Escape" && details.current?.open && !event.defaultPrevented) {
          event.preventDefault();
          details.current.open = false;
          summary.current?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a[href]") && details.current) {
          details.current.open = false;
        }
      }}
    >
      <summary ref={summary} className="pda-nav-trigger squircle type-control pda-transition" data-shape="control">
        <Menu aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown aria-hidden="true" className="pda-nav-chevron" />
      </summary>
      <div data-lenis-prevent className="pda-nav-panel squircle pda-stack" data-shape="md" data-gap="loose">
        {children}
      </div>
    </details>
  );
}
