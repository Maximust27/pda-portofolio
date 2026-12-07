# PDA. — Phase 02 project audit and curation

## Scope and method

Audit of the connected public repositories and the legacy portfolio source on 2026-12-07. [Legacy source](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/index.html) now includes five work cards, not just the original three: Flowmerce, SIPANDU, EduTalent, M-Natsir and Marketplace Kampus. The audit inspected repository roots, selected manifests/routes/controllers/tests, legacy image paths and recent commit samples. It did not execute the applications, confirm deployment, audit every source line, run security or accessibility testing, or inspect screenshots visually. Private repositories were excluded. No raw private data or third-party content was copied. Source revision links preserve the audited snapshot. The public website is not yet changed.

## Provisional selection

Follow Master Blueprint section 07: problem value 30%, technical complexity 25%, personal contribution 20%, completeness/evidence 15%, visual presentation 10%. The following editorial estimates cover only the first, second and fourth categories (maximum 70 weighted points). Contribution and visual scores remain unset; account-level commit evidence is not a substitute for the owner's confirmation of scope, nor are image paths a substitute for visual review. These are not final scores out of 100 or a claim of completeness.

| Project | Problem | Technical | Code evidence | Provisional subtotal | Placement |
|---|---:|---:|---:|---:|---|
| Flowmerce | 5/5 | 5/5 | 4/5 | 67/70 | Home candidate |
| SIPANDU Platform | 5/5 | 4/5 | 4/5 | 62/70 | Home candidate |
| M-Natsir | 4/5 | 5/5 | 5/5 | 64/70 | Home candidate |
| EduTalent Holistic | 4/5 | 4/5 | 3/5 | 53/70 | Home candidate |
| Marketplace Kampus | 4/5 | 3/5 | 3/5 | 48/70 | Home candidate (owner selected) |

Owner-confirmed five-project Home selection (2026-12-07), in this order: Flowmerce (provisional featured candidate), SIPANDU, M-Natsir, EduTalent, Marketplace Kampus. Flowmerce offers a concrete transactional engineering story. SIPANDU adds a multi-role community-health workflow, M-Natsir adds publishing and search engineering, and EduTalent adds school progress/scheduling. Marketplace Kampus joins Selected Work at the owner's request. Its two-sided campus marketplace story (listing, cart, orders and messaging) is distinct from Flowmerce's internal retail inventory and POS operations; emphasize that difference in the case studies. PDA. should be a future case study only after meaningful implementation and verified results. Order is editorial, not strictly sorted by incomplete scores.

All six records remain **draft**. No definitive feature designation or selected published project exists. Before release, confirm contribution/permission, review images and translations, add verified results where available, and complete the missing two scoring dimensions. Existing public source or screenshots do not automatically grant permission to reproduce client or third-party content.

## Source evidence and asset inventory

### Flowmerce

