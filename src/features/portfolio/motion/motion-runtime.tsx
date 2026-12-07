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
        anchors: true,
        stopInertiaOnNavigate: true,
        // Keep page wheel ownership consistent across the contact form. Only
        // bypass smoothing for a textarea that actually has nested overflow.
        prevent: (node) => node instanceof HTMLTextAreaElement &&
          node.hasAttribute("data-native-scroll-when-overflowing") &&
          node.scrollHeight > node.clientHeight + 1,
      });
      const update = () => ScrollTrigger.update();
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      dispose = () => {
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
