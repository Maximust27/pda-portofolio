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
