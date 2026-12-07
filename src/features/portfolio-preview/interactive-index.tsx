"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

type Entry = { slug: string; title: string; summary: string; stack: string; href: string; action: string };

export function InteractiveIndex({ entries, previewLabel }: { entries: readonly Entry[]; previewLabel: string }) {
  const [active, setActive] = useState(0);
  const current = entries[active] ?? entries[0];
  if (!current) return null;
  return (
    <div className="pda-art-index-grid">
      <div className="pda-art-index-preview" aria-hidden="true">
        <div className="pda-art-index-sheet" data-project={current.slug} key={current.slug}>
          <div className="pda-art-sheet-meta type-code"><span>PDA. / WORK</span><span>{String(active + 1).padStart(2, "0")}</span></div>
          <div className="pda-art-sheet-art"><span className="pda-art-sheet-number type-display-hero">{String(active + 1).padStart(2, "0")}</span><span className="wordmark type-h2">{current.title}</span></div>
          <div className="pda-art-sheet-meta type-caption"><span>{current.stack}</span><span>+</span></div>
        </div>
        <p className="type-caption text-secondary-text">{previewLabel}</p>
      </div>
      <ol className="pda-art-index-list">
        {entries.map((entry, index) => (
          <li key={entry.slug}>
            <a href={entry.href} className="pda-art-index-row pda-transition" data-active={index === active}
              onPointerEnter={(event) => { if (event.pointerType !== "touch" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(index); }}
              onFocus={() => setActive(index)}>
              <span className="type-code text-secondary-text">{String(index + 1).padStart(2, "0")}</span>
              <span className="pda-art-index-copy"><span className="type-h3">{entry.title}</span><span className="type-small text-secondary-text">{entry.summary}</span><span className="type-caption text-secondary-text">{entry.stack}</span></span>
              <span className="pda-art-index-action type-control"><span>{entry.action}</span><ArrowUpRight aria-hidden="true" /></span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
