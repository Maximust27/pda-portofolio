<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## PDA. implementation contract

Read `docs/PDA_MASTER_BLUEPRINT.md` before work and `docs/FOUNDATION_STATUS.md` for the current gate. Work phase by phase; do not claim unexecuted checks passed. Keep Next.js generated instructions above intact.

- Use semantic tokens from src/styles; global type roles, 4-point spacing, editorial grid, and squircle progressive enhancement. No ad hoc page-level font, colors, padding, gap or radius. Art-directed exceptions must be documented.
- Server Components by default. Add client boundaries only for necessary interactivity. Keep primary content in semantic HTML and respect reduced motion.
- EN/ID/DE/JA must share hierarchy and layout; use Japanese optical adjustments and German wrapping. Theme default is system; the PDA theme store persists explicit choices using the pda-theme storage key. Use the server-only bootstrap via useServerInsertedHTML; never render raw script tags in the client tree. CSS resolves system appearance. The next-themes dependency is superseded by this lightweight equivalent (see foundation log). Localized pages use the [locale] root layout and statically generated explicit locale URLs. Keep the deterministic / → /en redirect and do not add locale-detection middleware. Use next-intl dictionaries for user-facing UI; update every locale together. Preserve same-page locale links and verify routes exist. Use the shared Dropdown choice-menu primitive for interactive selection, with global shape, spacing, focus and motion tokens; use real links for navigation.
- Keep preview development-only and unfinished site noindex. Do not publish invented project metrics, personal information, unapproved portrait, or placeholder case studies.
- No paid dependencies or unnecessary backend. Commit package and lockfile together when adding dependencies. Validate lint, types, production build and browser checks before release.

- Follow `docs/PROJECT_AUDIT.md` and `docs/CASE_STUDY_TEMPLATE.md` for content. Use published-only project selectors in public routes and metadata. Do not expose draft copy, unapproved images, unpublished locales or unverified outcomes. Do not interpret GitHub account authorship as confirmed sole contribution. Validate project image files at build time when Work routes are introduced.

- Review `docs/VISUAL_PROTOTYPE.md` before composing public pages. Keep prototype routes gated to development, draft data isolated, placeholder media explicitly labeled, and navigation links limited to actual destinations. Reuse shared header/footer, action, section and project components with global visual tokens. Do not introduce heavy animation until static composition and content are approved.

- Follow `docs/ART_DIRECTION.md` for Phase 03B art direction; all development prototype routes remain internal. Keep decorative spatial motion separate from accessible HTML, and evaluate WebGL only after evidence of visual benefit and performance checks.

- Owner approved a contact form (name/email/message only; Formspree supersedes FormSubmit in Phase 08) as an exception to the earlier no-form v1 policy. Use the shared ContactForm, preserve disclosure, CAPTCHA/honeypot and direct email fallback, verify activation/delivery without claiming untested success. Native scrolling remains baseline; install Lenis/GSAP/Motion with npm-generated lockfile before integrating. Preserve native touch/keyboard and reduced motion.

- Selected Work uses scroll-driven card selection (not hover/click). Keep actual project links separate, all stories in DOM, and static fallback available. Use the single route-scoped Lenis runtime with GSAP ticker; do not duplicate scroll ownership. Repeating ribbons must cover the viewport and support pause/reduced motion. Footer uses foreground overlap: keep footer in normal flow above the closing main chapter, briefly stick only that chapter once 50% of the actual footer height is visible, bound overlap to remaining visible space, compensate the overlap in flow, and disable the hold during contact focus or reduced motion. Do not restore the reverse sticky-bottom footer or add a separate scroll animation loop.

- The owner selected signature hero B as the sole art direction at `/prototype/signature-hero`. Hero A is retired; `/prototype/art-direction` is a development-only compatibility redirect. Preserve all lower sections and the single scroll runtime. Treat orbit as decorative and preserve actual text/links, reduced motion and fallback. Do not pass off CSS perspective or placeholder graphics as Three.js or real portrait/screenshots. See `docs/ART_DIRECTION.md`.

- Phase 04A actual routes and release gates are described in `docs/PHASE_04.md`. The real homepage shares Signature Hero. Local development may inspect clearly labeled project drafts; production builds must use published-only selectors and omit unavailable routes/sections. Preserve locale-safe fallbacks and noindex. Register only owner-approved media derivatives, never raw portraits or unapproved screenshots. Do not fabricate Experience/CV or publish contact claims without verification.

- Follow `docs/MAINTENANCE.md`: production composition lives under `features/portfolio/home` and `motion`; preview-only wrappers must not be imported by production features. Change a project's source record in `content/projects/entries/`, preserve catalog order and publication rules. Use shared SiteShell and profile config. Run `npm run check`, `npm run build`, `npm run test:smoke` before release and the locked Playwright suite when installed. Do not claim skipped browser or zero-asset checks are completed. Do not hand-edit dependency lock data.

- Footer scroll stability: do not put `data-lenis-prevent` on the entire contact form; use the runtime's targeted overflowing-textarea guard and preserve native nested navigation. Keep the pure `footer-geometry.ts` calculation, no scroll-driven footer JS loop, bounded 50%-entry overlap, focus/reduced-motion fallback, and regression tests.

- Owner locked visual and interaction baseline on 2026-12-07 (merged PR #7, main 7134c03). Respect the accepted Hero B, selected-work story, ribbon, contact and 50%-delayed foreground footer. Do not redesign, add Home sections or introduce a new rendering engine without explicit owner approval. Continue content/media integration, verified Experience/CV and release work while preserving design intent; fix bugs/accessibility/performance as needed. Core CI passed; Playwright and actual media verification remain pending. See `docs/ART_DIRECTION.md` and `docs/PHASE_04.md`.

- Owner supersedes the earlier strict visual freeze only for the editorial flow refinement in `docs/ART_DIRECTION.md`. Implement the requested website changes in code, not generated mockups. Use actual approved images and existing motion; keep a restrained monochrome composition, direct locale/theme header controls, complete mobile navigation, and publication/QA gates. Do not introduce visual filler or new rendering dependencies without owner approval.

- Latest owner decision (2026-12-08): maintain a single localized document per language, not separate interior or prototype routes. Do not restore unused files or duplicate case-study/experience pages. Keep section links derived from visibility, native disclosures, actual header offset, and contact anchor outside sticky stage. Preserve existing motion and release gates; see the final single-page section in ART_DIRECTION.md.

- Release preparation: use the source-controlled launch flag and verified HTTPS origin, maintain preview noindex, and test security headers, metadata and contact with the actual browser. Confidential internship project is only referred to as one project under NDA; never add its details. Use the CSS-only bounded entry animation and current-section anchor indicator. No forced dependency updates or hand-edited lockfiles. See docs/RELEASE.md.

- Phase 07: browser/axe/Sharp/Lighthouse dependencies are locked and mandatory CI is enabled. Use npm ci; never restore removed unused animation/theme/class helper dependencies without a demonstrated need. Do not weaken tests to achieve green checks. Contact tests must mock provider traffic. Performance measurements on prelaunch production exclude draft content; rerun after approval. See docs/PHASE_07.md.

- Phase 08: owner approved publication of the five selected projects, career/internship, approved portrait/screenshots and EN/ID/DE/JA copy. NDA stays confidential. The FormSubmit host returned HTTP 521 on the owner's test; owner approved Formspree migration and supplied its public form ID. Use the existing fetch implementation and native POST fallback, never send live submissions from CI. No publication flags, indexing, production deployment or paid service activation until release gates are satisfied. See docs/PHASE_08.md.
