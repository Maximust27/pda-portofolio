# PDA. — Phase 03B: Cinematic Editorial × Creative Engineering

## Source review, 2026-12-07
The original two uploaded design references and 40.3-second Komlabs recording were reopened (video sampled across the timeline).
- desain1.webp: dominant portrait with curved small project imagery, asymmetric text, central manifesto, layered featured work, project index/gallery. Extract work-derived film, not the creator's identity.
- desain2.webp: full-width cinematic portrait, headlines on left/right, sparse editorial space/rules, work index paired with preview, diagonal graphic bands and lower portrait/image composition. Extract spatial balance and chapter rhythm.
- 20261207-0249-14.5865828.mp4: visible bright/dark section contrasts, layered people/media cards, changing layouts during scroll, graphic elements and testimonial movement. These observations do not establish Komlabs' internal animation libraries. Transfer energy and progressive layering, not its bright brand colors.
- No reference media, third-party portrait or brand artwork is copied.

## Implementation
- /{locale}/prototype/art-direction is development only; /{locale}/prototype remains a structural comparison. Both link to each other. No change to public homepage design or publication status.
- Full-width cinematic theme-derived lighting, asymmetric hero around 3:4 portrait aperture, five-frame CSS-perspective film with bounded pointer/scroll movement. Portrait/screenshots still require approval. Typographic frames are clearly marked layout specimens, not fabricated dashboards.
- Editorial manifesto; Flowmerce layered inventory/POS/finance panels; five-project index with bounded preview switching on hover/focus, direct links on touch. Crossed scroll-linked graphic bands, connection and oversized PDA. wordmark. Original Flowmerce draft case study reused; other project links point to their repositories.
- Shared responsive layout, controls, palette, type scale, and four-language messages. Spanish or other unselected locales are not added. German/Japanese still need human review.
- SpatialScene uses CSS and DOM events, one queued RAF per update, offscreen suspension, media-query checks and teardown. Static fallback, no scroll hijacking, no new dependencies. JS-disabled navigation remains available; native scroll unchanged.
- Review viewport widths, both palettes, keyboard, touch, zoom, no-JS, reduced motion, actual image crop and permission. Build/browser checks pending.

## Phase 05 technology
CSS 2.5D and GSAP ScrollTrigger first for actual Engineering Film and feature choreography. Evaluate Three.js + React Three Fiber specifically for curved film, depth and camera motion if the prototype demonstrates visible benefit and passes the budget. HTML text, links and project list remain outside canvas. Lazy load, adaptive DPR, offscreen suspension, disposal, WebGL failure/reduced-motion static fallback. Motion owns independent UI transitions; GSAP owns timeline/scroll, no overlapping property ownership. No GSAP/Motion/WebGL implementation or performance measurements yet. Native scroll first; optional Lenis only if QA justifies it.

## Gate
Review art direction with actual approved portrait and project screenshots; no final layout approval or browser QA claimed. Production prototype 404, noindex, lint/typegen/tsc/build and first-paint regression checks required. Phase 04 creates complete public pages with published-only content; Phase 05 creates final motion. Keep unapproved material internal.
