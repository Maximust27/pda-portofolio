"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function FullWidthRibbon({ text, pauseLabel, resumeLabel }: { text: string; pauseLabel: string; resumeLabel: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tracks = Array.from(element.querySelectorAll<HTMLElement>("[data-ribbon-track]"));
    function measure() {
      tracks.forEach((track, index) => {
        const group = track.firstElementChild;
        if (group) track.style.setProperty("--ribbon-duration", `${Math.max(12, group.getBoundingClientRect().width / (index === 0 ? 75 : 60))}s`);
      });
    }
    function preference() { setReady(!reduced.matches); }
    preference();
    measure();
    const size = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    tracks.forEach((track) => { if (track.firstElementChild) size?.observe(track.firstElementChild); });
    const visibility = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => { element.dataset.ribbonVisible = String(entry.isIntersecting); });
    if (!visibility) element.dataset.ribbonVisible = "true";
    visibility?.observe(element);
    reduced.addEventListener("change", preference);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      size?.disconnect();
      visibility?.disconnect();
      reduced.removeEventListener("change", preference);
      window.removeEventListener("resize", measure);
      delete element.dataset.ribbonVisible;
    };
  }, []);

  return (
    <div ref={root} className="pda-full-ribbon" data-playing={ready && !paused}>
      <div aria-hidden="true" className="pda-ribbon-bands">
        {[0, 1].map((band) => (
          <div className="pda-ribbon-band" data-band={band} key={band}>
            <div className="pda-ribbon-track" data-ribbon-track>
              {[0, 1].map((group) => (
                <div className="pda-ribbon-group" key={group}>
                  {[0, 1, 2, 3, 4, 5].map((i) => <span className="type-code" key={i}>PDA. / {text} ✦</span>)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {ready && <div className="pda-ribbon-control"><button type="button" className="pda-ribbon-toggle squircle type-control pda-transition" data-shape="control" aria-label={paused ? resumeLabel : pauseLabel} onClick={() => setPaused((value) => !value)}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button></div>}
    </div>
  );
}
