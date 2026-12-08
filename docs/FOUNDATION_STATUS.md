# PDA. — Foundation delivery log

## Phase 01A — Global visual foundation

Scope: tokens, typography roles, locale-specific specimens, layout primitives, squircle fallback, basic UI, and a development-only specimen. This is not the final homepage.

- Source: `docs/PDA_MASTER_BLUEPRINT.md` sections 03, 11–13, 16.
- CSS owns visual tokens. The 4-point scale and responsive 4/8/12 grid are implemented centrally.
- Geist Sans/Mono and Noto Sans JP use next/font. Japanese font preloading is disabled; check actual glyph coverage and downloads in the browser.
- The preview lives at `/design-system` only during development. Production returns notFound; all current pages are noindex until verified release content exists.
- System appearance follows CSS prefers-color-scheme; preview displays both explicit themes. Persisted theme preference, next-intl routes, language switcher and theme switcher are Phase 01B.
- No additional dependencies were introduced. Existing package.json and lockfile remain unchanged.
- No portrait or project content has been invented.

## Review / quality gates (pending execution)

Run on the actual checkout:

```sh
npm ci
npm run lint
npx tsc --noEmit
npm run build
npm run dev
```

Open http://localhost:3000/design-system and review 320, 390, 768, 1024 and 1440px widths; both system themes; all four language specimens; font loading; keyboard focus; and squircle fallback. Test the production server to confirm the preview is unavailable. Then review Safari/Firefox and browser reduced-motion settings.

Implementation is committed for review, not certified as passing: the GitHub connector cannot execute the project's installed Next.js CLI, fetch build-time fonts, or run browser checks in this session. Check installed framework docs in node_modules before continuing; reconcile any version-specific changes. Do not mark Phase 01A accepted until the checks pass.

## Next phase — 01B

Install next-intl and next-themes with an updated lockfile using npm; implement four locale routes and HTML lang, persistent light/dark/system switching, and localized controls; verify static rendering and hydration. Then audit project content, design prototype, and creative development. Keep noindex until production content is complete.

## Phase 01B — Locale and appearance foundation

Implementation delivered for review on the existing dependency branch. Phase 01A PR #1 was merged by the owner; the Windows dependency lock was resolved by stopping the dev server per owner report. Lint, typecheck, build and browser test results have not been independently confirmed.

- Dependencies and npm lockfile installed and committed by the owner. No manual lockfile changes.
- English, Indonesian, German and Japanese root layouts use one shared route segment, validated locale, `generateStaticParams`, correct HTML lang, localized metadata and next-intl dictionary loading. Next 16.3+ root params API avoids locale middleware; this must be verified on installed Next 16.5.0.
- Root redirect: / to /en, always. Explicit locales are not automatically redirected; unsupported locale must return 404.
- Language controls link to the same existing page in each language. No flag-only selection, cookies or geo detection. Home UI and controls translated; German and Japanese text is provisional pending review.
- next-themes writes the resolved appearance to data-theme, with system as default and pda-theme localStorage preference. The selector waits until hydration; controls use shared spacing and squircle tokens. No JS is required for baseline system colors or language links.
- Global CSS still owns all palettes, typography and shape tokens; no duplicate theme palettes.
- Internal preview: /en/design-system, /id/design-system, /de/design-system, /ja/design-system only in development. Old /design-system redirects to /en/design-system only in development. The specimen instructions are intentionally English and marked lang=en; navigation controls and specimens exercise other locales.
- All current content remains noindex; final canonical host, hreflang, sitemap, and SEO release configuration are not yet implemented. No final portfolio homepage yet.

### Phase 01B validation (pending)

Stop the dev server before npm ci on Windows. Run `npm ci`, `npm run lint`, `npx next typegen`, `npx tsc --noEmit`, `npm run build`, then `npm run dev` (or use `npm run start` after build for production checks).

