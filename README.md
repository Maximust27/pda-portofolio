# PDA. — Pradipa D Ahnaf

Localized single-page software engineering portfolio. Next.js, TypeScript, next-intl, GSAP and Lenis. Four languages; light, dark and system appearance. The owner reviews changes locally before merge.

## Run locally

```sh
npm ci
npm run dev
```

Open /en, /id, /de or /ja. Development displays the review-stage projects and Experience; production displays only approved content. Section navigation uses URL fragments; case studies expand in place. There are no separate prototype, work, About, Experience, or Contact pages.

## Quality

```sh
npm run check
npm run build
npm run test:smoke
```

Browser suites are now required in CI. After `npm ci`, run `npx playwright install chromium firefox webkit`, `npm run test:e2e`, and `npm run test:e2e:review`. See [Phase 07](docs/PHASE_07.md) for accessibility, form mocks, Lighthouse and remaining release gates.

## Maintenance

- Profile and career: src/content/profile.ts, src/content/career.ts
- Project data and approval state: src/content/projects/entries and catalog.ts
- Localized UI: messages/
- Single-page section composition: src/features/portfolio/home/
- Navigation: src/components/navigation/ and src/i18n/paths.ts
- Semantic design tokens and styles: src/styles/
- Approved media: public/images/

See [Blueprint](docs/PDA_MASTER_BLUEPRINT.md), [Art direction](docs/ART_DIRECTION.md), and [Maintenance](docs/MAINTENANCE.md). Historical phase documents describe superseded multi-page iterations; the latest owner decision controls current scope. The site is not released yet.

## Release readiness

Read [Release and security](docs/RELEASE.md) before public deployment. Set the real HTTPS origin with PDA_SITE_URL at build time and approve indexing only after content and QA. CI includes a separate npm dependency audit. The confidential internship project is intentionally unnamed. Current pages remain noindex until release approval.

### Contact configuration

The contact form uses Formspree with the owner-approved public form ID. Optionally set `NEXT_PUBLIC_FORMSPREE_ID` to a different public form ID at build time (not a full URL or a private key). The native form and AJAX use the same endpoint. CI mocks all provider requests; real delivery and plan eligibility must be checked before launch. See [Phase 08](docs/PHASE_08.md).

### Production search setup (Phase 09)

Set `PDA_SITE_URL=https://pda-portofolio.vercel.app` in the Vercel project for Production and Preview, and enable exposure of Vercel system variables. Indexing requires `VERCEL_ENV=production`, a valid canonical HTTPS origin and the source-controlled launch approval; preview and local builds retain noindex. Optional Production-only `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` accept the public HTML meta-tag content values. See [Phase 09](docs/PHASE_09.md) for deployment, verification, sitemap submission and rollback. Do not add tracking scripts merely for SEO.
