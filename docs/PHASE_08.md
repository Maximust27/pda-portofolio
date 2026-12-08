# Phase 08 — Final Production Release & Launch

## Owner decisions (2026-12-08)

- Combine final release audit, hosting setup, live verification, indexing and launch into a single release phase with sequential gates.
- Owner approved Flowmerce, SIPANDU, M-Natsir, EduTalent, Marketplace Kampus, Experience/internship, the approved portrait and project screenshots, and English, Indonesian, German and Japanese copy. Keep the other internship project confidential under NDA. No new content or assets added in this migration.
- The owner observed FormSubmit HTTP 521 in the hosted verification page and agreed to migrate to Formspree. Owner supplied public form ID `xwlbpqed`. Do not send a live test automatically.

## Contact migration

The same contact layout, native POST fallback, direct mail link, 20-second timeout, validation, submission lock and field preservation remain. Both AJAX and native POST use the same Formspree endpoint. AJAX requests FormData with Accept: application/json, omits credentials, refuses redirects and validates HTTP status and the response JSON. A provider acceptance is not proof of receipt in the inbox. Use Formspree's documented _gotcha honeypot. The existing mailto still exposes the public contact email intentionally. No SDK, new package or backend. CSP switches the form-action and connect-src provider origin without broadening script permissions.

`NEXT_PUBLIC_FORMSPREE_ID` is an optional build-time override, not a credential. The owner-provided ID is the public default to support local review. CI intercepts provider requests; no real email sent. Verify the recipient, spam filtering, dashboard submission and inbox delivery on local and final hosting. Configure Restrict to Domain after choosing the final hostname; preview/local submissions may otherwise land in spam. Keep strict-origin-when-cross-origin referrer policy. Test a native fallback as well as AJAX.

References: [AJAX example](https://formspree.io/guides/netlify/), [honeypot](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/), [domain restriction](https://help.formspree.io/articles/form-and-project-settings/restrict-to-domain/), [account limits](https://help.formspree.io/articles/account-management/account-limits), [privacy policy](https://formspree.io/legal/privacy-policy/), [plans](https://formspree.io/plans/). The free plan has 50 monthly submissions and 30-day dashboard history, not a guarantee of deletion. The current pricing page describes Free as testing/development and Personal as portfolio use. Confirm production eligibility before release; no upgrade or charges authorized.

## Remaining release gates

- Pass full CI on migration branch and review local contact flow.
- Confirm Vercel account/project, final HTTPS hostname, free-tier eligibility and optional analytics.
- Verify third-party asset rights and approved locale content; prepare full-content production build and QA before indexing.
- Verify actual phone/Safari, email notifications, provider spam/quota settings and HTTPS/security headers. If plan eligibility is unresolved, do not launch relying on the provider; retain direct email fallback.
- Set verified PDA_SITE_URL and deliberately enable launchApproved only after final release validation. Preview stays noindex. Verify sitemap, robots, canonical, hreflang, metadata, Search Console/Bing, and record rollback instructions.

This branch does not change publication or launch flags, deploy, submit a real form, or configure external accounts. CI and actual delivery are pending.
