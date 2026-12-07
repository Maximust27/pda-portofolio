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
