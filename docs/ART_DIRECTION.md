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

## 03B iteration — owner feedback: more visual energy, smooth scroll, contact form

The owner wants a stronger Komlabs-inspired sense of changing composition, not just parallax. This supersedes the previous minimal motion study, without copying the reference. A short sticky Flowmerce chapter (wide viewports only, reduced-motion excluded) changes from overlapping perspective panels to an open three-panel layout as native scroll progresses. The hero film rotates and opens, and the manifesto becomes an accent-colored editorial chapter. SpatialScene now eases scroll/pointer variables using time-based interpolation, with a settling RAF loop, offscreen suspension and cleanup. Native anchor scrolling is smooth except reduced motion. **Wheel smoothing is not yet Lenis**; use the package-manager workflow below. No new images were approved or fabricated.

The owner also requested the same email form as the legacy portfolio. Its actual source uses FormSubmit AJAX (name/email/message). PDA now has a reusable localized ContactForm on the internal art-direction page, using the same public recipient with optional opaque `NEXT_PUBLIC_FORMSUBMIT_ID`, native POST fallback, explicit labels, required/max-length fields, honeypot, provider CAPTCHA left enabled, request timeout, no automatic retries, duplicate-send guard and accepted/error feedback. The form states that submissions go to FormSubmit and may be retained for 30 days. A provider response does not prove inbox delivery. No test submission was sent. Verify service activation on the intended domain, actual delivery, any verification challenge and privacy disclosure before release. Do not publish the old phone number. No application database/mail server or secret is added.

### Dependency handoff
The execution environment could not resolve registry.npmjs.org. Do not hand-edit the lockfile or add a runtime CDN dependency. Owner should stop dev, run `npm install lenis gsap motion` from this branch, commit package.json and package-lock.json, then push. In the next iteration, integrate one Lenis instance with native touch/keyboard and reduced-motion fallback; allow nested menu/form scrolling (data-lenis-prevent hooks are in place), preserve scroll restoration/anchors, and connect Lenis to GSAP's ticker/ScrollTrigger with one clock. Disable CSS smooth behavior when Lenis owns the scroll. Motion handles independent UI transitions. Three.js/R3F remains a targeted decision for actual media film. See https://github.com/darkroomengineering/lenis and https://formsubmit.co/documentation. Verify the installed versions before implementation.

### Validation
Lint/typegen/tsc/build, four locale/theme checks, 320px to wide widths, wide sticky stage start/end, no layout jumps, keyboard/anchor navigation, short viewport and reduced-motion fallback, no-JS form POST and mocked AJAX success/failure/timeout (do not send real test without owner action), deployment test using recipient's own mailbox. No build, browser render or email delivery results claimed. Final creative quality still depends on real approved portrait/screenshots and Phase 05 motion.
