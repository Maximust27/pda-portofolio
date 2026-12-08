# Release and security checklist

## Phase 05/06 — owner-confirmed internship, UX polish and release preparation (2026-12-08)

The owner corrected PPATK internship to Full-Stack Developer Intern, delivering two projects: M-Natsir and one under NDA. Localized role and description updated. Keep the confidential work unnamed: no client, screenshots, internal technical details, source URLs or metrics. Earlier CV description is superseded. The owner considers the existing content sufficiently accurate; individual publication/translation and third-party permissions are still gated until explicit release approval. No raw CV or confidential records committed.

The opening adopts the legacy portfolio's PDA. masked wordmark, restrained progress-like decorative line and upward curtain, rendered by CSS in the current light/dark/system theme. It runs once per tab, approximately 1.9 seconds (owner-requested slower pacing: a 650ms wordmark reveal, hold through 1140ms, then a 760ms upward curtain), with no fake asset-load wait, no scroll lock and no input interception. Reduced motion, initial fragment links and storage failures bypass it. Native anchors gain a small current-section indicator using a single event-coalesced measurement, with no new animation library. Preserve original hero, deck, footer and single-page composition. The old generic favicon is replaced by an authored vector PDA. mark.

Search readiness: localized title/description, Open Graph, Twitter summary metadata and escaped ProfilePage/Person JSON-LD; optional canonical origin and hreflang; robots/sitemap handlers. Until a verified HTTPS origin is set via PDA_SITE_URL and launchApproved in src/lib/site.ts is deliberately changed, keep noindex/nofollow, no advertised sitemap and no sitemap entries. Preview deployments never index. Robots/noindex are not confidentiality controls; public GitHub and public media are accessible. Search and AI discoverability are not guaranteed by metadata. Actual deployment, search console, canonical URL validation, and content release still pending.

Security baseline: enforce same-origin asset/script default with specific Formspree connection/form destination; forbid frames, plugins, base tags, production unsafe-eval, and unneeded browser permissions; use nosniff, DENY, referrer policy, HSTS (HTTPS only), disable powered-by and production browser source maps, and retain prelaunch X-Robots-Tag. Static Next rendering/bootstrap/GSAP require inline scripts/styles under this compatibility CSP; it is not a strict nonce/hash XSS policy. Avoid converting static pages to per-request rendering solely for a nonce without evaluating cost and performance; assess stricter CSP after browser verification. Contact validation bounds and normalizes browser inputs and rejects honeypot, malformed address and control characters; AJAX omits credentials and refuses redirects. The existing explicit provider verification fallback remains. Client validation and honeypot are not server-side anti-spam or authentication; actual Formspree verification/delivery and provider limits must be tested. The public endpoint/recipient is not secret. No private data or API key in NEXT_PUBLIC variables.

CI adds dependency audits with high/critical failure threshold (including development dependencies) and weekly Dependabot npm/actions updates. Audit output is a point-in-time check, not proof of security. Keep CI read-only, no automatic merge, no forced audit fix. Review GitHub security settings/secret scanning and outstanding advisories before launch. The connector cannot access Dependabot alerts and the editing environment cannot reach npm; do not manually synthesize the lockfile. Remaining dependency cleanup, compatible ESLint version, direct Playwright/Sharp installation and browser suites follow the documented npm handoff. Test actual splash, active nav, both themes, reduced motion, form success/failure, CSP browser console, local/production performance and Vercel HTTPS before release.

## Deployment checklist

- [ ] Confirm publication consent, team/media rights and locale copy for the five projects. Confirm the career record and translations. Do not add NDA details.
- [ ] Complete dependency cleanup and lockfile generation using npm (see MAINTENANCE.md), then run core CI, dependency audit, both browser suites and actual-device QA.
- [ ] Verify security headers and CSP in browser, no unexpected external requests; inspect GitHub security alerts, enable supported secret scanning/push protection and branch checks.
- [ ] Verify Formspree recipient, AJAX and explicit native fallback, spam behavior, delivery, privacy and plan eligibility. Use the owner-provided public form ID. Never store a private token in client variables.
- [ ] Connect the GitHub repository to Vercel and review a preview (not public launch approval). Choose the real HTTPS production hostname, set PDA_SITE_URL for builds, and validate canonical and hreflang.
- [ ] Explicit owner approval for publication/indexing. Set launchApproved to true and approve selected project/career locale records only after content review.
- [ ] Confirm production page, valid sitemap and robots, schema, social previews, favicon, HTTPS/CSP, all anchors, accessibility and measured performance. Submit sitemap to Search Console. Do not promise rankings or AI citations.

No deployment or external account action has been performed. The final host has not been chosen. Actual contact messages have not been sent.

### Phase 07 update

The locked dependency handoff is complete. Use the required browser/axe and Lighthouse gates and remaining manual release checks in [PHASE_07.md](PHASE_07.md). Do not remove noindex or approve publication just to obtain a better score. Real contact delivery and deployment remain pending. See the Phase 08 update below.

### Phase 08 — owner approval and contact provider migration

The owner approved the five selected projects, career/internship, portrait/screenshots and all four locale copies; NDA content remains confidential. The owner supplied Formspree ID `xwlbpqed` after the FormSubmit origin returned HTTP 521. Current implementation replaces the old provider; see [Phase 08](PHASE_08.md). Owner approval of content is recorded separately from the still-pending indexing, final host, provider plan eligibility and live delivery checks.

### Full-content candidate

The owner approved the five selected work projects and four locales plus Experience and media; this is now reflected in the publication records. Flowmerce remains the sole featured project. The separate PDA case study remains draft. The owner observed an incomplete Vercel page because production previously omitted unpublished content; run the explicit full-content production regression and Lighthouse before promotion. Indexing remains off pending final host and live verification. No confidential details added.

### Phase 09 — search release candidate

Owner supplied https://pda-portofolio.vercel.app/en and asked to proceed with discovery activation. Production canonical origin is https://pda-portofolio.vercel.app; set it through PDA_SITE_URL, not an individual locale URL. See [Phase 09](PHASE_09.md). Only an explicitly identified Vercel production build can index. CI simulates production and preview separately; verify real host before final promotion and submission. No automatic external account actions or paid services.
