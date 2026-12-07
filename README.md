# PDA. — Pradipa D Ahnaf

Personal portfolio focused on software engineering and modern web experiences. Built with Next.js, TypeScript and a shared multilingual design system.

## Development

Use the project-supported Node.js LTS release and npm. Run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000 (redirects to /en). The four explicit locale routes are /en, /id, /de and /ja. System appearance is the default.

Internal design-system preview: http://localhost:3000/en/design-system (development only).

Internal visual prototype: http://localhost:3000/en/prototype and http://localhost:3000/en/prototype/work/flowmerce (development only). See [visual prototype notes](docs/VISUAL_PROTOTYPE.md).

```sh
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
```

Read [Master Blueprint](docs/PDA_MASTER_BLUEPRINT.md), [foundation delivery log](docs/FOUNDATION_STATUS.md) and [AGENTS.md](AGENTS.md) before implementation. The final portfolio and deployment are not yet complete. No public asset license is implied by repository visibility; do not publish unapproved personal or third-party assets.

On Windows, stop the development server before reinstalling dependencies to avoid locked native modules.

Approved signature hero art-direction preview (development only): http://localhost:3000/en/prototype/signature-hero. See [art direction notes](docs/ART_DIRECTION.md).

Contact form: the art-direction preview reuses the legacy FormSubmit recipient. Optional public `NEXT_PUBLIC_FORMSUBMIT_ID` can select the provider's opaque form ID. No private mail key is needed. Verify activation, delivery and provider verification before launch. See docs/ART_DIRECTION.md for the Lenis dependency handoff.

Hero A is retired. Old art-direction preview URLs redirect to the selected signature hero in development. Actual approved media and local validation remain pending.

Phase 04A: the actual locale homepage now uses Signature Hero. Local development routes `/en/work`, `/en/work/[slug]`, `/en/about` and `/en/contact` are available for review. Production uses approved projects only and remains noindex. See [Phase 04 notes](docs/PHASE_04.md). No original portrait or CV is stored in Git.

## Maintenance and quality

Project records live in `src/content/projects/entries/`; `catalog.ts` controls ordering. The profile and approved portrait are in `src/content/profile.ts`. Home sections and motion are separate features. See [Maintenance](docs/MAINTENANCE.md).

```sh
npm run check
npm run build
npm run test:smoke
```

Playwright configs/tests are prepared; install the locked test dependency and Chromium as described in Maintenance before running `npm run test:e2e` or `npm run test:e2e:review`. No real contact submission is made by tests.
