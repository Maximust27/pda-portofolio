# PDA. — Maintenance and quality gates

## Where to change things

| Change | Source |
|---|---|
| Name, public GitHub, public contact email, approved portrait | src/content/profile.ts |
| Project details, translations, approval and media | src/content/projects/entries/<slug>.ts |
| Curated order, add a record | src/content/projects/catalog.ts |
| Publication invariants | src/content/projects/index.ts |
| UI labels | messages/en.json, id.json, de.json, ja.json |
| Actual locale paths | src/i18n/paths.ts and app/[locale] |
| Home layout | src/features/portfolio/home/ |
| Scroll/scene runtime | src/features/portfolio/motion/ |
| Header/footer | src/components/navigation/site-shell.tsx and components |
| Semantic colors, type, spacing, motion tokens | src/styles/ |
| Approved public derivatives | public/images/profile/ and public/images/projects/ |

Keep actual profile facts in the profile and translations where prose needs localization. Brand wordmarks and localized identity prose are intentional design/copy, not automatically rewritten. Add projects by copying an existing entry with a unique slug, appropriate source evidence and draft status, importing it once into catalog.ts. No database, CMS or duplicate pages. Do not publish a record until personal role, permission, images, and translations are confirmed. No raw portraits, EXIF or sensitive content in Git. Developer review is localhost-only; production must show only published locale-specific records and remain noindex until launch.

## Local gate

Use Node 24 LTS (see .nvmrc; other supported Node LTS versions may work) and npm. Stop the running Windows dev server before dependency install or production build.

```sh
npm ci
npm run check
npm run build
npm run test:smoke
```

The check script runs ESLint, next typegen, TypeScript, native unit tests and validation. Build runs the validation again; the test compiler output is ignored. The smoke script uses the actual compiled site and exits its server; the checks derive release project routes from the catalog. GitHub Actions should run this on pull requests and pushes to main. These checks are not visual QA or security certification.

## Locked QA dependencies

Phase 07 completes the dependency handoff with the npm-generated lockfile. On a fresh checkout, stop the development server, then:

```sh
npm ci
npx playwright install chromium firefox webkit
npm run check
npm run build
npm run test:smoke
npm run test:e2e
npm run test:e2e:review
```

Linux CI installs browser system dependencies using `playwright install --with-deps`. Browser suites start separate localhost servers. Runtime and development dependencies are audited in CI. All new testing/decoding tools are development dependencies; no new application animation library. CI saves reports and Lighthouse lab baselines. See PHASE_07.md for limitations and manual release gates.

## Media

The catalog validator checks approved paths and declared dimensions; the prebuild check compares those dimensions against Sharp's decoded metadata, verifies image format, rejects EXIF/IPTC/XMP and multi-page inputs. It cannot determine copyright, consent, content privacy or visual quality; manually review those. The current registry includes the approved portrait and eight project screenshots. Next's actual production build and browser tests must be run after photos are added.

## Footer scroll regression

Keep the existing normal-flow/50%-visible foreground overlap. Lenis must own page wheel scrolling consistently: do not exempt the entire contact form. Only a genuinely overflowing marked textarea uses native nested scrolling; menu nested-scroll handling stays intact. Keep the geometry helper independent of scroll, coalesce resize-triggered measurements, disable scroll anchoring on moving overlap elements, and release the sticky inset while contact is focused. The review browser suite checks the entry threshold, bounded hold, reverse scroll, and wheel movement over the contact form. This is a regression hardening change; user-device frame pacing still needs actual browser profiling.

### Hero portrait mask

The optional `profile.portrait.heroMask` points to a local authored SVG silhouette aligned to the current approved photo. Only the hero uses this mask; About uses the unmodified portrait. If the photograph or crop changes, remove or regenerate the mask and update its aspect-ratio validation. No new runtime image-processing dependency or additional animation loop. Test both themes and short/mobile viewports before approving future changes.

## Owner decision — localized single-page portfolio (2026-12-08)

Supersedes the earlier multi-page route and preview plans. One portfolio document per locale: /en, /id, /de, /ja. Header/footer use real fragment links; the brand returns to #home. Work and Experience links exist only when their sections are present. Project case-study details, contribution, engineering, limitations, evidence and gallery are in native expandable sections within Selected Work, with stable #project-{slug} anchors. Experience is part of the document. The sticky header is measured for anchor offset and hero fit; a separate normal-flow #contact marker avoids using a sticky element as the scroll target. Keep existing visual composition, CSS/GSAP/Lenis motion, form, and foreground footer geometry. No new dependencies or generated media. Reduced-motion users retain native instant anchors. Remove retired inner pages, prototype and design-system routes, unused components/assets/styles/translations; keep historical records and reviewed content. Old URLs return 404 (the site has not launched). Production still excludes unapproved projects/locale copies and career content; noindex remains until release approval. The five curated selected projects are the visible work scope; the future/archive source records are retained for later selection. Tests must verify in-document navigation and disclosure behavior as well as the production publication gates. Phase 07 completes the dependency handoff; the browser suites are required in CI. Never hand-edit the lockfile.

## Release and security configuration

See [RELEASE.md](RELEASE.md). Keep src/lib/site.ts and src/lib/security.ts as the central release/HTTP policy. Change PDA_SITE_URL in the build environment only to the actual final HTTPS origin; never index previews. Maintain the restrictive form destination and escaped JSON-LD. Do not disable CSP just to silence a browser warning; investigate it. Audit dependencies and check browser tests after changing security headers. Keep the NDA project unnamed and never commit confidential content.
