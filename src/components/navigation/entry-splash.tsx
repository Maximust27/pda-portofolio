"use client";

import { useEffect } from "react";

// The fixed bootstrap arms this visual only on the first visit in a tab.
// CSS completes it even if hydration fails. The overlay never captures input.
export function EntrySplash() {
  useEffect(() => {
    const root = document.documentElement;
    const dismiss = () => root.removeAttribute("data-pda-entry");
    window.addEventListener("pointerdown", dismiss, { passive: true });
    window.addEventListener("keydown", dismiss);
    window.addEventListener("wheel", dismiss, { passive: true });
    window.addEventListener("touchstart", dismiss, { passive: true });
    window.addEventListener("pagehide", dismiss);
    return () => {
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchstart", dismiss);
      window.removeEventListener("pagehide", dismiss);
      dismiss();
    };
  }, []);
  return (
    <div aria-hidden="true" className="pda-entry-splash" onAnimationEnd={event => {
      if (event.target === event.currentTarget) document.documentElement.removeAttribute("data-pda-entry");
    }}>
      <div className="pda-entry-inner">
        <span className="pda-entry-wordmark wordmark">PDA.</span>
        <span className="pda-entry-rule"><span /></span>
      </div>
    </div>
  );
}
