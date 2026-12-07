"use client";

import Image from "next/image";
import type { LocalMedia } from "@/content/media-types";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Cluster, Container } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";

type Project = { slug: string; title: string; image?: LocalMedia };
type Labels = {
  chapter: string;
  role: string;
  focus: string;
  intro: string;
  github: string;
  portrait?: string;
  film?: string;
  media?: string;
  scroll: string;
  explore: string;
  contact: string;
};

function FilmFrame({ project, index, angle }: { project: Project; index: number; angle: number }) {
  return (
    <div className="pda-signature-film-frame" style={{ "--face-angle": `${angle}deg` } as CSSProperties}>
      <div className="pda-signature-film-face" data-project={project.slug}>
        <div className="pda-signature-film-image">
          {project.image ? <Image className="pda-film-screenshot" src={project.image.src} alt="" width={project.image.width} height={project.image.height} sizes="220px" /> : <>
          <span className="pda-signature-film-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="pda-signature-film-title">{project.title}</span>
          </>}
        </div>
      </div>
      <div className="pda-signature-film-face pda-signature-film-back" data-project={project.slug}>
        <div className="pda-signature-film-image" />
      </div>
    </div>
  );
}

// No GPU canvas or new dependency yet: ten tangent faces form a continuous
// 3D film orbit. The central artwork uses the owner-approved portrait or fallback.
// GSAP owns scroll values; pointer changes only the camera; CSS owns opening.
export function SignatureHero({ name, projects, labels, notice, portrait = null, portraitMask, links, workHref = "#work" }: { name: string; projects: readonly Project[]; labels: Labels; notice: ReactNode; portrait?: LocalMedia | null; portraitMask?: string; links: { github: string; linkedin: string }; workHref?: string }) {
  const hasCutout = Boolean(portrait && portraitMask);
  const [firstName, ...remainingNames] = name.split(" ");
  const firstScreen = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const camera = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const exit = useRef<HTMLDivElement>(null);

  // The notice participates in normal layout. Measure only the shared
  // header so wrapping/localized notices need no hard-coded height.
  useLayoutEffect(() => {
    const screen = firstScreen.current;
    const header = document.querySelector<HTMLElement>(".pda-site-header");
    if (!screen || !header) return;
    function measure() {
      if (screen && header) screen.style.setProperty("--signature-header-height", `${header.getBoundingClientRect().height}px`);
    }
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(header);
    window.addEventListener("resize", measure, { passive: true });
    measure();
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      screen.style.removeProperty("--signature-header-height");
    };
  }, []);

  useEffect(() => {
    const element = root.current;
    const cameraElement = camera.current;
    const orbitElement = orbit.current;
    const exitElement = exit.current;
    if (!element || !cameraElement || !orbitElement || !exitElement) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const animation = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });
      animation
        .fromTo(orbitElement, { "--orbit-turn": "-15deg", "--orbit-lift": "0px" }, {
          "--orbit-turn": "49deg", "--orbit-lift": "12px", duration: 1, ease: "none",
          immediateRender: false,
        }, 0)
        .fromTo(exitElement, { "--scene-scale": 1, "--exit-lift": "0px" }, {
          "--scene-scale": 0.86, "--exit-lift": "-20px", duration: 1, ease: "none",
          immediateRender: false,
        }, 0);

      return () => {
        animation.scrollTrigger?.kill();
        animation.kill();
        orbitElement.style.removeProperty("--orbit-turn");
        orbitElement.style.removeProperty("--orbit-lift");
        exitElement.style.removeProperty("--scene-scale");
        exitElement.style.removeProperty("--exit-lift");
      };
    });
    media.add("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const rotateY = gsap.quickTo(cameraElement, "rotationY", { duration: 0.7, ease: "power3.out" });
      const rotateX = gsap.quickTo(cameraElement, "rotationX", { duration: 0.7, ease: "power3.out" });
      function pointer(event: PointerEvent) {
        if (!element || event.pointerType === "touch") return;
        const rect = element.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / Math.max(rect.width, 1) * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / Math.max(rect.height, 1) * 2 - 1));
        rotateY(x * 4);
        rotateX(y * -2.5);
      }
      function leave() { rotateY(0); rotateX(0); }
      element.addEventListener("pointermove", pointer, { passive: true });
      element.addEventListener("pointerleave", leave);
      return () => {
        element.removeEventListener("pointermove", pointer);
        element.removeEventListener("pointerleave", leave);
        rotateY.tween.kill();
        rotateX.tween.kill();
        gsap.set(cameraElement, { clearProps: "transform" });
      };
    });
    return () => media.revert();
  }, []);

  // Repeat eligible artwork to keep the orbit geometry stable even if only
  // a subset of projects is approved for a locale. Five works use ten faces.
  const frames = projects.length ? Array.from({ length: Math.ceil(10 / projects.length) * projects.length }, (_, index) => projects[index % projects.length]) : [];
  const count = Math.max(frames.length, 3);
  const faceRatio = 2 * Math.tan(Math.PI / count);

  return (
    <div ref={firstScreen} className="pda-signature-first-screen">
      {notice}
    <section ref={root} className="pda-signature-hero" aria-labelledby="signature-name">
      <Container className="pda-signature-inner">
        <div className="pda-signature-title">
          <p className="type-code text-secondary-text">{labels.chapter} — PDA.</p>
          <h1 id="signature-name" className="type-display-hero pda-identity-name">
            <span className="pda-signature-name-mask"><span>{firstName}</span></span>
            <span className="pda-signature-name-mask"><span>{remainingNames.join(" ")}</span></span>
          </h1>
          <p className="type-lead pda-signature-focus">{labels.focus}</p>
          <p className="type-body pda-signature-intro">{labels.intro}</p>
          <div className="pda-signature-links"><a className="pda-link type-control" href={links.github}>{labels.github}<ArrowUpRight aria-hidden="true" /></a><a className="pda-link type-control" href={links.linkedin}>LinkedIn<ArrowUpRight aria-hidden="true" /></a></div>
        </div>

        <figure className="pda-signature-visual" style={{ "--orbit-face-ratio": faceRatio } as CSSProperties}>
          <div className="pda-signature-view" aria-hidden="true">
            <div className="pda-signature-exit" ref={exit}>
              <div className="pda-signature-camera" ref={camera}>
                <div className="pda-signature-portrait-plane" data-cutout={hasCutout ? "true" : undefined} style={hasCutout ? { "--portrait-mask": `url("${portraitMask}")` } as CSSProperties : undefined}>
                  <div className="pda-signature-portrait-core" data-image={portrait ? "true" : undefined}>
                    {portrait ? <Image className="pda-hero-portrait-image" src={portrait.src} alt="" width={portrait.width} height={portrait.height} sizes={hasCutout ? "(max-width: 767px) 85vw, (max-width: 1023px) 75vw, 680px" : "(max-width: 767px) 75vw, 500px"} loading="eager" /> : <>
                    <div className="pda-signature-portrait-lines" />
                    <span className="pda-signature-portrait-monogram wordmark">PDA.</span>
                    <span className="pda-signature-portrait-registration type-code">01 / PDA.</span>
                    </>}
                  </div>
                </div>
                <div className="pda-signature-formation">
                  <div ref={orbit} className="pda-signature-orbit">
                    {frames.map((project, i) => (
                      <FilmFrame key={`${project.slug}-${i}`} project={project} index={i % projects.length} angle={i * 360 / count} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="pda-signature-cross pda-signature-cross-left" />
            <div className="pda-signature-cross pda-signature-cross-right" />
          </div>
          {labels.portrait && <figcaption className="pda-signature-caption type-caption text-secondary-text">{labels.portrait}</figcaption>}
        </figure>

        <div className="pda-signature-role">
          {labels.film && <p className="type-code text-secondary-text">{labels.film}</p>}
          <p className="type-display-section">{labels.role}</p>
          <Cluster gap="tight">
            {projects.length > 0 && <ActionLink href={workHref}>{labels.explore}<ArrowDown aria-hidden="true" /></ActionLink>}
            <ActionLink variant={projects.length ? "secondary" : "primary"} href="#contact">{labels.contact}<ArrowUpRight aria-hidden="true" /></ActionLink>
          </Cluster>
        </div>

        <div className="pda-signature-bottom">
          <span className="type-code text-secondary-text">{projects.length ? `01—${String(projects.length).padStart(2, "0")} / PDA.` : "PDA."}</span>
          {labels.media && <span className="type-caption text-secondary-text">{labels.media}</span>}
          <a href="#manifesto" className="pda-signature-scroll type-control pda-link">{labels.scroll}<ArrowDown aria-hidden="true" /></a>
        </div>
      </Container>
    </section>
    </div>
  );
}
