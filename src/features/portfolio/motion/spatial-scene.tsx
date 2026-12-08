"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (v: number, min = -1, max = 1) => Math.max(min, Math.min(max, v));
const approach = (from: number, to: number, factor: number) =>
  Math.abs(to - from) < .001 ? to : from + (to - from) * factor;

// Decorative enhancement only. Smooth toward the latest input and stop the
// frame loop when settled; do not intercept the native page scroll.
export function SpatialScene({ className, children, track = false }: {
  className: string;
  children: ReactNode;
  track?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    let visible = true;
    let frame = 0;
    let previousTime = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetScroll = 0;
    let targetProgress = 0;
    let x = 0;
    let y = 0;
    let scroll = 0;
    let progress = 0;
    let initialized = false;
    let measurePending = true;
    const stage = track ? element.querySelector<HTMLElement>("[data-scene-stage]") : null;

    function reset() {
      if (element) delete element.dataset.sceneReady;
      for (const property of ["--scene-x", "--scene-y", "--scene-scroll", "--scene-progress"]) {
        element?.style.removeProperty(property);
      }
      initialized = false;
      previousTime = 0;
    }

    function measure() {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewport = Math.max(window.innerHeight, 1);
      targetScroll = clamp((viewport / 2 - rect.top - rect.height / 2) / viewport);
      if (stage && wide.matches) {
        const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
        targetProgress = clamp((top - rect.top) / Math.max(rect.height - stage.offsetHeight, 1), 0, 1);
      } else {
        targetProgress = clamp((viewport - rect.top) / (viewport + rect.height), 0, 1);
      }
    }

    function update(time: number) {
      frame = 0;
      if (!element || !visible || reduced.matches) return;
      if (measurePending) {
        measurePending = false;
        measure();
      }
      const targetX = fine.matches ? pointerX : 0;
      const targetY = fine.matches ? pointerY : 0;
      const delta = previousTime ? Math.min(64, time - previousTime) : 16;
      previousTime = time;
      const factor = 1 - Math.exp(-delta / 110);
      if (!initialized) {
        x = targetX; y = targetY; scroll = targetScroll; progress = targetProgress;
        initialized = true;
      } else {
        x = approach(x, targetX, factor);
        y = approach(y, targetY, factor);
        scroll = approach(scroll, targetScroll, factor);
        progress = approach(progress, targetProgress, factor);
      }
      element.style.setProperty("--scene-x", String(x));
      element.style.setProperty("--scene-y", String(y));
      element.style.setProperty("--scene-scroll", String(scroll));
      element.style.setProperty("--scene-progress", String(progress));
      if (Math.abs(x - targetX) > .001 || Math.abs(y - targetY) > .001 ||
          Math.abs(scroll - targetScroll) > .001 || Math.abs(progress - targetProgress) > .001) {
        frame = requestAnimationFrame(update);
      } else previousTime = 0;
    }

    function schedule() {
      if (!frame && visible && !reduced.matches) frame = requestAnimationFrame(update);
    }

    function onScroll() {
      if (!element || !visible || reduced.matches) return;
      if (element.dataset.sceneReady !== "true") element.dataset.sceneReady = "true";
      measurePending = true;
      schedule();
    }

    function pointer(event: PointerEvent) {
      if (!element || !visible || !fine.matches || reduced.matches || event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      pointerX = clamp((event.clientX - rect.left) / Math.max(rect.width, 1) * 2 - 1);
      pointerY = clamp((event.clientY - rect.top) / Math.max(rect.height, 1) * 2 - 1);
      schedule();
    }

    function leave() { pointerX = 0; pointerY = 0; schedule(); }
    function preference() {
      pointerX = 0; pointerY = 0;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      reset();
      onScroll();
    }

    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { initialized = false; onScroll(); }
      else {
        if (frame) cancelAnimationFrame(frame);
        frame = 0; previousTime = 0; pointerX = 0; pointerY = 0;
      }
    });
    observer?.observe(element);
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(onScroll);
    resizeObserver?.observe(element);
    element.addEventListener("pointermove", pointer, { passive: true });
    element.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    reduced.addEventListener("change", preference);
    fine.addEventListener("change", preference);
    wide.addEventListener("change", preference);
    onScroll();
    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", pointer);
      element.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", preference);
      fine.removeEventListener("change", preference);
      wide.removeEventListener("change", preference);
      reset();
    };
  }, [track]);

  return <div ref={root} className={`pda-spatial-scene ${className}`}>{children}</div>;
}