Check build output: all four locale homepage paths should be prerendered, not dynamically rendered. Verify / redirects to /en, correct HTML lang and localized title at each route, unknown locale returns 404, locale change retains current page, keyboard focus, no overflow at 320/390/768/1024/1440 px, German word wrapping and Japanese glyphs/line spacing. Verify appearance selection persists after reload and switching locale, system follows OS, no hydration warnings, no first-paint flash in production, and internal preview returns 404 in production. Inspect actual HTML and browser network for font behavior. Confirm Next's installed framework docs and next-intl root params behavior. If there is an ESLint peer warning, distinguish warnings from actual lint failures; do not force dependency resolution.

### Next phase — 02

After Phase 01B validation and review: audit public project repositories and existing portfolio, document evidence and contributions, select strongest nonredundant work, identify missing project assets, then build typed content manifest and case-study structure. Do not invent screenshots, metrics or personal claims.

### Phase 01B follow-up — theme script compatibility and Dropdown

The owner reported a React console error from next-themes 0.4.6 with Next.js 16.5.0 / React 19.3.1. Upstream issues #385, #387 and #397 document the script-rendering problem, including locale layout remounts. The blueprint allows an equivalent lightweight theme implementation.

- Replaced the active next-themes provider with the internal PDA theme store, preserving the existing `pda-theme` localStorage key and system/light/dark preferences. The root data-theme now stores the preference (system/light/dark), not the resolved theme. CSS resolves system live via prefers-color-scheme. No runtime request data or new dependencies.
- The fixed bootstrap is emitted with Next.js `useServerInsertedHTML` during initial server rendering, not returned as a client script element. The client store uses useSyncExternalStore, restores the current preference on locale remount and listens for cross-tab storage updates. Blocked storage degrades to an in-session choice.
- `Dropdown` is a reusable client choice-menu primitive with icon slots, checked item, balanced horizontal padding, keyboard arrows/Home/End/Enter/Space/Escape/Tab, typeahead, and outside dismissal. ThemeSwitcher uses it. The design is driven by existing tokens and squircle fallback. No language links were replaced: real hrefs remain important for navigation and crawlability.
- The superseded next-themes package is left installed in package.json and lockfile for now; remove with `npm uninstall next-themes` on a real npm checkout after this fix is validated, committing both files. No hand-edited lockfile.
- Review the popup near viewport edges before integrating into final navigation; this baseline is anchored below the trigger and does not yet implement collision-aware placement.
- Validation pending: lint, typegen/types, production build; hard refresh and client-switch all locales with DevTools open; assert no script warning, no hydration error, no visible flash; theme persistence, cross-tab sync, OS change in system mode, blocked storage fallback. Test dropdown with mouse, touch, keyboard and a screen reader, including reduced motion, 320px viewport and both themes. Confirm static rendering remains intact.

References: https://github.com/pacocoursey/next-themes/issues/385, https://github.com/pacocoursey/next-themes/issues/387, https://github.com/pacocoursey/next-themes/issues/397, https://nextjs.org/docs/app/guides/css-in-js (server HTML insertion).

### Phase 01B follow-up — first-paint theme indicator

The owner reported that the saved palette stays correct on hard refresh, but the dropdown label briefly shows System before changing to the stored choice. The server snapshot intentionally returns system because server-rendered HTML cannot read browser storage. Changing that snapshot to read localStorage would risk a hydration mismatch.

- Keep the deterministic server snapshot and existing server-only bootstrap. ThemeSwitcher supplies a reusable optional Dropdown value-content slot containing all three localized labels/icons in identical server/client markup.
- CSS uses the root data-theme preference to display only the correct value; inactive values use display:none. This makes the displayed value follow the same root preference as the palette before hydration. The generic Dropdown default rendering is unchanged. Interactive checked state continues to use the subscribed React store.
- No extra scripts, storage reads, dependencies, cookies, skeletons, timers, hydration suppression or dynamic server rendering introduced.
- Verify in production and development: set OS dark, choose Light, hard reload with cache disabled and CPU/network throttling; invert the combination, test System, all four locales, cross-tab changes and blocked storage. Check visible label/icon, accessible button name, checked item, background, console, and layout. Browser/build validation is pending.

