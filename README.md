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

Art direction preview (development only): http://localhost:3000/en/prototype/art-direction. See [art direction notes](docs/ART_DIRECTION.md).

Contact form: the art-direction preview reuses the legacy FormSubmit recipient. Optional public `NEXT_PUBLIC_FORMSUBMIT_ID` can select the provider's opaque form ID. No private mail key is needed. Verify activation, delivery and provider verification before launch. See docs/ART_DIRECTION.md for the Lenis dependency handoff.

Experimental signature hero B (development only): http://localhost:3000/en/prototype/signature-hero. Compare with the existing art-direction hero A via the preview links. No dependency changes.
