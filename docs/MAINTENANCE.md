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

## Dependency handoff (not yet performed)

Registry access is unavailable in the editing environment. Do not manually modify package-lock.json. The first real CI install succeeded but reported ESLint 10 peer incompatibilities with locked eslint-plugin-import, eslint-plugin-react and eslint-plugin-jsx-a11y (their declared peer ranges end at ESLint 9). Align ESLint to the compatible 9.x release while generating the dependency lock. next-themes is superseded by the existing theme provider; Motion is reserved for future evaluation and should only be kept if needed. Confirm imports before removing any dependency. The Playwright peer of Next is optional and not currently installed. On the owner machine, run:

```sh
npm uninstall next-themes
npm install -D eslint@^9 @playwright/test sharp
npx playwright install chromium
git add package.json package-lock.json
git commit -m "chore: lock browser testing and media validation dependencies"
git push
```

Sharp currently comes from Next's existing lockfile and is used for prebuild media checks when assets are registered; adding it explicitly removes the reliance on a transitive installation. The CI browser step detects the declared Playwright dependency and runs both suites once npm ci installs it. Before the dependency is locked, CI emits an explicit notice and runs the core gate only. Never interpret this notice as successful browser validation.

```sh
npm run build
npm run test:e2e
npm run test:e2e:review
```

Production and review browser runs start separate temporary servers, not the owner's running localhost. Review intentionally exercises the five local draft stories. Browser suites use Chromium desktop/mobile; additional Firefox/WebKit, keyboard, contrast, motion profiling and actual phone tests are release checks, not yet completed. Test failures should be investigated rather than relaxed to make the workflow green.

## Media

The catalog validator checks approved paths and declared dimensions; the prebuild check compares those dimensions against Sharp's decoded metadata, verifies image format, rejects EXIF/IPTC/XMP and multi-page inputs. It cannot determine copyright, consent, content privacy or visual quality; manually review those. Current registry has no real approved assets. Next's actual production build and browser tests must be run after photos are added.

## Footer scroll regression

Keep the existing normal-flow/50%-visible foreground overlap. Lenis must own page wheel scrolling consistently: do not exempt the entire contact form. Only a genuinely overflowing marked textarea uses native nested scrolling; menu nested-scroll handling stays intact. Keep the geometry helper independent of scroll, coalesce resize-triggered measurements, disable scroll anchoring on moving overlap elements, and release the sticky inset while contact is focused. The review browser suite checks the entry threshold, bounded hold, reverse scroll, and wheel movement over the contact form. This is a regression hardening change; user-device frame pacing still needs actual browser profiling.

### Hero portrait mask

The optional `profile.portrait.heroMask` points to a local authored SVG silhouette aligned to the current approved photo. Only the hero uses this mask; About uses the unmodified portrait. If the photograph or crop changes, remove or regenerate the mask and update its aspect-ratio validation. No new runtime image-processing dependency or additional animation loop. Test both themes and short/mobile viewports before approving future changes.

## Owner decision — localized single-page portfolio (2026-12-08)

Supersedes the earlier multi-page route and preview plans. One portfolio document per locale: /en, /id, /de, /ja. Header/footer use real fragment links; the brand returns to #home. Work and Experience links exist only when their sections are present. Project case-study details, contribution, engineering, limitations, evidence and gallery are in native expandable sections within Selected Work, with stable #project-{slug} anchors. Experience is part of the document. The sticky header is measured for anchor offset and hero fit; a separate normal-flow #contact marker avoids using a sticky element as the scroll target. Keep existing visual composition, CSS/GSAP/Lenis motion, form, and foreground footer geometry. No new dependencies or generated media. Reduced-motion users retain native instant anchors. Remove retired inner pages, prototype and design-system routes, unused components/assets/styles/translations; keep historical records and reviewed content. Old URLs return 404 (the site has not launched). Production still excludes unapproved projects/locale copies and career content; noindex remains until release approval. The five curated selected projects are the visible work scope; the future/archive source records are retained for later selection. Tests must verify in-document navigation and disclosure behavior as well as the production publication gates. Browser QA and unused npm dependency removal still require the existing dependency handoff; never hand-edit the lockfile.

## Release and security configuration

See [RELEASE.md](RELEASE.md). Keep src/lib/site.ts and src/lib/security.ts as the central release/HTTP policy. Change PDA_SITE_URL in the build environment only to the actual final HTTPS origin; never index previews. Maintain the restrictive form destination and escaped JSON-LD. Do not disable CSP just to silence a browser warning; investigate it. Audit dependencies and check browser tests after changing security headers. Keep the NDA project unnamed and never commit confidential content.