### Phase 02 — Content curation

PR #2 was merged by the owner at 2bf9a71. The owner reported that saved theme and label behave acceptably, with a small hard-refresh twitch remaining; retain as a production profiling/polishing item. Build/browser test results remain unverified in this session. Phase 02 evidence review, draft localized project catalog, publication selectors and case study contract are documented in [PROJECT_AUDIT.md](PROJECT_AUDIT.md) and [CASE_STUDY_TEMPLATE.md](CASE_STUDY_TEMPLATE.md). No draft project routes or media are published. Owner review and local lint/type/build gates are pending.

Owner decision (2026-12-07): Selected Work contains exactly five launch candidates, in order: Flowmerce, SIPANDU, M-Natsir, EduTalent and Marketplace Kampus. Flowmerce remains the provisional featured candidate; PDA. is a separate future case study, not part of the launch five. This is a curation decision, not permission to publish unreviewed media or claims. All publication gates remain in force.

### Phase 03 — Navigation and visual prototype

PR #3 was merged at 5c99d36, including the owner-confirmed five-project selection. See [VISUAL_PROTOTYPE.md](VISUAL_PROTOTYPE.md) for the development-only four-locale hero, navigation/footer, five-project index and representative Flowmerce case study. Approved portrait/screenshots, contribution confirmation and visual review remain pending. No public project pages or additional dependencies were introduced. Lint, typecheck, production build and browser testing have not been executed by the connector. Phase 01B hard-refresh twitch remains a profiling item.

### Phase 03B — High-fidelity art direction

PR #4 merged at 772de3b. The owner clarified that the structural prototype is not the final layout and agreed to a 2.5D-led art direction with targeted Three.js evaluated for Engineering Film. Original image references and sampled Komlabs recording were inspected. See [ART_DIRECTION.md](ART_DIRECTION.md) for the interactive internal study. Portrait/screenshots, art review, build/browser checks and final GSAP/Motion/WebGL are pending. No new dependencies or published drafts.

### 03B iteration — stronger scroll choreography and contact

Owner requested more visual impact, smooth scrolling and a legacy-style email form. Added a native-scroll sticky feature composition study, eased spatial motion, native anchor smoothing, accent manifesto, reusable four-locale FormSubmit contact form with native POST fallback and explicit privacy disclosure. Registry DNS failed in execution environment, so no dependency or lockfile changes; owner npm install of lenis/gsap/motion is the next integration prerequisite. Browser/build, email activation/delivery, and approved portrait/screenshots remain pending. No email submitted by the connector.

### 03B iteration — scroll deck, ribbon and footer

Owner installed Lenis/GSAP/Motion. Integrated Lenis and ScrollTrigger, scroll-driven reversible five-project deck, responsive full-width right-to-left ribbon with pause, and measured footer reveal. No new dependencies or real images. Old hover-based index retired. Static, reduced-motion and compact-height fallback, contact form and navigation retained. Local build/browser validation pending; PR #5 remains review-only.

### 03B correction — foreground footer overlay

Owner clarified with two Komlabs screenshots that footer must rise above the final main section, not reveal from behind it, and reported stuttering. Replaced FooterReveal with FooterOverlay; footer remains normal-flow foreground, closing Contact chapter briefly sticks with a measured top and compensated overlap. No footer scroll listener or animation loop; focus and reduced-motion/compact fallback. Standalone Chromium geometry specimen checked; actual Next.js build/browser and performance profiling remain pending. Lenis and other creative scenes unchanged.

### 03B refinement — delayed footer overlap

