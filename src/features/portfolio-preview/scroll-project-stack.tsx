"use client";

import Image from "next/image";
import type { LocalMedia } from "@/features/portfolio/content";
import { ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Entry = { slug: string; title: string; summary: string; problem: string; solution: string; stack: readonly string[]; href: string; action: string; image?: LocalMedia };
type StoryLabels = { problem: string; solution: string; stack: string };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const number = (index: number) => String(index + 1).padStart(2, "0");

// A reversible circular stack: the outgoing front card peels sideways,
// moves behind the other cards, and settles at the back. No click or hover
// is involved in changing the active project.
export function getDeckPose(index: number, progress: number, count: number) {
  const front = Math.floor(progress);
  const phase = progress - front;
  const rank = (index - front + count) % count;
  const depth = Math.min(rank === 0 ? (count - 1) * phase : rank - phase, 4);
  const peel = rank === 0 ? Math.sin(Math.PI * phase) : 0;
  return {
    x: depth * 3.4 + peel * 43,
    y: -depth * 3.2 - peel * 13,
    rotation: depth * 1.8 + peel * 19,
    scale: 1 - depth * .045,
    z: rank === 0 && phase < .55 ? count + 1 : rank === 0 ? 0 : count - rank,
    opacity: 1 - depth * .045,
  };
}

function DeckArtwork({ entry, index }: { entry: Entry; index: number }) {
  return (
    <div className="pda-deck-artwork" data-project={entry.slug}>
      <div className="pda-deck-meta type-code"><span>PDA. / WORK</span><span>{number(index)}</span></div>
      <div className="pda-deck-graphic">
        {entry.image ? <Image className="pda-deck-photo" src={entry.image.src} alt="" width={entry.image.width} height={entry.image.height} sizes="(max-width: 767px) 90vw, 640px" /> : <>
        <span className="pda-deck-number type-display-hero">{number(index)}</span>
        <span className="wordmark type-h2">{entry.title}</span>
        </>}
      </div>
      <div className="pda-deck-meta type-caption"><span>{entry.title}</span><span>+</span></div>
    </div>
  );
}

export function ScrollProjectStack({ entries, labels, previewLabel }: { entries: readonly Entry[]; labels: StoryLabels; previewLabel?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    const sticky = stage.current;
    if (!element || !sticky || entries.length < 2) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 360px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = Array.from(element.querySelectorAll<HTMLElement>("[data-deck-card]"));
      const steps = Array.from(element.querySelectorAll<HTMLElement>("[data-deck-step]"));
      if (cards.length !== entries.length || steps.length !== entries.length) return;
      element.dataset.stackEnhanced = "true";
      const state = { progress: 0 };
      let points: number[] = [];
      let active = -1;
      let refreshFrame = 0;

      function measure() {
        if (!sticky) return;
        const top = Number.parseFloat(getComputedStyle(sticky).top) || 0;
        const viewport = window.innerHeight;
        // On mobile the sticky picture is above the story, not beside it.
        const line = window.innerWidth < 768
          ? Math.min(viewport - 48, top + sticky.offsetHeight + Math.max(0, viewport - top - sticky.offsetHeight) / 2)
          : Math.min(viewport - 48, top + sticky.offsetHeight / 2);
        points = steps.map((step) => {
          const rect = step.getBoundingClientRect();
          return window.scrollY + rect.top + rect.height / 2 - line;
        });
      }

      function targetProgress() {
        const scroll = window.scrollY;
        if (!points.length || scroll <= points[0]) return 0;
        for (let i = 1; i < points.length; i += 1) {
          if (scroll <= points[i]) return i - 1 + clamp((scroll - points[i - 1]) / Math.max(points[i] - points[i - 1], 1), 0, 1);
        }
        return entries.length - 1;
      }

      function render() {
        const p = clamp(state.progress, 0, entries.length - 1);
        cards.forEach((card, index) => {
          const pose = getDeckPose(index, p, cards.length);
          card.style.transform = `translate3d(${pose.x}%, ${pose.y}%, 0) rotate(${pose.rotation}deg) scale(${pose.scale})`;
          card.style.zIndex = String(pose.z);
          card.style.opacity = String(pose.opacity);
        });
        const next = Math.round(p);
        if (next !== active) {
          active = next;
          steps.forEach((step, i) => { step.dataset.active = String(i === next); });
          if (counter.current) counter.current.textContent = number(next);
        }
      }

      const move = gsap.quickTo(state, "progress", { duration: .24, ease: "power2.out", onUpdate: render });
      const trigger = ScrollTrigger.create({
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        onUpdate: () => move(targetProgress()),
        onRefresh: () => {
          measure();
          move.tween.pause();
          state.progress = targetProgress();
          render();
        },
      });
      measure();
      state.progress = targetProgress();
      render();

      const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
        if (!refreshFrame) refreshFrame = requestAnimationFrame(() => { refreshFrame = 0; ScrollTrigger.refresh(); });
      });
      observer?.observe(element);
      observer?.observe(sticky);

      return () => {
        observer?.disconnect();
        if (refreshFrame) cancelAnimationFrame(refreshFrame);
        trigger.kill();
        move.tween.kill();
        delete element.dataset.stackEnhanced;
        cards.forEach((card) => {
          card.style.removeProperty("transform");
          card.style.removeProperty("z-index");
          card.style.removeProperty("opacity");
        });
        steps.forEach((step) => { delete step.dataset.active; });
        if (counter.current) counter.current.textContent = "01";
      };
    });
    return () => media.revert();
  }, [entries.length]);

  return (
    <div ref={root} className="pda-scroll-deck">
      <div ref={stage} className="pda-deck-stage" aria-hidden="true">
        <div className="pda-deck-stage-header type-code"><span>PDA. / SELECTED WORK</span><span><span ref={counter}>01</span> / {String(entries.length).padStart(2, "0")}</span></div>
        <div className="pda-deck-stack">
          {entries.map((entry, index) => (
            <div key={entry.slug} className="pda-deck-card squircle" data-shape="sm" data-deck-card>
              <DeckArtwork entry={entry} index={index} />
            </div>
          ))}
        </div>
        {previewLabel && <p className="type-caption text-secondary-text">{previewLabel}</p>}
      </div>
      <ol className="pda-deck-stories">
        {entries.map((entry, index) => (
          <li key={entry.slug} data-deck-step className="pda-deck-step">
            <div className="pda-deck-inline-media squircle" data-shape="sm" aria-hidden="true"><DeckArtwork entry={entry} index={index} /></div>
            <div className="pda-deck-story-content pda-stack" data-gap="normal">
              <p className="type-code text-secondary-text">{number(index)} / {String(entries.length).padStart(2, "0")}</p>
              <h3 className="type-display-section">{entry.title}</h3>
              <p className="type-lead">{entry.summary}</p>
              <dl className="pda-deck-details">
                <div className="pda-deck-detail">
                  <dt className="type-label text-secondary-text">{labels.problem}</dt>
                  <dd className="type-body">{entry.problem}</dd>
                </div>
                <div className="pda-deck-detail">
                  <dt className="type-label text-secondary-text">{labels.solution}</dt>
                  <dd className="type-body">{entry.solution}</dd>
                </div>
                <div className="pda-deck-detail">
                  <dt className="type-label text-secondary-text">{labels.stack}</dt>
                  <dd>
                    <ul className="pda-deck-technologies" role="list">
                      {entry.stack.map((technology) => <li key={technology} className="pda-stack-tag squircle type-code" data-shape="xs">{technology}</li>)}
                    </ul>
                  </dd>
                </div>
              </dl>
              <a className="pda-deck-link pda-link type-control" href={entry.href}>{entry.action}<ArrowUpRight aria-hidden="true" /></a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
