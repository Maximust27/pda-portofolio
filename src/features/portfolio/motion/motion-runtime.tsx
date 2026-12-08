"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Exactly one Lenis instance for this art-direction route. Keep touch,
// keyboard, nested controls and reduced-motion users on native scrolling.
export function MotionRuntime() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const preference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;

    function configure() {
      dispose?.();
      dispose = undefined;
      if (!preference.matches) return;
      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.1,
        // Keep fragment navigation native: browser owns hash, focus and history.
        anchors: false,
        stopInertiaOnNavigate: true,
        // Keep page wheel ownership consistent across the contact form. Only
        // bypass smoothing for a textarea that actually has nested overflow.
        prevent: (node) => node instanceof HTMLTextAreaElement &&
          node.hasAttribute("data-native-scroll-when-overflowing") &&
          node.scrollHeight > node.clientHeight + 1,
      });
      const update = () => ScrollTrigger.update();
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      // Release wheel inertia before the browser follows a same-document link.
      // Do not preventDefault or replace native focus/history behavior.
      function releaseInertia() {
        if (lenis.isScrolling === "smooth") {
          lenis.stop();
          lenis.start();
        }
      }
      function onAnchor(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
        if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
        const url = new URL(link.href);
        if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search && url.hash) releaseInertia();
      }
      document.addEventListener("click", onAnchor, true);
      window.addEventListener("popstate", releaseInertia);
      lenis.on("scroll", update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      dispose = () => {
        document.removeEventListener("click", onAnchor, true);
        window.removeEventListener("popstate", releaseInertia);
        gsap.ticker.remove(tick);
        lenis.off("scroll", update);
        lenis.destroy();
        gsap.ticker.lagSmoothing(500, 33);
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      dispose?.();
    };
  }, []);
  return null;
}