Owner requested ordinary footer entry until half visible, then foreground overlap. Adjusted measured sticky inset and overlap travel, retaining native footer flow, total scroll height, focus and compact/reduced-motion fallback. Standalone Chromium geometry assertions passed in eight viewport/content/preference combinations; complete Next.js build, browser and Lenis profiling remain pending. No dependency changes.

### 03C — experimental signature hero B

Added independent development-only /{locale}/prototype/signature-hero, sharing the existing experience below hero A. Ten CSS 3D tangent faces form a five-project repeating orbit; themed lighting, central graphic placeholder, opening, pointer and scroll choreography. No new dependencies, no WebGL, no actual portrait/project images, no final art approval. Full build/browser/performance checks pending. PR #5 remains open.

### 03C refinement — lighter portrait-first orbit

Hero B selected for further review. Lower/thinner transparent orbit with distinct front/rear opacity and reduced pitch; actual portrait and screenshots pending. Both A and B already shared the latest footer; added route/locale remount key and measurement on layout, fonts and page restoration to avoid stale geometry. The 50% overlap contract is unchanged. Source integration checked; reported footer behavior and complete visual/build validation require local testing.

### 03C — first-screen fit

Hero B now fills the initial viewport with header/notice included, using measured header height and natural notice layout instead of the capped stage-height estimate. Short/compact layouts may grow without clipping content. Hero A and closing overlay remain unchanged. Local visual/build check pending; no dependency changes.

### 03C — owner selects signature hero

Owner approved B and retired A. One art-direction implementation at `/{locale}/prototype/signature-hero`; previous art-direction URL is a development-only redirect. Removed A markup/styles and comparison controls, retained structural specimen separately. No dependency or lower-section changes. Local lint/type/build/browser checks remain pending before merging PR #5.

### Phase 04A — actual portfolio page architecture

Branch stacked on PR #5 at d420096, without merging it. Real Home, Work, dynamic case-study, About and Contact routes use the accepted design and shared contact form; local review shows five draft projects while production is published-only with locale-specific fallback and noindex. Media slots await approved derivatives. Experience/CV withheld pending verified information. No new dependencies. Local lint, typegen, build and browser verification pending. See PHASE_04.md.

### Phase 04A refinement — project-centered capabilities

Removed the standalone Home capabilities section; About retains it. Selected Work now displays the localized summary, problem, solution and full technology stack beside each scroll-linked card, with case-study links for deeper decisions/evidence. Existing scroll logic, fallback, hero, form and footer remain unchanged. No new dependencies or publication approvals. Local visual/build validation pending.

### Phase 04A.1 — architecture and quality gate

Moved production composition/motion out of the preview namespace, split Home into sections and the six unchanged catalog records into per-project files, shared the navigation shell and centralized identity/contact config. Added native unit tests, translation/content/media checks, production HTTP smoke, and Playwright production/review tests. No dependency or visual changes; npm lockfile handoff remains necessary for Playwright and unused dependency cleanup. Full Next lint/type/build/browser CI results pending; no approved media yet. See MAINTENANCE.md.

First PR #7 CI run: dependency installation and lint passed; TypeScript found a nullable element captured by the signature hero pointer callback. Added a defensive guard without altering the animation. npm also reported existing ESLint 10/plugin peer incompatibilities; the npm handoff includes aligning ESLint to 9.x. No full build/browser success claimed until the subsequent run completes.

### Footer stability follow-up

Owner reported intermittent footer stutter. Source inspection found a whole-form Lenis exclusion and the focus-dependent positioning switch. Narrowed the native nested-scroll exemption to an actually overflowing textarea, kept sticky positioning mode with an auto inset during focus, prevented moving overlap elements becoming scroll anchors, and coalesced geometry remeasurement. The 50% threshold and equal spacer/margin remain. Pure geometry unit cases and development browser regressions added. Root cause not reproduced on the owner's device; visual/browser performance verification pending.

