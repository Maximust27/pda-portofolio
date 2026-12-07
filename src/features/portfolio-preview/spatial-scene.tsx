"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

// Decorative enhancement only: no permanent animation loop, no hidden initial content.
export function SpatialScene({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const element = el;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let visible = true;
    let frame = 0;
    let x = 0;
    let y = 0;
    function reset() {
      for (const property of ["--scene-x", "--scene-y", "--scene-scroll"]) element.style.removeProperty(property);
    }
    function update() {
      frame = 0;
      if (!visible || reduced.matches) return;
      const rect = element.getBoundingClientRect();
      const progress = clamp((window.innerHeight / 2 - rect.top - rect.height / 2) / Math.max(window.innerHeight, 1));
      element.style.setProperty("--scene-x", String(fine.matches ? x : 0));
      element.style.setProperty("--scene-y", String(fine.matches ? y : 0));
      element.style.setProperty("--scene-scroll", String(progress));
    }
    function schedule() {
      if (!frame && visible && !reduced.matches) frame = requestAnimationFrame(update);
    }
    function pointer(event: PointerEvent) {
      if (!fine.matches || reduced.matches || event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      x = clamp((event.clientX - rect.left) / Math.max(rect.width, 1) * 2 - 1);
      y = clamp((event.clientY - rect.top) / Math.max(rect.height, 1) * 2 - 1);
      schedule();
    }
    function leave() { x = 0; y = 0; schedule(); }
    function preference() {
      x = 0; y = 0;
      if (reduced.matches) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0; reset();
      } else schedule();
    }
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else { if (frame) cancelAnimationFrame(frame); frame = 0; x = 0; y = 0; }
    });
    observer?.observe(element);
    element.addEventListener("pointermove", pointer, { passive: true });
    element.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", preference);
    fine.addEventListener("change", preference);
    schedule();
    return () => {
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", pointer);
      element.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", preference);
      fine.removeEventListener("change", preference);
      reset();
    };
  }, []);
  return <div ref={root} className={`pda-spatial-scene ${className}`}>{children}</div>;
}