- Source: [repository](https://github.com/Maximust27/Flowmerce), revision `8c5eea7cfce7c5bac36385129207a89975f2dfbf`.
- Placement: home; feature candidate: yes.
- Verified declared stack: PHP, Laravel 13, Livewire 3, Blade, Tailwind CSS 4, Vite, Eloquent.
- Recent commit sample: 20/20 returned commits associated with Maximust27; this is account-level evidence, not proof of solo authorship or a particular contribution.
- Source evidence:
  - [composer.json](https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/composer.json) — Backend and Livewire version constraints.
  - [package.json](https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/package.json) — Frontend and build-tool version constraints.
  - [routes/web.php](https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/routes/web.php) — Role-specific admin and cashier routes.
  - [app/Livewire/Pos/Terminal.php](https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/app/Livewire/Pos/Terminal.php) — Cart operations, checkout transaction, locked product rows and order/transaction records.
  - [app/Livewire/InventoryManager.php](https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/app/Livewire/InventoryManager.php) — Product validation and inventory CRUD.
- Image candidates (existing legacy paths; not visually inspected or approved):
  - [landing](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/landing.webp)
  - [dashboard](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/dashboard.webp)
  - [inventory](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/inventory.webp)
  - [finance](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/finance.webp)
  - [pos](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/pos.webp)
  - [ai-assistant](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/ai-assistant.webp)
  - [tables-qr](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/tables-qr.webp)
- Before publishing:
  - Confirm personal responsibilities and team context.
  - Review checkout authorization, concurrency and failure paths through tests before making reliability claims.
  - Verify availability of every screenshot, fictional demo data, and permission; no live demo or measured business outcome verified.

### SIPANDU Platform

- Source: [repository](https://github.com/Maximust27/SIPANDU), revision `200111c292b18fae36a607e2b8c491dfd5ee332c`.
- Placement: home; feature candidate: no.
- Verified declared stack: PHP, Laravel 12, Inertia.js 2, React 18, Tailwind CSS 3, Vite, Eloquent.
- Recent commit sample: 12/12 returned commits associated with Maximust27; this is account-level evidence, not proof of solo authorship or a particular contribution.
- Source evidence:
  - [composer.json](https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/composer.json) — Laravel and Inertia version constraints.
  - [package.json](https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/package.json) — React and frontend tooling.
  - [routes/web.php](https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/routes/web.php) — User, health-volunteer and administrator route groups; child records, queues and administration.
  - [app/Http/Controllers/User/ChildController.php](https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/app/Http/Controllers/User/ChildController.php) — Child registration, validation, user-scoped lookup and measurement recording.
  - [app/Http/Controllers/Kader/ScheduleQueueController.php](https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/app/Http/Controllers/Kader/ScheduleQueueController.php) — Schedule creation and queue state actions.
  - [tests/Feature/SipanduAppTest.php](https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/tests/Feature/SipanduAppTest.php) — Written feature tests for authentication, role access and CRUD; not executed in this audit.
- Image candidates (existing legacy paths; not visually inspected or approved):
  - [legacy project cover](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/img2.png)
- Before publishing:
  - Confirm personal scope and intended user context.
  - Do not claim clinical accuracy or medical outcomes; no deployment or test execution verified.
  - Review screenshots for child/health/personal data and use fictional demo records only.

### M-Natsir

- Source: [repository](https://github.com/Maximust27/M-Natsir), revision `757fb9279ef8eb5a413cf5e64f9b60f531738cb0`.
- Placement: home; feature candidate: no.
- Verified declared stack: PHP, Laravel 13, Livewire 4, Blade, Tailwind CSS 4, Vite, Pest.
- Recent commit sample: 20/20 returned commits associated with Maximust27; this is account-level evidence, not proof of solo authorship or a particular contribution.
- Source evidence:
  - [composer.json](https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/composer.json) — Framework constraints.
  - [package.json](https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/package.json) — Frontend tooling.
  - [routes/web.php](https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/routes/web.php) — Public content, admin authentication, robots and sitemap routes.
  - [tests/Feature/TechnicalSeoTest.php](https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/tests/Feature/TechnicalSeoTest.php) — Written tests for canonical URLs, pagination, sitemap and indexing policy.
  - [tests/Feature/AdminContentCrudTest.php](https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/tests/Feature/AdminContentCrudTest.php) — Written tests for content editor, publish workflow, search and recoverable deletion.
  - [docs/performance.md](https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/docs/performance.md) — Performance strategy and measurement instructions, not verified measurements.
- Image candidates (existing legacy paths; not visually inspected or approved):
  - [legacy homepage cover](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/m-natsir.webp)
- Before publishing:
  - Confirm client/owner permission and exact personal responsibilities.
  - Do not copy article text, portraits, CV or other third-party materials into this repository.
  - No measured Lighthouse/CWV, search ranking, or deployment outcome verified.

### EduTalent Holistic

- Source: [repository](https://github.com/Maximust27/EduTalent), revision `f92fa655bb7833ffa410edf8d70844a682885ad6`.
- Placement: home; feature candidate: no.
- Verified declared stack: PHP, Laravel 12, Inertia.js 2, React 18, Recharts, Tailwind CSS 3, Vite, Eloquent.
- Recent commit sample: 9/9 returned commits associated with Maximust27; this is account-level evidence, not proof of solo authorship or a particular contribution.
- Source evidence:
  - [composer.json](https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/composer.json) — Backend and Inertia version constraints.
  - [package.json](https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/package.json) — React and Recharts dependency evidence.
  - [routes/web.php](https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/routes/web.php) — Grade, talent, user and schedule endpoints.
  - [app/Http/Controllers/DashboardController.php](https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/app/Http/Controllers/DashboardController.php) — Role-specific dashboard handling, grade/talent updates and schedule overlap checks.
- Image candidates (existing legacy paths; not visually inspected or approved):
  - [legacy project cover](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/img1.png)
- Before publishing:
  - Confirm contribution and team context.
  - Review role authorization, schedule validation and written test coverage before making stronger claims.
  - Use fictional student data in all images; no educational outcome measured.

### Marketplace Kampus

- Source: [repository](https://github.com/Maximust27/marketplace-kampus), revision `9c6e550694c725f177f42a5d8516f7bdfaf29908`.
- Placement: home; feature candidate: no.
- Verified declared stack: PHP, Laravel 13, Livewire 4.
- Recent commit sample: 7/7 returned commits associated with Maximust27; this is account-level evidence, not proof of solo authorship or a particular contribution.
- Source evidence:
  - [composer.json](https://github.com/Maximust27/marketplace-kampus/blob/9c6e550694c725f177f42a5d8516f7bdfaf29908/composer.json) — Framework and Livewire version constraints.
  - [routes/web.php](https://github.com/Maximust27/marketplace-kampus/blob/9c6e550694c725f177f42a5d8516f7bdfaf29908/routes/web.php) — Product listing, cart, order, inbox and authentication routes.
- Image candidates (existing legacy paths; not visually inspected or approved):
  - [legacy homepage cover](https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/campushub.webp)
- Before publishing:
  - Owner selected for Home. Distinguish two-sided marketplace workflows from Flowmerce's retail operations.
  - Review checkout, messaging and contribution scope in more detail before publication.
  - No online payment, real-time capability, public deployment or user outcomes verified.

### PDA.

- Source: [repository](https://github.com/Maximust27/pda-portofolio), revision `2bf9a71bc896c371adc00b207232326b68bd7e74`.
- Placement: future; feature candidate: no.
- Verified declared stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, next-intl.
- Source evidence:
  - [docs/PDA_MASTER_BLUEPRINT.md](https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/docs/PDA_MASTER_BLUEPRINT.md) — Design and implementation goals.
  - [docs/FOUNDATION_STATUS.md](https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/docs/FOUNDATION_STATUS.md) — Implemented foundation and known pending validation.
  - [src/app/[locale]/layout.tsx](https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/src/app/[locale]/layout.tsx) — Locale layout and static params configuration.
  - [src/styles/tokens.css](https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/src/styles/tokens.css) — Global visual tokens.
  - [src/components/ui/dropdown.tsx](https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/src/components/ui/dropdown.tsx) — Reusable interaction primitive.
- Image candidates (existing legacy paths; not visually inspected or approved):
  - None yet.
- Before publishing:
  - Case study only after the site is implemented and reviewed.
  - Document actual human/agent collaboration, architectural decisions and verified performance, not planned features as outcomes.

## Other repositories — initial screening, not a full code audit

| Repository | Evidence screened | Decision |
|---|---|---|
| SIPADI | [routes](https://github.com/Maximust27/SIPADI/blob/main/routes/web.php), PosyanduController: form, records and list | Overlaps community health; prefer SIPANDU's broader role/workflow evidence. |
| Project-laravel-PBF | [README](https://github.com/Maximust27/Project-laravel-PBF/blob/main/README.md): campus marketplace | Overlaps Marketplace Kampus; compare further only if needed. |
| Laravel-Barbershop | [routes](https://github.com/Maximust27/Laravel-Barbershop/blob/main/routes/web.php): booking view and authentication | Defer; booking behavior not established from inspected routes. |
| Project-Pweb2 | [routes](https://github.com/Maximust27/Project-Pweb2/blob/main/app/Config/Routes.php): service and booking actions | Defer; potential distinct booking case study if evidence and permission improve. |
| COMPROF | [routes](https://github.com/Maximust27/COMPROF/blob/main/routes/web.php): landing, auth and About management | Overlaps public content CMS; prefer M-Natsir for richer inspected evidence. |
| Pweb2 | [routes](https://github.com/Maximust27/Pweb2/blob/master/app/Config/Routes.php): book listing/detail/create | Defer; limited distinct evidence. |
| FE-CRUD-Barang | [manifest](https://github.com/Maximust27/FE-CRUD-Barang/blob/main/package.json): React/TypeScript frontend tooling | Defer; candidate for future frontend case study after inspecting actual workflow. |
| UAS_PBF | [routes](https://github.com/Maximust27/UAS_PBF/blob/main/routes/web.php): auth/dashboard/profile | Defer; domain evidence incomplete. |
| ReactBoilerplate | [manifest](https://github.com/Maximust27/ReactBoilerplate/blob/main/package.json) | Potential Lab/engineering utility after review; not a product case study yet. |
| ChatBot | Repository root directory only | Defer; no implementation review performed. |
| Anime | Root HTML/CSS file inventory only | Defer; no deeper review performed. |
| Maximust27.github.io | Legacy portfolio source and asset names | Migration evidence, not a separate featured project. |

Security/privacy note: some older public repos contain a tracked file named .env. Contents were deliberately not opened or copied. Owner should independently verify it contains no secrets; if real credentials were committed, revoke/rotate them and remove them from public history appropriately. No exposure is asserted from a filename alone. Never include raw secrets or sensitive project data in portfolio assets.

## Content implementation and next gate

- `src/content/projects/catalog.ts` has centralized factual draft records, source evidence and initial localized synopsis/problem/solution/engineering/limitations for EN, ID, DE and JA. All prose is provisional; German and Japanese need human review.
- `src/content/projects/index.ts` validates publication conditions and exposes published-only selectors and static params for future Work routes. No routes are added in this phase; zero projects are public.
- Typed short-form data is used now to avoid introducing dependencies just for draft material. Full per-locale MDX case studies remain planned under Blueprint section 07/08; do not silently treat short drafts as finished long-form content.
- Asset candidate links point to existing legacy source for review only. Do not hotlink, copy or render them publicly in PDA. until permission, dimensions, sanitization, localized alt/caption and visual QA are complete. Approved images will live under public/images/projects. Future Work route integration must verify actual image file existence and dimensions at build time.
- Owner confirmation needed: project roles/team context and publication approval; use sanitized demonstration screenshots; confirm featured designation after visual review (five-project selection already confirmed); confirm résumé and portrait separately.
- Next phase: visual prototype/navigation using an explicitly development-only specimen, not public draft pages. Complete local lint/typecheck/build and phase 01B first-paint regression review. Full app execution, image verification and build/browser tests were not performed in this audit.

## Phase 04A review workflow

All five selected records can be reviewed at /{locale}/work/[slug] in development. No publication status was changed. Approve individual project responsibility, team context, translation and sanitized media before enabling a release locale. The source evidence does not prove sole authorship or measured outcomes.

## Owner contribution confirmation — 2026-12-07

Owner confirmed they are the primary contributor and full-stack developer on Flowmerce, SIPANDU, M-Natsir, EduTalent and Marketplace Kampus, and authorized reuse of candidate images from the legacy portfolio repository after review. This does not establish sole authorship, team size, formal lead title, measured outcomes, or third-party privacy/permission. Records remain draft.