### Owner-approved baseline and current verification (2026-12-07)

PR #7 merged into main at 7134c03. The owner confirmed the footer refinement feels good and locked the design/interaction baseline. Main quality job 146474970128 completed successfully: dependency installation, lint/type/unit/content checks, production build and production HTTP smoke tests passed. Chromium installation and both Playwright suites were skipped because the dependency handoff is still outstanding. Actual portrait and project imagery remain unregistered; production project approvals remain pending. This supersedes earlier core-build-pending notes, not browser/asset validation requirements. Next is Phase 04B content and remaining v1 routes.

### Phase 04B — owner inputs and career review

Primary full-stack contribution confirmed for the five selected projects; no release flags changed. Owner-approved generated portrait is ready for an optimized public derivative; actual binary handoff remains pending. Previous CV informs localized Experience review and public LinkedIn link; no original CV or sensitive contact details stored. Experience release locales are empty pending date, responsibility and translation review. No homepage design or motion changes. Project screenshots remain candidates pending individual visual/privacy review.

### Phase 04B — actual media connected

Owner-approved portrait and eight existing project screenshots are registered and checked into the content-finalization branch. All five local review stories have real covers; Flowmerce has four screenshots. Existing design and animation are unchanged except for portrait edge blending and removal of obsolete media-placeholder labels. Draft publication gates remain. Asset build/visual tests must pass before release.

### Phase 04B — editorial flow and direct header controls

Adapted actual source after owner feedback: full-bleed tonal hero, quiet typographic manifesto, real screenshot-led featured stage, lighter scroll deck, diagonal ribbon, portrait-led About, flat contact form and editorial footer. Shared header has direct language and theme controls and mobile navigation row. Existing media and data, Lenis/GSAP runtime, deck poses, footer geometry, publication states and dependencies retained. Core CI and local browser visual review remain required; Playwright remains pending dependency handoff.

## Owner decision — localized single-page portfolio (2026-12-08)

Supersedes the earlier multi-page route and preview plans. One portfolio document per locale: /en, /id, /de, /ja. Header/footer use real fragment links; the brand returns to #home. Work and Experience links exist only when their sections are present. Project case-study details, contribution, engineering, limitations, evidence and gallery are in native expandable sections within Selected Work, with stable #project-{slug} anchors. Experience is part of the document. The sticky header is measured for anchor offset and hero fit; a separate normal-flow #contact marker avoids using a sticky element as the scroll target. Keep existing visual composition, CSS/GSAP/Lenis motion, form, and foreground footer geometry. No new dependencies or generated media. Reduced-motion users retain native instant anchors. Remove retired inner pages, prototype and design-system routes, unused components/assets/styles/translations; keep historical records and reviewed content. Old URLs return 404 (the site has not launched). Production still excludes unapproved projects/locale copies and career content; noindex remains until release approval. The five curated selected projects are the visible work scope; the future/archive source records are retained for later selection. Tests must verify in-document navigation and disclosure behavior as well as the production publication gates. Browser QA and unused npm dependency removal still require the existing dependency handoff; never hand-edit the lockfile.

### UX and release readiness

Owner-corrected internship copy, first-visit PDA. entry, active navigation and SVG favicon implemented. Added launch-gated locale SEO/structured data/sitemap, compatibility CSP and security headers, client contact hardening, separate npm audit CI and Dependabot configuration. New unit, HTTP and browser regression cases. Actual launch domain, publication review, locked dependency handoff, browser validation and contact delivery pending. See docs/RELEASE.md.

### Phase 07 — quality hardening

PR branch feat/final-qa adds locked QA tooling, removes four unused runtime dependencies, requires cross-browser and accessibility checks, tests the contact form without sending mail, coalesces featured-scene layout reads and records prelaunch performance. The actual CI results determine readiness; see PHASE_07.md. Publication flags, launch host and design remain unchanged.
