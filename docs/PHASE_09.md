# Phase 09 — SEO, GEO and AEO release

## Owner-approved canonical origin

https://pda-portofolio.vercel.app (not /en). Owner asked to proceed on 2026-12-08. PR #17 passed CI and merged the approved five projects and Experience. No design, animation, content visibility or package changes. The current environment could not retrieve the live deployment; do not treat source review as live HTTP verification.

## Configuration

- Vercel Project > Settings > Environment Variables: set PDA_SITE_URL to the canonical origin for Production and Preview, enable Automatically expose System Environment Variables. Do not manually override VERCEL_ENV.
- The source-controlled launchApproved is true in this candidate; indexing still requires NODE_ENV=production, VERCEL_ENV=production and a valid explicit HTTPS origin. Missing or invalid settings and preview/local builds fail closed. A public preview is not private; noindex is not access control.
- Optional public HTML verification token values: GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION. Production environment only. Use only the content value from the respective account's meta tag, not HTML or credentials. Redeploy after changing build environment variables.
- Confirm branch/CI and Vercel preview before merging. Production updates from main. No deployment performed by this PR.

## Search and discovery

Four locale documents have localized title/description, self canonical, reciprocal hreflang and x-default /en, OG metadata and the approved portrait as social image (no new social artwork). Sitemap lists exactly the four canonical locale URLs and alternates, only in an indexable build. Root redirects to /en. No fragment or retired multi-page route in sitemap. ProfilePage/Person JSON-LD includes the visible identity, localized role and intro, stable person ID, and approved public LinkedIn/GitHub/portrait. Do not fabricate FAQ, reviews, job outcomes or dates. Content remains semantic HTML with real project links, accessible reduced-motion fallback and native case study disclosures.

robots.txt permits search crawler access (including Googlebot, Bingbot and OAI-SearchBot via wildcard). GPTBot is separately disallowed using the blueprint's proposed training opt-out; this is not an opt-out of OpenAI search. Other bot policies unchanged; revisit with owner if desired. No special AI markup or llms.txt is required for Google AI features. Search ranking, snippets, indexing, rich results and AI citations are not guaranteed. No analytics or new cookies added; do not add tracking merely for SEO.

References: https://developers.google.com/search/docs/appearance/ai-features ; https://developers.google.com/search/docs/specialty/international/localized-versions ; https://developers.google.com/search/docs/appearance/structured-data/profile-page ; https://developers.openai.com/api/docs/bots ; https://vercel.com/docs/environment-variables/system-environment-variables .

## Verification checklist

1. Review full quality/security CI (production-like config, browser, Lighthouse, explicit preview build/smoke). CI verification tokens are fictional and only used in the isolated job, never deploy them. No real form delivery in tests.
2. Confirm actual Vercel production HTTPS, status Ready, correct Git commit, all four locale pages, animations, contact inbox, phone/Safari and accessibility; verify third-party media rights and free-tier/provider eligibility.
3. Check raw HTML and HTTP headers on live /en, /id, /de, /ja. Canonical and alternates match; no noindex in production HTML or X-Robots-Tag. Preview remains noindex. /robots.txt advertises sitemap and /sitemap.xml lists exactly four locales. Verify social preview in actual share tools; existing portrait is not a custom landscape banner.
4. Google Search Console (https://search.google.com/search-console): create URL-prefix property for https://pda-portofolio.vercel.app/ (not Domain, because the owner does not control vercel.app DNS). Choose HTML tag, set GOOGLE_SITE_VERIFICATION, redeploy, verify. Submit sitemap.xml and inspect each locale, then request indexing when eligible. Keep verification token on future builds.
5. Bing Webmaster Tools (https://www.bing.com/webmasters): import verified Search Console property or add and verify via HTML meta tag (BING_SITE_VERIFICATION), then submit sitemap. No account access assumed.
6. Use Google Rich Results Test, PageSpeed Insights and Search Console reports after deployment; Lighthouse CI is a lab baseline, not field Core Web Vitals. Record actual results. Update GitHub profile and LinkedIn website link manually. No purchase or analytics service authorized.

Rollback: if indexing was enabled prematurely, revert the launch flag or remove PDA_SITE_URL and redeploy a known-good production build. Verify noindex is served, keep crawling allowed for deindexing; do not rely on robots.txt for confidentiality or immediate removal. Vercel deployment rollback may restore a prelaunch noindex build. Re-check actual HTTP after any rollback.

## First CI result and workflow repair (2026-12-08)

Run 47973279571, quality job 147164400721: install, lint/types/unit/content, production build, Lighthouse and security passed. Both HTTP smoke modes failed on a case-sensitive test for `User-agent` versus Next.js's actual `User-Agent`. The returned production robots text already included the expected wildcard allow, GPTBot disallow and canonical sitemap; preview omitted the sitemap. The failure skipped browser installation and production browser regression, while development review still ran without its browser prerequisites. Missing WebKit was therefore a downstream setup failure, not proof of broken application behavior. Lighthouse succeeded (mobile 95/100/100/100, desktop 99/100/100/100 for performance/accessibility/best practices/SEO); mobile LCP 2494 ms, CLS 0, TBT 137 ms, 482 KiB transfer; desktop 653 ms, CLS 0, TBT 7 ms, 496 KiB transfer. These are CI lab results only.

Repair: match robots field names case-insensitively and keep exact root paths/group checks. Install and actually launch Chromium, Firefox and WebKit after a successful production build even if a preceding HTTP assertion fails. Run browser suites and Lighthouse only after successful browser setup, while preserving all failures as failures and independently checking preview when the initial build succeeded. Positive and negative regex fixtures checked in isolation; full CI must run on the new commit. No runtime, content, dependency or indexing changes in this repair. Do not merge until the new required checks pass.
