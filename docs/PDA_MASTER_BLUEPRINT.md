# PDA. — Portfolio Master Blueprint

**Owner:** Pradipa D Ahnaf  
**Positioning:** Software Engineer · Web Engineering  
**Version:** 1.0.0 — baseline for implementation  
**Date:** 7 December 2026  
**Status:** Concept approved; production assets, project audit and implementation pending  
**Recommended repository location:** `docs/MASTER_BLUEPRINT.md`  
**Working language:** Indonesian; public website: English, Indonesia, Deutsch, 日本語

> **Cinematic Editorial × Creative Engineering**  
> Engineering with purpose. Creating with intention.

Dokumen ini adalah single source of truth untuk pembangunan PDA. dari nol. Gunakan dokumen ini sebagai kontrak desain dan engineering untuk manusia maupun coding agent. Perubahan keputusan yang substansial harus dicatat di bagian Decision Log. Nilai target dan contoh kode di bawah belum merupakan hasil implementasi atau pengujian.

## 00 — Reading map

- [01 — Product brief](#01--product-brief)
- [02 — Brand and art direction](#02--brand-and-art-direction)
- [03 — Global design system](#03--global-design-system)
- [04 — Information architecture](#04--information-architecture)
- [05 — Page specifications](#05--page-specifications)
- [06 — Motion and interaction system](#06--motion-and-interaction-system)
- [07 — Content and project curation](#07--content-and-project-curation)
- [08 — Technical architecture](#08--technical-architecture)
- [09 — Internationalization](#09--internationalization)
- [10 — SEO, GEO and AEO](#10--seo-geo-and-aeo)
- [11 — Performance, accessibility and privacy](#11--performance-accessibility-and-privacy)
- [12 — Development roadmap](#12--development-roadmap)
- [13 — Quality gates and acceptance criteria](#13--quality-gates-and-acceptance-criteria)
- [14 — Deployment and maintenance](#14--deployment-and-maintenance)
- [15 — Decision log and open items](#15--decision-log-and-open-items)
- [16 — Implementation contract for coding agents](#16--implementation-contract-for-coding-agents)
- [17 — References](#17--references)

## 01 — Product brief

### 1.1 Objective

Membangun personal brand jangka panjang sekaligus portofolio yang membantu Pradipa memperoleh job offering dari perusahaan. Website harus menjadi bukti kemampuan software engineering: kualitas implementasi, modernitas teknologi, problem-solving, perhatian pada performa, dan selera desain. Website PDA. sendiri wajib masuk sebagai case study ketika telah selesai dan dapat dibuktikan.

### 1.2 Audience and positioning

| Audience | Kebutuhan | Respons desain |
|---|---|---|
| HR / recruiter | Identitas, CV, kontak, pengalaman, project terbaik | Informasi jelas sejak hero; jalur langsung menuju CV dan Work |
| Technical recruiter / CTO / engineer | Kontribusi nyata, kualitas kode, keputusan teknis | Case study, diagram, bukti project, repository jika publik |
| Tech enthusiast | Kreativitas, teknologi, eksperimen | Interaksi bermakna, Lab, Insights jika sudah berisi |
| Calon kolaborator | Kredibilitas, cara menghubungi | Contact dan professional links yang konsisten |

Target geografis: Indonesia, Jerman/Eropa, Jepang, serta pasar internasional berbahasa Inggris. Tidak membatasi positioning menjadi frontend, backend atau full stack; fokus utamanya tetap web engineering.

### 1.3 Success criteria

- Pengunjung memahami nama, profesi, dan fokus keahlian tanpa menunggu animasi selesai.
- Project dapat ditemukan, dibuka, dibagikan, dan dipahami melalui URL independen.
- CV dan kontak mudah dijangkau tanpa mode alternatif atau interaksi tersembunyi.
- Semua halaman produksi yang layak indeks dapat ditemukan melalui HTML, internal links dan sitemap.
- Pengalaman visual mobile setara kualitasnya dengan desktop; bukan versi yang diperkecil mentah-mentah.
- Website bisa berkembang melalui source code tanpa database atau admin dashboard.
- Target biaya berulang Rp0, selama pemakaian personal memenuhi syarat layanan dan kuota gratis.

### 1.4 Non-goals

Tidak membangun recruiter mode, audio otomatis, dashboard CMS, akun pengguna, AI chatbot berbayar, sistem pembayaran, blog kosong, atau showcase project duplikat hanya untuk memperbanyak jumlah karya. Tidak mengejar animasi atau dependency demi banyaknya teknologi. Tidak menjanjikan ranking, indexing, AI citation, maupun skor performa yang belum diukur.

## 02 — Brand and art direction

### 2.1 Identity

| Element | Specification |
|---|---|
| Wordmark | **PDA.** — pertahankan titik sebagai bagian identitas |
| Public name | Pradipa D Ahnaf — ejaan konsisten pada seluruh bahasa dan metadata |
| Role | Software Engineer |
| Focus | Web Engineering |
| Brand character | Professional, innovative, creative, reliable |
| Art direction | Cinematic Editorial × Creative Engineering |
| Creative ambition | 9/10 (arah artistik, bukan skor objektif) |
| Tagline | Working copy: Engineering with purpose. Creating with intention. |
| Tone | Tegas, profesional, konkret, tidak hiperbolis |
| Personal content | Profesional saja; tidak perlu hobi atau informasi pribadi yang tidak relevan |

### 2.2 Reference synthesis

- **Desain 2 (referensi gambar user):** fondasi art direction — portrait dominan, komposisi asimetris, tipografi besar, grid editorial, ruang negatif, kontras sinematik.
- **Desain 1 (referensi gambar user):** fondasi penyajian karya — featured work, project index, galeri, dan narasi antarseksi.
- **Komlabs:** benchmark ambisi pengalaman interaktif, layering, ritme scroll dan transisi. Gunakan rekaman yang diberikan user sebagai acuan visual; jangan mengklaim telah mengetahui implementasi internalnya.
- **PDA.:** identitas akhir harus orisinal. Tidak menyalin layout, slogan, logo, ilustrasi atau aset pihak ketiga secara literal.

Perkiraan pembobotan inspirasi dari brainstorming: 45% Desain 2, 35% Desain 1, 20% Komlabs. Pembobotan ini bukan pengukuran ilmiah atau batas implementasi.

### 2.3 Art rules

Gunakan tipografi dominan, grid presisi, whitespace terarah, komposisi asimetris yang tetap seimbang, editorial dividers, dan detail teknis yang tenang. Squircle hadir sebagai bahasa bentuk untuk elemen fungsional, tetapi bukan alasan mengubah seluruh website menjadi bento dashboard. Hindari neon berlebihan, gradient dekoratif generik, glassmorphism massal, terlalu banyak pill, dan efek yang mengurangi keterbacaan.

### 2.4 Photography and imagery

Hero memakai foto Pradipa yang diberikan kemudian. Treatment: low-key cinematic portrait, graphite / muted steel backdrop, directional light, pakaian sederhana profesional, tidak menambah identitas orang lain. AI editing boleh digunakan dengan mempertahankan wajah dan ciri identitas; hasil akhir memerlukan persetujuan pemilik. Simpan dua crop desktop/mobile dan versi light/dark yang memiliki kontras layak. Jangan menerapkan filter invert pada foto. Hilangkan EXIF dan informasi lokasi dari aset sebelum publikasi.

Project: Controlled Color Reveal. Featured work dan case study tampil dengan warna asli; galeri saat idle boleh sedikit desaturated, lalu kembali ke warna asli pada hover/focus/touch yang relevan. Mobile tidak mengandalkan hover; tampilkan warna asli ketika diperlukan untuk memahami konten. Tidak mengubah isi screenshot atau menampilkan data sensitif. Seluruh aset contoh/mockup harus ditandai sebagai ilustrasi jika bukan screenshot aktual.

## 03 — Global design system

### 3.1 Contract: one design system, four languages, three theme preferences

Semua route dan component harus mengambil design tokens dari satu sumber. Tidak boleh ada font-family, warna UI, spacing, radius, z-index, shadow atau motion duration ad hoc per halaman. Pengecualian untuk art-directed composition, screenshot yang mempertahankan warna asli, atau diagram hanya melalui token/variant terdokumentasi. Semantic tokens merujuk ke primitive tokens. Layout dan typography responsif secara global, bukan empat desain terpisah.

Layer:

1. **Primitive tokens:** font, size scale, palette, spacing, radius, durations, easing.
2. **Semantic tokens:** text-primary, surface, page-gutter, section-space, heading-display, shape-control, ds-focus.
3. **Component variants:** Button, Link, ProjectCard, ProjectIndex, Navigation, Dialog, MediaFrame, Section.
4. **Page composition:** susunan komponen dengan token/variant yang tersedia, tanpa redefinisi desain global.

Source yang direkomendasikan: `src/styles/tokens.css`, `typography.css`, `layout.css`, `motion.css`, dan `globals.css`; import melalui root locale layout. Integrasikan CSS custom properties dengan Tailwind theme utilities sesuai major version terpilih. Jangan menduplikasi definisi di CSS dan TypeScript; gunakan CSS variables untuk visual, TS untuk schema/konfigurasi nonvisual.

### 3.2 Color and theme tokens (baseline)

| Semantic token | Dark | Light | Purpose |
|---|---|---|---|
| `--color-bg` | `#080909` | `#F0F1EE` | Global canvas |
| `--color-surface` | `#151817` | `#E0E3DE` | Surface / panel |
| `--color-surface-raised` | `#222826` | `#FFFFFF` | Dialog / selected surface |
| `--color-text` | `#F0F1EE` | `#111413` | Main text |
| `--color-muted` | `#A7B0A9` | `#505A55` | Secondary text |
| `--color-subtle` | `#929995` | `#606B65` | Small metadata (validate contrast) |
| `--color-line` | `#3E4844` | `#B4BCB6` | Decorative dividers |
| `--color-control-border` | `#75847C` | `#68766E` | Functional boundary |
| `--color-accent` | `#A8BDB0` | `#435E50` | Muted Steel Green, emphasis / link |
| `--color-on-accent` | `#111413` | `#FFFFFF` | Text on accent |
| `--color-focus` | `#C5E2D0` | `#315B48` | Visible focus ring |

Theme preference: `system` (default), `light`, `dark`. Resolve system with `prefers-color-scheme`; persist explicit user choice. Support instant first paint without visible theme flash; ensure CSS `color-scheme` matches resolved theme. Use next-themes only as narrowly scoped client provider; no duplicated server content. Apply native browser form/scrollbar styling consistent with system. Theme switch must be keyboard accessible and labeled in each locale. Verify colors on actual background, overlay and all component states; table colors are baseline, not a WCAG certification. Status colors to be added as semantic tokens only if required.

### 3.3 Global typography — required

**Font roles:** Geist Sans for display, headlines, body and UI; Geist Mono for short technical labels and code. Noto Sans JP for Japanese script. Use open-source licensed variable/subset fonts with local hosting/next/font. Include proper Latin-extended coverage for German umlauts, ß and common international characters. Load Japanese subsets only when needed; avoid downloading all CJK glyphs eagerly. Test actual font weights and glyph coverage in each locale. Japanese font is a coordinated script-specific family, not a visual inconsistency.

Use CSS variables `--font-latin-sans`, `--font-latin-mono`, `--font-jp` from the font loader. Semantic aliases `--font-sans` / `--font-mono` resolve by locale; a consistent Latin wordmark PDA. stays Geist Sans in every locale. Inline code remains monospaced for ASCII with Japanese fallback if needed.

| Role | Fluid size (min–max, CSS px at 16px root) | Weight | Latin line height | Latin tracking |
|---|---:|---:|---:|---:|
| display-hero | 48–112 | 500 | 0.98–1.08 | -0.045em |
| display-section | 36–80 | 500 | 1.05–1.12 | -0.035em |
| heading-1 | 32–64 | 500 | 1.12 | -0.03em |
| heading-2 | 28–48 | 500 | 1.18 | -0.025em |
| heading-3 | 22–32 | 600 | 1.25 | -0.015em |
| lead | 19–24 | 400 | 1.5 | -0.01em |
| body | 16–18 | 400 | 1.65 | normal |
| body-small | 14–15 | 400 | 1.55 | normal |
| label | 13–14 | 500 | 1.4 | 0.025em |
| caption | 12–14 | 400 | 1.5 | normal |
| code / technical | 13–14 | 400/500 | 1.6 | normal |

Body default min 16px; essential navigation and controls use 14px or higher. Captions must not contain crucial information in illegibly small text. Use semantic H1/H2/H3 and landmark structure; typography class is independent of semantic heading level. One meaningful H1 per page. No hardcoded pixel font-size on page components. Use rem-based `clamp()` and preserve browser zoom. Avoid placing body text in image, SVG or WebGL.

**Locale-specific optical rules:**

| Locale | Typography rule |
|---|---|
| EN | Geist Sans; editorial uppercase only for short intentional headings/labels |
| ID | Same scale and weights; accommodate longer phrases; no artificial line breaks |
| DE | Same scale; `hyphens: auto` for eligible prose; reserve width for compound words and long labels; avoid clipping and forced uppercase |
| JA | Noto Sans JP; heading optical line-height 1.25–1.4, body 1.75–1.85; normal tracking; `line-break: strict` for Japanese text; no forced uppercase; do not split graphemes or break Japanese punctuation rules |

All languages share semantic role sizes, hierarchy, spacing tokens and grid. Japanese optical adjustment may change computed line-height and font-size slightly at role level after testing, never through individual component overrides. Do not claim language proficiency from translated content. Use idiomatic localization rather than word-for-word translation.

Illustrative CSS foundation (not production-tested):

```css
:root {
  --font-sans: var(--font-latin-sans), system-ui, sans-serif;
  --font-mono: var(--font-latin-mono), ui-monospace, monospace;
  --type-display-hero: clamp(3rem, 1.7rem + 5.5vw, 7rem);
  --type-display-section: clamp(2.25rem, 1.35rem + 3.8vw, 5rem);
  --type-h1: clamp(2rem, 1.3rem + 3vw, 4rem);
  --type-h2: clamp(1.75rem, 1.2rem + 2.2vw, 3rem);
  --type-h3: clamp(1.375rem, 1.15rem + 1vw, 2rem);
  --type-lead: clamp(1.1875rem, 1.08rem + .45vw, 1.5rem);
  --type-body: clamp(1rem, .95rem + .2vw, 1.125rem);
  --type-small: clamp(.875rem, .85rem + .1vw, .9375rem);
  --type-label: clamp(.8125rem, .79rem + .1vw, .875rem);
  --type-caption: clamp(.75rem, .7rem + .2vw, .875rem);
  --type-code: var(--type-label);
  --leading-display: 1.03;
  --leading-heading: 1.18;
  --leading-body: 1.65;
  --tracking-display: -.045em;
  --tracking-heading: -.025em;
  --tracking-label: .025em;
}
html:lang(ja) {
  --font-sans: var(--font-jp), var(--font-latin-sans), system-ui, sans-serif;
  --font-mono: var(--font-latin-mono), var(--font-jp), monospace;
  --leading-display: 1.3;
  --leading-heading: 1.4;
  --leading-body: 1.8;
  --tracking-display: normal;
  --tracking-heading: normal;
  --tracking-label: normal;
  line-break: strict;
}
body { font-family: var(--font-sans); font-size: var(--type-body); line-height: var(--leading-body); }
.type-display-hero { font-size: var(--type-display-hero); line-height: var(--leading-display); letter-spacing: var(--tracking-display); font-weight: 500; }
.type-label { font-size: var(--type-label); letter-spacing: var(--tracking-label); font-weight: 500; }
:lang(de) .prose { hyphens: auto; }
.wordmark { font-family: var(--font-latin-sans), system-ui, sans-serif; }
```

Set additional role classes (`type-h1`, `type-h2`, `type-body`, etc.) in the same global typography file. Avoid fixed line counts, manual `<br>` in translated sentences, and text truncation for primary content. Text animation must preserve one accessible, readable source string; decorative split layers hidden from assistive tech. For Japanese use grapheme-aware splitting if essential; prefer whole-line reveal.

### 3.4 Global spacing — required

Use a 4px base scale expressed in rem. Primitive spacing values below include intermediate values when useful. Components cannot introduce one-off `gap-[13px]`, `p-[27px]`, etc. Fluid sizes must be derived from these tokens; borders, icon strokes and art-directed positioning are exceptions when justified.

| Token suffix | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32 | 40 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| px | 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64 | 80 | 96 | 128 | 160 |

Semantic mapping (mobile → tablet → desktop):

| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `--page-gutter` | 16–24 | 24–40 | 48–80 |
| `--grid-gap` | 16 | 20 | 24 |
| `--section-space` | 48–80 | 64–96 | 96–160 |
| `--panel-padding` | 16–20 | 20–24 | 24–32 |
| `--stack-tight` | 8 | 8 | 8 |
| `--stack-normal` | 16 | 16 | 16 |
| `--stack-loose` | 24 | 32 | 32 |
| `--control-gap` | 8 | 8 | 12 |
| `--nav-offset` | 72 | 80 | 88 |

Component group spacing belongs to parent Stack/Grid, not cumulative margin on every child. Use logical properties `padding-inline`, `margin-block`, `gap`; use consistent box sizing, `min-width: 0`, and explicit aspect ratios for media. No horizontal page overflow. Negative spacing is limited to intentional editorial overlap with a non-overlap fallback.

### 3.5 Responsive layout grid — required

| Breakpoint | Viewport | Columns | Gutter / gap | Design intent |
|---|---|---:|---|---|
| Compact | < 768px | 4 | 16–24 / 16px | Touch-first composition |
| Medium | 768–1023px | 8 | 24–40 / 20px | Tablet editorial grid |
| Wide | ≥ 1024px | 12 | 48–80 / 24px | Asymmetric cinematic composition |
| XL | ≥ 1536px | 12 | capped | Avoid excessively wide prose and media |

Global content container max width: 1440px including inner padding if `box-sizing: border-box`. Hero and special feature media may be full bleed, while text aligns to container grid. Reading column max ~68–72ch for Latin, use a narrower optical equivalent (~34–40 ideographic characters) for Japanese. On small screens use natural width. All headlines can wrap. Hero uses min-height rather than fixed viewport clipping; `svh`/`dvh` carefully with fallback.

Layout primitives: `Container`, `Section`, `EditorialGrid`, `Stack`, `Cluster`, `Divider`, `MediaFrame`, `Prose`. Define variants such as `contained`, `full-bleed`, `reading`, `section-compact` through tokens. A project case study and About page must use the same typography and layout primitives as Home.

Illustrative CSS:

```css
:root {
  --space-1: .25rem; --space-2: .5rem; --space-3: .75rem;
  --space-4: 1rem; --space-5: 1.25rem; --space-6: 1.5rem;
  --space-8: 2rem; --space-10: 2.5rem; --space-12: 3rem;
  --space-16: 4rem; --space-20: 5rem; --space-24: 6rem;
  --space-32: 8rem; --space-40: 10rem;
  --page-gutter: clamp(var(--space-4), 3vw, var(--space-6));
  --grid-gap: var(--space-4);
  --grid-columns: 4;
  --section-space: clamp(var(--space-12), 10vw, var(--space-20));
  --panel-padding: clamp(var(--space-4), 3vw, var(--space-5));
  --container-max: 90rem;
  --reading-max: 70ch;
}
@media (min-width: 768px) {
  :root { --grid-columns: 8; --grid-gap: var(--space-5);
    --page-gutter: clamp(var(--space-6), 4vw, var(--space-10));
    --section-space: clamp(var(--space-16), 9vw, var(--space-24));
    --panel-padding: clamp(var(--space-5), 3vw, var(--space-6)); }
}
@media (min-width: 1024px) {
  :root { --grid-columns: 12; --grid-gap: var(--space-6);
    --page-gutter: clamp(var(--space-12), 5vw, var(--space-20));
    --section-space: clamp(var(--space-24), 10vw, var(--space-40));
    --panel-padding: clamp(var(--space-6), 2.5vw, var(--space-8)); }
}
html:lang(ja) { --reading-max: 38ic; }
.container { box-sizing: border-box; width: 100%; max-width: var(--container-max); margin-inline: auto; padding-inline: var(--page-gutter); }
.editorial-grid { display: grid; grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr)); gap: var(--grid-gap); }
.section { padding-block: var(--section-space); }
.prose { max-width: 70ch; max-width: var(--reading-max); overflow-wrap: break-word; }
```

Avoid double section padding: Section owns block spacing; adjacent editorial compositions may use `compact` variant if explicitly defined.

### 3.6 Global squircle shape system — required

Squircle / continuous corner is the signature shape for UI surfaces and controls. Do not use arbitrary default rounded classes or make everything a pill. Keep editorial rules, tables, dividers, large section boundaries and full-bleed photography rectilinear. Brand aesthetic is precision plus softness, not bubbly UI.

| Shape | Radius token | Use |
|---|---:|---|
| square | 0 | Editorial rules, full-bleed compositions |
| xs | 8px | Tiny icon surfaces, tags |
| sm | 12px | Button, input, theme/language control |
| md | 20px | Project thumbnail, standard card, menu surface |
| lg | 32px | Dialog, featured media frame, large panel |
| xl | 48px | Rare large hero media island |
| round | 50% | True circular avatar or circular icon control only |

```css
:root {
  --radius-xs: .5rem; --radius-sm: .75rem;
  --radius-md: 1.25rem; --radius-lg: 2rem; --radius-xl: 3rem;
  --shape-control: var(--radius-sm);
  --shape-media: var(--radius-md);
  --shape-dialog: var(--radius-lg);
}
.squircle {
  border-radius: var(--shape-radius, var(--radius-md));
}
@supports (corner-shape: squircle) {
  .squircle { corner-shape: squircle; }
}
```

Use one `Shape`/`MediaFrame` primitive or CSS utility with semantic variant. Fallback to normal border-radius on browsers without `corner-shape`. This is visually approximate by design; it is not an identical squircle. For exact continuous corners on a high-priority decorative asset, prototype a reusable SVG mask/path with consistent tokenized curvature only if necessary; never clip focus ring, text, pointer hit target, overflow menu, or scrollable content. Keep focus ring on outer wrapper when inner media clips. Test squircle in Chromium, Firefox, Safari/iOS; browser support is not universal [R1].

### 3.7 Global interaction, icon and layering tokens

- Motion tokens: `--duration-fast: 160ms`, `--duration-normal: 280ms`, `--duration-slow: 520ms`, `--duration-reveal: 720ms`; no arbitrary per-page duration. Long scroll sequences use a documented timeline, not a global CSS animation.
- Easing: `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-in-out: cubic-bezier(.65,0,.35,1)`; prefer consistent exit/entry direction.
- Icon sizes: 16, 20, 24, 32px; standard stroke 1.5–2; use Lucide where needed. Icon-only controls need accessible names.
- Z-index roles: base 0, elevated 10, sticky navigation 30, overlay 40, dialog 50, toast 60. Use CSS variables; no arbitrary 9999.
- Shadows: subtle, surface-specific; not a default on every card. Focus: 2px visible outline + offset; never remove without replacement. Minimum project target for pointer controls 44×44 CSS px when practical.

### 3.8 Component inventory

| Primitive / component | Contract |
|---|---|
| Wordmark | PDA., accessible home link, theme-aware |
| Button / TextLink | Primary, secondary, ghost variants; icon alignment; squircle for button |
| Header / Menu | Visible direct Work link and clear access to CV/contact; keyboard, responsive |
| ThemeSwitcher | System, light, dark; localized labels; persists preference |
| LocaleSwitcher | EN, ID, DE, JA labels with language names; actual URL links |
| SectionHeading | Shared kicker, heading, intro, action slots |
| ProjectCard | Shared shape, aspect ratio, title, domain, concise problem statement |
| ProjectIndex | Rows with direct links; preview on hover/focus, tap-safe mobile |
| MediaFrame | Consistent clipping and aspect ratio, caption/alt support |
| Timeline / SkillGroup | Evidence-linked skills and experience, no percentage bars |
| Article / Prose | Shared MDX typography, code, table, image, callout variants |
| Dialog / Lightbox | Focus management, Escape, labeled content; no nested trap |
| Footer | Brand, direct links, CV, copyright; optional decorative kinetic wordmark |

All states: idle, hover (fine pointer only), focus-visible, active, disabled if relevant, loading/error/empty when needed. Do not override global tokens in component examples. Ensure light and dark versions are validated independently.

## 04 — Information architecture

### 4.1 Routes

Default locale EN; use explicit locale prefix for every public content route. Proposed stable slugs are language-neutral and identical across translated equivalents, to simplify maintenance. `/{locale}` is the homepage. `/` redirects to `/en` deterministically (no forced geolocation/language redirect on localized routes). User can switch language at any time.

| Route (prefix `/{locale}`) | Purpose | Release |
|---|---|---|
| `/` | Cinematic Home | v1 |
| `/work` | Curated Work Archive | v1 |
| `/work/[slug]` | Individual case study | v1, verified projects only |
| `/about` | Professional identity and capabilities | v1 |
| `/experience` | Professional journey, education, relevant certification | v1 |
| `/contact` | Recruitment, email, LinkedIn, GitHub, CV | v1 |
| `/lab` | Working creative engineering experiments | v1.1 or v1 if real content ready |
| `/lab/[slug]` | Individual experiment and explanation | when ready |
| `/insights` | Original technical writing | when real articles ready |
| `/insights/[slug]` | Individual article | when ready |
| Localized not-found | Recovery links to Work and Home | v1 |

Root technical routes: `/sitemap.xml`, `/robots.txt`, favicon/icon and public OG assets. CV file at `/resume/[actual-file-name].pdf` or equivalent stable path. No separate recruiter mode. Hide navigation and sitemap entries for unpublished pages and incomplete translations; do not ship fake cards or empty index pages. A missing slug or unsupported locale returns proper 404.

### 4.2 Navigation policy

Desktop: editorial navigation with PDA. at left, Work / About / Experience links in a readable bar; CV/contact discoverable, theme and language controls at right. Mobile: same destinations, compact header and accessible menu. Fullscreen editorial menu is an optional enhancement, not the only access to key destinations. No animation gate. Lab/Insights added only when published. Footer repeats key links and professional links. Breadcrumbs on detailed pages.

## 05 — Page specifications

### 5.1 Home: eight chapter system

| Order | Chapter | Content / composition | Interaction |
|---:|---|---|---|
| 01 | Identity | PDA., Pradipa D Ahnaf, Software Engineer, hero portrait, concise focus, Work/CV CTA | Engineering Film, subtle depth, text reveal |
| 02 | Manifesto | Short engineering philosophy and proof-oriented copy | Masked/line reveal, readable static text |
| 03 | Featured Work | One verified flagship project; problem and outcome summary | Editorial media transition and case study link |
| 04 | Selected Work | 3–5 strongest distinct projects total including flagship (if enough); index + selective gallery | Hover/focus preview, touch alternative, color reveal |
| 05 | Capabilities | Engineering disciplines and technologies linked to evidence | Subtle diagram/label motion, no skill percentages |
| 06 | The Engineer | Concise professional journey, relevant experience, education | Layered editorial portrait or timeline |
| 07 | Experiments | Working Lab/Insights highlights only if available | One bounded visual experiment; omit if empty |
| 08 | Connection | Contact, CV, GitHub, LinkedIn, footer identity | Optional kinetic PDA. typography |

Hero desktop uses asymmetry with portrait and headline layered without occluding critical text. On compact viewports compose hero in flow: name/role and actions visible early, then portrait with simplified orbit. Respect safe areas and browser UI. All text and links remain HTML. Do not make project access depend on finishing a pinned timeline. Home can omit chapters without verified content; do not insert fake copy to fill space.

### 5.2 Work archive

A curated index, not a dump of every repository. Provide concise project name, domain, role, date/status if verified, problem summary and case study link. Desktop image-preview follows focus or pointer in a bounded region. Mobile uses inline thumbnail/active expansion and direct link; first tap must not be a trap. Add filters only if the corpus justifies them; use locale-aware labels and allow reset. No mandatory horizontal scroll for main content. Semantic list/table as appropriate.

### 5.3 Case study template

1. Project name, one-sentence summary, role, date, technologies and actual status.
2. Problem and intended users; context/constraints.
3. Solution and scope; explain why it is useful.
4. Personal contribution vs team contribution.
5. Technical architecture (diagram with textual explanation) and relevant data model/API/ERD only when verified.
6. Engineering decisions, trade-offs, debugging and challenges.
7. Screenshot gallery, captions, user flows and accessibility details as applicable.
8. Results and lessons; distinguish measured results, observed behavior and goals.
9. Repository/demo/documentation only if available and permitted; no dead links or fabricated live demo.
10. Related project(s), return to Work, contact CTA.

Use content modules with consistent prose typography. No visual filler or inaccurate dashboards. Case study website PDA. documents actual i18n, design system, motion architecture, performance results, SEO, and implementation decisions after delivery.

### 5.4 About / Experience / Contact

**About:** name, professional summary, relevant capabilities and evidence, engineering approach, education overview and links to Work/Experience. No invented experience or language fluency.  
**Experience:** actual job/internship history, education, relevant certificates and achievements with dates, responsibilities, contribution and evidence when public. Keep entries concise.  
**Contact:** clear mailto, LinkedIn, GitHub, résumé and availability statement only if true. Avoid collecting personal data through a backend form in v1. Optional copy-email control with accessible confirmation. Do not publish sensitive phone/address information unless approved.

### 5.5 Lab / Insights

Lab isolates experiments that may be heavy (WebGL, shader or visualization) from main route bundles. Each experiment includes description, accessible alternative, start/stop if relevant, source link if available, and resource limits. Insights start with genuine engineering writeups, e.g. the design system and i18n decisions from PDA. Do not generate generic SEO filler or pretend that unfinished experiments work. Publish only verified content.

## 06 — Motion and interaction system

### 6.1 Principle

Motion is functional storytelling, not decoration. Use motion to guide attention, establish hierarchy and show continuity. Maintain predictable native scroll. No scroll-jacking, custom scrollbar replacement, intrusive cursor, mandatory long preloader, auto-playing audio or blocking overlay.

### 6.2 Signature interaction — The Engineering Film

A curated ribbon/film strip of genuine project screenshots moves in a shallow orbit around the cinematic portrait. On scroll it gradually changes composition and visually hands off to Featured Work. The strip symbolizes engineering work, not an arbitrary 3D object. Start with DOM + CSS 3D + GSAP; upgrade to R3F only if the prototype needs depth/deformation that improves the experience and stays within budget. The actual project names, images and links must remain accessible in HTML outside the decorative scene. No embedded sensitive project data. Fallback is a still image/film strip with the same narrative.

### 6.3 Interaction matrix

| Element | Desktop behavior | Touch / reduced motion | Owner |
|---|---|---|---|
| Hero entrance | Short masked reveal; content visible by default | Gentle opacity or immediate | GSAP |
| Portrait | Bounded parallax, shallow depth | Scroll-based subtle or static | CSS / GSAP |
| Film strip | Scroll-linked transformation, no forced scrolling | Simpler path or still | GSAP / optional R3F |
| Section reveal | Translate/opacity, clipping within frame | Less motion or static | GSAP |
| Project index | Bounded floating preview; focus parity | Inline preview and direct link | Motion |
| Gallery | Controlled saturation, transform on fine pointer | Full color where needed | CSS |
| Page transitions | Optional short editorial wipe | Instant / simple crossfade | GSAP or Motion, one owner |
| Buttons | Subtle press / optional magnetic decoration | Press state; no cursor dependency | CSS / Motion |
| Footer | Kinetic wordmark, nonessential | Static wordmark | GSAP |
| Theme | Short color transition | Immediate if reduced motion | CSS |
| Scrolling | Native by default | Native always if needed | Optional Lenis only after QA |

### 6.4 Implementation rules

- GSAP is primary timeline/scroll orchestration; Motion handles independent component-level transitions. Do not animate the same CSS property of the same element with two libraries.
- Use GSAP cleanup/context and matchMedia; dispose listeners, observers, scroll triggers, RAF loops, textures and renderers on unmount/route change. Do not register duplicate global handlers.
- Client animation components enhance server-rendered markup. With JS disabled, core navigation, project text, contact and case studies remain visible.
- No initial CSS `opacity: 0` that depends on JS succeeding; establish animation state only after enhancement initializes.
- Honor `prefers-reduced-motion` at first render; disable parallax, cursor follower, large-scale transitions and continuous decorative motion. Provide pause/stop where continuous animations qualify. Keep keyboard focus and reading order stable during transitions.
- Fine pointer enhancements use capability detection, not width alone. Pointer-follow effects never hide OS cursor or block input.
- 3D scene loads lazily and offscreen rendering stops. Adaptive DPR, low texture sizes, WebGL context loss fallback. No critical UI in canvas; do not block LCP on WebGL initialization.
- Prototyping must include mobile and low-power browser testing, not just a high-end desktop recording.

## 07 — Content and project curation

### 7.1 Source of truth

Audit existing portfolio `https://maximust27.github.io/` and public repositories under `https://github.com/maximust27` before publishing. Candidate projects named in earlier discussion: Flowmerce, Sipandu Platform, EduTalent Holistic and PDA. (new). These are candidates, not independently audited technical facts in this blueprint. No assumption about which is best, tech stack, metrics or repository ownership until checked. User reports screenshot-only presentation with no live demos.

### 7.2 Eligibility and scoring

Eligibility gate: actual project, identifiable problem, evidence of personal contribution, permission to publish, safe sanitized assets, and enough source material to write a truthful case study. If two projects solve essentially the same problem for similar users, select the stronger one. Explain selection rationale and avoid duplicate gallery entries. Keep private work omitted or anonymized only with explicit permission.

| Criterion | Weight |
|---|---:|
| Problem-solving value / domain relevance | 30% |
| Technical complexity and decisions | 25% |
| Personal contribution | 20% |
| Completeness and evidence | 15% |
| Visual presentation | 10% |

Score each from 0–5, normalize weighted result to 100. Compare within problem group; use contribution/evidence as tie-breakers. Featured project is strongest verified overall, not necessarily the most visually impressive. Target 3–5 distinct projects on Home; fewer is acceptable if quality threshold is not met. Work Archive may include additional distinct verified projects. Do not invent scores before audit.

### 7.3 Source-driven content model

Use one language-neutral project record with localized MDX and explicit publication state. Shared facts such as slug, dates, verified stack, external links, contribution scope and assets remain centralized. Localized prose, alt text, titles, summaries, SEO fields, captions and technical narrative live alongside each locale.

Illustrative TypeScript contract:

```ts
type Locale = 'en' | 'id' | 'de' | 'ja';
type Status = 'draft' | 'published' | 'archived';
interface ProjectRecord {
  slug: string;
  status: Status;
  problemGroup: string;
  title: string;
  domain: string;
  startDate?: string;
  endDate?: string;
  stack: readonly string[];
  role: string;
  teamContext?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  assets: readonly { src: string; width: number; height: number }[];
  evidenceReviewed: boolean;
  featured: boolean;
  selected: boolean;
  publishedLocales: readonly Locale[];
}
```

Use typed build-time validation (e.g. Zod or equivalent if needed), check unique slugs, missing locale keys, missing assets, valid publish dates and link safety. Exactly one featured published project when content is ready. Skills list derived from actual work and verified experience, not from library list of this website. Public code is intentionally open; never include unpublished client materials, CV drafts, secrets, raw personal portraits or credentials in the repository.

## 08 — Technical architecture

### 8.1 Stack decisions

| Layer | Choice | Scope |
|---|---|---|
| Framework | Next.js App Router | Static-first; Server Components by default |
| Language | TypeScript strict + React | Typed components and content |
| Styling | Tailwind CSS + global CSS tokens | Design system, not utility chaos |
| Motion | GSAP + ScrollTrigger | Narrative and scroll timelines |
| UI motion | Motion | Only independent transitions where justified |
| 3D | Three.js + React Three Fiber + Drei | Lazy-loaded signature or Lab if required |
| Scroll | Native; Lenis optional | Add only when proven beneficial |
| Localization | next-intl | Static localized routes and message formatting |
| Theme | next-themes (or equivalent lightweight implementation) | System/light/dark |
| Content | MDX + typed data | Build-time, source-managed |
| Icons | Lucide | Small consistent icon set |
| Quality | ESLint, Prettier, TypeScript, Vitest, Playwright | CI gates |
| Hosting | Vercel Hobby, public GitHub | No paid service by default |
| Monitoring | Vercel Analytics / Speed Insights | Optional within free quota and privacy review |

Select compatible stable package versions at initialization, commit lockfile, document Node/package manager version, and do not assume a specific Next/React major before compatibility check. Use pnpm by default (proposed). Avoid unused library installs. No React Native, database, auth, CMS, or runtime content API in v1. Libraries listed as optional must be justified by a working feature.

### 8.2 Rendering strategy

```mermaid
flowchart TD
  A[Typed content and localized MDX] --> B[Next.js Server Components]
  B --> C[Static HTML and metadata per locale]
  D[Global design tokens] --> B
  D --> E[Client interaction islands]
  C --> F[Vercel CDN and browser]
  E --> F
  G[Lazy WebGL and motion] --> E
  C --> H[Search crawlers and accessible content]
```

Use build-time routes via `generateStaticParams` for locale and published slugs. Static rendering is a route property to verify in build output; avoid request-time APIs on content routes. Implement minimal client boundaries for theme, menu, animations, lightbox and filters. Do not mark entire layout/pages as `use client`. Render semantic content from server. Use standard Vercel Next.js deployment (not necessarily `output: export`, which has different feature constraints). No middleware/proxy on every request solely for language; prefer deterministic root redirect and explicit links. If next-intl requires setup-specific static request locale APIs, implement according to pinned version docs [R2–R4].

### 8.3 Suggested repository tree

```text
pda-portfolio/
├── docs/
│   ├── MASTER_BLUEPRINT.md
│   └── decisions/                 # ADRs for deviations
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx          # html lang + fonts + global CSS
│   │   │   ├── page.tsx
│   │   │   ├── work/page.tsx
│   │   │   ├── work/[slug]/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── experience/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── lab/                # published experiments only
│   │   │   ├── insights/           # published articles only
│   │   │   └── not-found.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── icon.svg
│   ├── components/
│   │   ├── layout/                # Container, Section, Grid, Stack
│   │   ├── ui/                    # Button, ThemeSwitcher, Shape, Dialog
│   │   ├── navigation/
│   │   ├── work/
│   │   ├── sections/
│   │   └── motion/                # reusable client enhancement primitives
│   ├── features/
│   │   └── engineering-film/      # isolated signature interaction
│   ├── content/
│   │   ├── projects/              # shared data + en/id/de/ja MDX
│   │   ├── experience/
│   │   ├── profile/
│   │   └── insights/
│   ├── i18n/                     # routing, locale config, request config
│   ├── messages/                 # en.json, id.json, de.json, ja.json
│   ├── lib/                      # SEO, content loaders, schemas, env
│   └── styles/
│       ├── tokens.css
│       ├── typography.css
│       ├── layout.css
│       ├── motion.css
│       └── globals.css
├── public/
│   ├── images/                   # approved, optimized assets only
│   └── resume/                   # approved public CV only
├── tests/                        # unit + e2e + accessibility checks
├── .github/workflows/ci.yml
├── .env.example                  # no secrets
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
└── README.md
```

Adjust file conventions to pinned Next version; keep boundaries and source-of-truth intent. Locale root layout owns `<html lang>` and `<body>` (avoid nested duplicate root HTML). Root redirect configured outside locale route; handle non-localized technical routes explicitly. Choose license for public source with owner approval; code license does not automatically license portrait or third-party project assets. Add credits and assets policy to README.

### 8.4 Architecture quality rules

Feature modules separate data, presentation and animation. Reusable components must not depend on route-specific hardcoded strings. Keep component APIs small; use composition over overengineering. Validate external URLs, safely render trusted repository-owned MDX only, and escape JSON-LD output (including `<`). All external links use safe navigation behavior. No secrets in client code or public repo. Git branches/PRs should scope changes; each feature adds tests and updates decisions when necessary.

## 09 — Internationalization

| Locale | Display name | Target | Font |
|---|---|---|---|
| `en` | English | Global, default and x-default | Geist |
| `id` | Bahasa Indonesia | Indonesia | Geist |
| `de` | Deutsch | German-speaking audience | Geist |
| `ja` | 日本語 | Japan | Noto Sans JP + Geist for brand/code |

All locales share a route manifest, component tree and design system. UI strings from message dictionaries; long-form case studies from per-locale MDX. Use locale-aware dates/numbers through Intl. Do not concatenate sentence fragments, do not embed flags as the sole language selector, and do not auto-translate user name or technology names. Use human review of DE/JA translations before publication. Avoid implying proficiency beyond actual evidence.

Example `/en/work/flowmerce`, `/id/work/flowmerce`, `/de/work/flowmerce`, `/ja/work/flowmerce` only when each equivalent exists. Switcher preserves semantic page/slug when translation exists; otherwise direct to appropriate localized index with clear notice. No English-only duplicate page under `/ja` or `/de` that pretends to be translated. For missing translation keep route unpublished and omit hreflang/sitemap entry; fallback UI copy only where appropriate, with CI check for missing release strings. Default English is a navigation preference, not a license to index untranslated duplicates. Ensure `lang` matches document content.

Test 4 locales × 2 resolved themes × desktop/mobile, plus system preference mode. Test German long compound words, Japanese punctuation, translated headings, nav items, focus states, body wrapping and text zoom. Locale changes should not unexpectedly reset theme.

## 10 — SEO, GEO and AEO

### 10.1 Strategy

Priority 1: own name and professional identity (`Pradipa D Ahnaf`, `PDA. portfolio`, `Pradipa D Ahnaf Software Engineer`, verified GitHub handle). Priority 2: project and domain discovery through precise problem-oriented titles, technologies and architecture evidence. Priority 3: original technical insights with genuine depth. Generic terms such as software engineer portfolio are competitive; do not keyword-stuff or promise ranking.

GEO/AEO means making public factual content discoverable, understandable and useful when answering relevant questions. Google generative search relies on foundational SEO and valuable content, not special markup or `llms.txt` hacks [R6]. Presence in Google/Bing/ChatGPT answers is never guaranteed.

### 10.2 Technical checklist

- Build server-rendered HTML with meaningful H1, headings, paragraphs, descriptive links, alt text, landmarks and direct project links. Important information not canvas-only or hover-only.
- Unique localized title and meta description per page. Example English Home title: `Pradipa D Ahnaf — Software Engineer | PDA.`. Actual descriptions must match verified content.
- Define production origin with a single validated config such as `SITE_URL`; candidate `https://pradipadahnaf.vercel.app` is not verified available. Never use ephemeral preview hostname as canonical.
- Each localized page has self-referencing canonical. Use reciprocal `hreflang` for all published equivalents incl. itself, plus `x-default` pointing to English equivalent. Generate from same route manifest; no alternate pointing to nonexistent/redirect/404 page [R5].
- Use Next Metadata API, OG/Twitter previews, accessible favicon, locale-specific title/description, and approved portrait/project share image (1200×630 target).
- `sitemap.xml` lists only public canonical indexable 200 URLs; truthful `lastModified`, based on content update not every build. Use one reliable hreflang implementation; HTML metadata primary, sitemap alternates optional only if generated consistently.
- `robots.txt` allows production public content and needed assets; specify sitemap. Allow Googlebot, Bingbot and OAI-SearchBot. GPTBot training policy is separate: proposed privacy-conscious disallow until owner decides [R7]. Robots is not security; never publish confidential files.
- Preview/staging deployments noindex or protected. Do not rely solely on robots blocking to remove indexed URLs. Check actual response headers and tags after deployment; production must not accidentally inherit noindex.
- Localized proper 404, root redirect, broken links, canonical host, HTTPS and redirect hygiene. No automatic forced geo redirect for localized pages.

Example production robots intent (adjust after decision):

```text
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /

Sitemap: https://PRODUCTION-HOST/sitemap.xml
```

### 10.3 Structured data and entity consistency

Generate JSON-LD from verified source records and visible content. Home/About: `Person` with stable `@id` (e.g. `https://PRODUCTION-HOST/#person`), name, jobTitle, url, approved image and verified `sameAs` links; `ProfilePage` where the page actually focuses on this person; `WebSite` for site identity. Project: use appropriate `CreativeWork` or `SoftwareApplication` only when the properties are supported by facts; `BreadcrumbList` for actual visible trail. Insights: `Article`/`BlogPosting` for actual articles. Do not invent ratings, employers, credentials, salary, user metrics or review data. Schema validity does not guarantee rich results. Do not use fake FAQ markup. Use concise direct summaries and meaningful technical explanations for human readers and AI systems alike.

### 10.4 Launch and measurement

1. Confirm production hostname, validate live HTML, canonical, hreflang, sitemap, robots and social cards.
2. Add URL-prefix property in Google Search Console for actual `vercel.app` origin, verify via supported HTML tag or file; submit sitemap and inspect/request indexing for key pages. No need to buy domain for initial launch.
3. Verify Bing Webmaster Tools and submit sitemap; monitor crawl/index reports. Optional free IndexNow submission if implementation/ownership makes sense.
4. Link actual portfolio from GitHub profile, pinned repository, LinkedIn website/contact and other relevant professional profiles; update old GitHub Pages portfolio with clear link/redirect where feasible.
5. Monitor indexed pages, search queries, impressions, clicks and actual referral sources (where available); record baseline. Track useful content changes, not vanity keyword counts.
6. `llms.txt` optional only if a specific consumer benefits; not necessary for Google. Never treat it as ranking signal or substitute for crawlable HTML.

## 11 — Performance, accessibility and privacy

### 11.1 Performance budgets

Targets, not measured claims. Record test configuration and date with results.

| Metric | Target |
|---|---|
| Core Web Vitals (field, p75 when enough data) | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 [R8] |
| Lighthouse mobile Performance | ≥ 90 for key routes, stretch 95+ |
| Lighthouse Accessibility / Best Practices / SEO | ≥ 95 / ≥ 95 / target 100, plus manual checks |
| Initial Home compressed JS | Proposed ≤ 250 KiB, excluding lazily loaded WebGL chunks; establish actual baseline |
| Initial critical route transfer | Proposed ≤ 1 MiB on mobile, prioritize hero image and fonts |
| Hero responsive image | Aim ≤ 300 KiB mobile and ≤ 600 KiB desktop if quality holds |
| Initial WebGL bytes | 0 when offscreen/nonessential; lazy load after primary content |

Use modern responsive AVIF/WebP or suitable image formats, dimension reservations, appropriate `sizes`, next/image or preoptimized static assets as appropriate, font-display and subset discipline. Only preload true LCP resource, not all images or Japanese fonts on every locale. Lazy load lower content, control GPU DPR and texture size, stop offscreen RAF, minimize layout thrash, use transform/opacity where possible. Avoid expensive full-page filters. Measure mobile network/CPU throttling and actual devices. If budget conflicts with spectacle, simplify animation rather than sacrifice core access. CI report budget regressions; adjust budgets only with reason and data.

### 11.2 Accessibility

Target WCAG 2.2 AA [R9] plus project preference 44px touch targets where practical. Contrast ≥4.5:1 normal text / ≥3:1 large text and applicable UI components; validate actual state pairings. Semantic landmarks, skip link, accessible names, logical keyboard/tab order, visible focus, text alternatives, correctly managed dialogs, no focus trapped in animation, no essential content hover-only. Honor `prefers-reduced-motion` and stop nonessential persistent motion. Preserve zoom and text-spacing overrides, reflow at 320 CSS px and 200% zoom; no clipped long German/Japanese strings. Test keyboard, screen reader spot checks and reduced-motion mode. Lighthouse/axe scores alone do not establish compliance. Decorative canvas, duplicated animation layers and film ribbon may be `aria-hidden` if equivalent content exists.

### 11.3 Privacy and public repository

No runtime data collection form or paid API in v1. Verify professional links and public résumé contents before release. Remove confidential screenshots, tokens, API keys, passwords, internal endpoints, private contact info and EXIF. Sanitize data at source, not just visually blur if underlying raw file is exposed. Public repo includes approved assets only and license/credits; raw photos kept outside repo. Use privacy-conscious analytics within allowed plan, disclose if enabled, check applicable requirements before using tracking/cookies. Keep environment variables server-only unless intentionally public. Use basic security headers where compatible with Next/Vercel; test CSP if introduced, no wildcard shortcut for animation libraries.

## 12 — Development roadmap

Execution order: design system first, content foundation second, creative experience after stable structure. Do not start by coding a heavy hero animation before resolving layout and content.

| Phase | Deliverables | Exit condition |
|---|---|---|
| 0. Audit | GitHub/content inventory, duplicate problem grouping, approved portrait/CV assets, project evidence | Curated candidate list and factual records |
| 1. Foundation | Repo, Next/TS, dependencies, CI, route manifest, i18n, theme, global tokens, primitives | 4 locales and 2 themes render common components; build green |
| 2. Visual prototype | Hero, nav, typography, spacing, squircle, representative Work/Case Study in mobile/desktop | Art direction and accessibility reviewed before full build |
| 3. Static site | Home, Work, case studies, About, Experience, Contact; localized content | All core content usable with JS off; no placeholder facts |
| 4. Motion | Engineering Film prototype, project preview, section/page transitions, responsive/reduced motion | Performance budgets and touch/keyboard parity pass; 3D only if justified |
| 5. Discovery | SEO metadata, structured data, hreflang, sitemap, robots, OG, internal links | Automated route/metadata validation; translation review |
| 6. QA | Cross-browser, viewport, theme, locale, keyboard, reduced motion, performance | Acceptance gates met or documented exception accepted |
| 7. Launch | Vercel deployment, GSC/Bing verification, portfolio backlink updates | Production origin confirmed; smoke test and indexing submissions |
| 8. Evolution | Real Lab, Insights, additional project case studies | Each published item adds substantive value |

No fabricated completion dates; each phase is complete only once exit criteria are met. Work can proceed on foundation before photo or final project choice, with clearly labeled internal placeholders not shipped publicly.

## 13 — Quality gates and acceptance criteria

### 13.1 CI pipeline

On PR/main: reproducible install with frozen lockfile, formatting check, lint, TypeScript typecheck, content validation, unit tests, production build, Playwright smoke tests, accessibility checks on representative routes, SEO link/metadata checks. Use browser snapshot checks for design system and major route regressions. Capture Lighthouse reports on production-like build; if CI environment unstable, repeat representative tests and document environment. Avoid shipping with known critical accessibility, broken navigation, or leaking secret. No external paid tooling required.

### 13.2 Test matrix

| Dimension | Coverage |
|---|---|
| Viewports | 320, 360/390, 430, 768, 1024, 1440, 1920 CSS px representative |
| Locale | en, id, de, ja |
| Theme | light, dark; system follows OS and persists override |
| Browser | Chromium, Firefox, WebKit; real iOS Safari / Android Chrome when available |
| Input | mouse, touch, keyboard; screen reader spot checks |
| Motion | normal, reduced motion, disabled JS, WebGL unavailable/context loss |
| Network | mobile throttled, normal desktop, asset failure |
| SEO | raw HTML, 200/404, canonical/hreflang, sitemap, robots, OG, noindex |

Cover all 4 locales × 2 themes for key routes and responsive widths through automated checks; use targeted manual pairwise checks across other combinations. Verify font loading, no layout shift, no horizontal overflow, no clipped focus, no hydration mismatch, no unhandled JS errors, no missing translations. Screenshots in case studies should retain color and aspect ratio. Validate squircle fallback visually, not only computed CSS.

### 13.3 Definition of Done — release v1

- [ ] PDA. identity, name and role consistent across all locales and metadata.
- [ ] Brand and cinematic photo approved, or explicit approved non-photo fallback.
- [ ] Global typography, locale optical rules, font loading, spacing/grid tokens, color themes, squircle and motion tokens implemented centrally.
- [ ] No ad hoc style values in pages except documented art-direction exceptions; shared primitives reused.
- [ ] Light/Dark/System working without visible flash or losing content.
- [ ] Home, Work, verified case study routes, About, Experience, Contact are complete; all published locales actually translated.
- [ ] Curated projects solve distinct problems; actual contribution and evidence checked; no fake metrics/demos.
- [ ] CV and direct contact accessible from key routes, no recruiter mode.
- [ ] All primary content and navigation work without motion/WebGL; accessible keyboard/touch alternatives.
- [ ] No overflow at 320px, no clipping of Japanese/German content; layout and token consistency across themes.
- [ ] Squircle in supported browsers; graceful border-radius fallback elsewhere; focus not clipped.
- [ ] Performance budget results documented, reduced-motion and cross-browser checks pass.
- [ ] Metadata/JSON-LD/hreflang/canonical/robots/sitemap validated; preview excluded from indexing.
- [ ] Production origin stable, HTTPS, all direct links verified; no secrets or confidential assets in public repo.
- [ ] README explains setup, architecture, content workflow, license, and tests; lockfile and CI committed.
- [ ] Vercel production smoke test; Search Console and Bing submissions attempted after verification; indexing tracked separately.

## 14 — Deployment and maintenance

Use a new public GitHub repository (name proposed `pda-portfolio`) and Vercel Hobby with default `vercel.app` subdomain. Connect GitHub main branch to production and use PR previews. Set `SITE_URL` to actual production origin; no unverified domain assumptions. Keep preview noindex/protected, ensure static route builds and no unused serverless functions. Vercel Hobby is limited to personal noncommercial use and usage caps [R10]; target zero recurring cost is conditional, not guaranteed perpetual pricing. If scope becomes commercial or usage exceeds limits, reassess compliant hosting rather than silently upgrading or adding cost.

Maintenance workflow: add project in typed catalog, add approved localized content/assets, run validation/CI, deploy, inspect routes and sitemap. Update translations together or publish locale variants independently with correct alternate map. Audit dependency updates, asset sizes, broken links, and actual search visibility periodically. Do not rewrite the entire site for every new project; design system should scale. Avoid automated publishing of unverified AI-written articles.

## 15 — Decision log and open items

### 15.1 Confirmed by user

| ID | Decision |
|---|---|
| D01 | Job offerings and reputation among tech enthusiasts; professional identity Software Engineer focused on web |
| D02 | Brand PDA.; public name Pradipa D Ahnaf; professional, innovative, creative, reliable |
| D03 | Two supplied cinematic editorial references + Komlabs interactivity; creative ambition 9/10 |
| D04 | Portrait may be AI-treated from owner's future source photo |
| D05 | Best projects with distinct problem-solving value; choose best if problem overlaps |
| D06 | Public repository; build from zero; portfolio itself becomes a project |
| D07 | No recruiter mode; same experience for all audiences; no audio |
| D08 | English, Indonesia, German and Japanese; light/dark/system with system default |
| D09 | Source-managed content; Vercel subdomain; target no additional costs |
| D10 | Global typography for all locales, global spacing/layout/gap/padding and squircle system required |

### 15.2 Proposed baseline decisions by assistant (not independent user confirmations)

Next.js static-first, Geist Sans/Mono + Noto Sans JP, Muted Steel Green, semantic token values, exact breakpoints, radii, global type scale, English default, explicit locale URLs, Editorial Navigation, Engineering Film, Controlled Color Reveal, no mandatory 3D at initial load, candidate sitemap and staged Lab/Insights, performance budgets and project scoring. User delegated screenshot treatment; others are reasoned defaults based on discussion. Validate design feel using prototype; change through decision log, not ad hoc edits. Tagline remains working copy.

### 15.3 Inputs still required / verification pending

- Actual portrait source and approved edited asset.
- Audit all relevant GitHub repos and old portfolio; actual case study data, roles, dates, images, permissions and project scores; choose featured project based on audit.
- Approved public CV, professional links and contact address; verify profile claims and certifications.
- Review translation quality, particularly DE and JA.
- Confirm repository name, source license, production Vercel hostname and GPTBot training preference.
- Prototype typography, squircle, navigation, motion and mobile equivalence against real content and browsers.
- Measure production performance, accessibility, indexing and quota usage. No actual implementation, design renders, repository edits or deployment performed by this blueprint.

## 16 — Implementation contract for coding agents

Read this blueprint before modifying PDA. Implement in roadmap order. Reuse shared design primitives and tokens, keep core content server-rendered, and do not introduce expensive dependencies, new sections, paid services or invented personal facts without justification. Do not use unrelated template design defaults. Do not hardcode page-specific typography, arbitrary padding/gap or radius where semantic tokens exist. Use actual locale-specific content and theme variables. If a user-provided constraint conflicts with a proposed default, the user constraint wins; update this document/ADR accordingly.

For each milestone report:

1. What files/features changed and why.
2. Which blueprint requirements are satisfied.
3. Commands/tests actually run and results; do not claim unrun checks passed.
4. Any deviation, blocked input or placeholder (unverified content must not ship).
5. Screenshot/visual review for affected mobile/desktop, light/dark and at least relevant locale variations.

Suggested initial milestone: establish repo, global design system, responsive primitives, theme and four-locale routing, then create a small internal UI specimen showing the same hero heading, button, project thumbnail and prose in every locale. Verify grid alignment, readable translations, real font glyphs and squircle fallback before creating all pages. Do not expose the internal specimen as an indexable production route.

## 17 — References

**User design inputs:** two supplied cinematic editorial screenshots (`desain1.webp`, `desain2.webp`), Komlabs screen recording, prior portfolio, and decisions recorded above. They are inspiration, not licensed assets to copy into the new website. Keep third-party imagery out of production without permission.

**Primary technical references checked for this blueprint (7 December 2026):**

- [R1] MDN, CSS `corner-shape` — support and fallback: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape
- [R2] Next.js internationalization: https://nextjs.org/docs/app/guides/internationalization
- [R3] next-intl locale routing and static rendering: https://next-intl.dev/docs/routing/setup
- [R4] Next.js metadata API: https://nextjs.org/docs/app/api-reference/functions/generate-metadata ; sitemap: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap ; robots: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
- [R5] Google Search Central, localized versions: https://developers.google.com/search/docs/specialty/international/localized-versions ; multilingual sites: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites/
- [R6] Google Search Central, optimizing for generative AI features: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- [R7] OpenAI crawler controls: https://developers.openai.com/api/docs/bots
- [R8] web.dev, Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds
- [R9] W3C, WCAG 2.2: https://www.w3.org/TR/WCAG22/
- [R10] Vercel Hobby and limits: https://vercel.com/docs/plans/hobby ; https://vercel.com/docs/limits ; https://vercel.com/legal/terms
- [R11] Geist font and license: https://vercel.com/font ; https://github.com/vercel/geist-font

**Implementation / visual reference links (recheck details during implementation):**

- Komlabs: https://komlabs.id/
- Existing portfolio: https://maximust27.github.io/
- GitHub profile: https://github.com/maximust27
- Lusion, creative technology inspiration: https://lusion.co/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Motion: https://motion.dev/
- React Three Fiber: https://r3f.docs.pmnd.rs/
- Noto Sans JP: https://fonts.google.com/noto/specimen/Noto+Sans+JP

---

**PDA. — Not just a portfolio. A demonstration of engineering.**

End of baseline v1.0.0. Keep subsequent decisions traceable; do not treat proposed values as measured outcomes.


### Owner decision — launch project selection (2026-12-07)

The owner confirmed five Selected Work candidates for Home, in order: Flowmerce, SIPANDU, M-Natsir, EduTalent, and Marketplace Kampus. The Work archive will include the same five launch candidates once individually approved for publication. Flowmerce remains the proposed flagship; Marketplace Kampus emphasizes the two-sided campus marketplace rather than retail POS/inventory. The PDA. website itself remains a future case study, outside these five. See `docs/PROJECT_AUDIT.md` for evidence, outstanding review gates, and provisional feature rationale. This decision supersedes any earlier suggestion to keep Marketplace Kampus archive-only; it does not waive publication, contribution, translation, or asset review requirements.

### Owner decision — smooth scrolling and email contact form (2026-12-07)

The owner wants a more dynamic, Komlabs-inspired scroll experience and an email form at the bottom of the site, matching the functional purpose of the legacy portfolio. This overrides the earlier v1 no-form decision: use the existing FormSubmit provider, no custom database/backend mail server or paid service by default. Collect only name, email and message; disclose third-party processing and retention, keep anti-spam measures, permit native verification fallback and direct email. Verify activation and delivery before release. No public phone number copied. The art-direction prototype includes the form; production contact integration remains a later phase.

Smooth scrolling: native anchor smoothing and eased spatial studies are the baseline; explicitly add Lenis for desktop wheel smoothing after the owner generates the npm lockfile and after accessibility/scroll tests. Preserve native touch and keyboard, nested scroll and reduced-motion, and synchronize with GSAP ScrollTrigger. No scroll hijacking or artificial scrollbars. Increase creative energy via bounded composition changes, not perpetual decoration. See docs/ART_DIRECTION.md.

### Owner decision — scroll-driven work and closing composition (2026-12-07)
Selected Work must automatically advance through the five projects as the visitor scrolls, with a layered card/photo stack whose outgoing card moves behind the others. Preserve explicit project links for navigation, reverse on upward scrolling, and keep all content accessible in static fallback. Full-width continuous right-to-left typography ribbon adapts to viewport, with pause and reduced-motion support. The footer scrolls upward in front of and overlaps the final main section (owner corrected direction using two Komlabs screenshots). The footer first enters normally until 50% of its actual height is visible; only then may the closing chapter stick and the remaining footer rise over it. Footer itself remains in normal flow with a higher stacking layer. Bound overlap to available viewport space; tall footers without a useful overlap use normal flow. Preserve access to the contact form and reduced-motion/short-screen fallback. Contact form remains before the footer. See docs/ART_DIRECTION.md.

### Owner decision — experimental signature hero (03C)

Preserve hero A as comparison and explore hero B on a separate internal route. Aim for an unframed central portrait, continuous film orbit, opening choreography, pointer depth and scroll handoff to manifesto. Keep actual identity and navigation in HTML, respect static/reduced-motion fallbacks and avoid additional scroll ownership. Approved portrait and project images remain required. Evaluate native CSS 3D first, then Three.js/R3F only with real assets and npm-generated lockfile. No final approval implied.

### Owner decision — signature hero selected (supersedes 03C experiment)

Use Hero B as the sole art direction for future homepage development. Retire Hero A and its comparison controls. Preserve first-viewport composition, lower translucent film, all five projects, scroll stack, continuous ribbon, contact form, and delayed foreground footer overlap. The earlier structural prototype remains an internal specimen. Actual portrait/project imagery and production content still require approval and validation.

### Phase 04A implementation decision — real routes and publication gate

Use the accepted Signature Hero composition at the actual locale homepage, with shared Work, case-study, About and Contact components. Local development may inspect the selected draft records with explicit review notices; every production build remains published-only and noindex until launch approval. A missing published project/locale is not a release page. Only register approved image derivatives; withhold unverified Experience, CV and links. See docs/PHASE_04.md.

### Owner refinement — capabilities within Selected Work

On Home, place engineering technologies alongside each selected project in the scroll-driven story, together with a short description, the problem and the implemented solution. Do not repeat the standalone capabilities list on Home; retain the overview on About and deeper engineering decisions, contribution and evidence in case studies. Keep the approved scroll-first composition and responsive readable fallback.

### Phase 04A.1 — maintainable production ownership

Keep production Home sections and motion under `features/portfolio`, review wrappers separate, shared SiteShell/navigation in components, per-project source entries behind one catalog and profile configuration. All release visibility is determined by existing publication/locale approval rules. Run content and media validation before build, native unit tests and production route smoke checks in CI; add locked Playwright tooling for browser regression. No speculative backend or new visual sections.

### Owner decision — visual and interaction baseline locked (2026-12-07)

The owner accepted the footer stability refinement and explicitly locked the current experience. Baseline: main 7134c033f912f77841761ee5de6625492e6bb96f, merged PR #7, including the selected Signature Hero B, first-viewport fit, translucent lower film, manifesto, featured work, scroll-driven selected work with description/problem/solution/stack, ribbon, About, contact form, and normal-entry/50%-delayed foreground footer. Preserve design tokens, localization and theme controls, native/reduced-motion fallbacks and the maintainable architecture. Do not add homepage sections, redesign approved compositions, change scroll ownership, or introduce Three.js solely to satisfy an earlier technology plan without explicit owner approval. Integrating approved assets and content, accessibility, responsive corrections, bug fixes and measured performance improvements are permitted, preserving the accepted visual intent. The lock is a recorded design decision, not a release approval, branch protection rule, or freeze on bug fixes.

Next: Phase 04B completes the content and remaining v1 routes (Experience and localized not-found, verified CV/professional links); approve media and project contributions before publication. Then perform release SEO/GEO/AEO, actual browser/accessibility/performance validation and Vercel launch. Lab/Insights remain optional post-v1 work unless real content is ready. See PHASE_04.md.

### Owner-requested editorial refinement

The owner permits the visual composition refinements documented in ART_DIRECTION.md while retaining content and interaction decisions. The approved reference is a style reference, not an image to embed or reproduce verbatim. No generated mockups or new graphic assets. Direct locale and appearance controls replace Menu; do not hide page links on mobile.

## Owner decision — localized single-page portfolio (2026-12-08)

Supersedes the earlier multi-page route and preview plans. One portfolio document per locale: /en, /id, /de, /ja. Header/footer use real fragment links; the brand returns to #home. Work and Experience links exist only when their sections are present. Project case-study details, contribution, engineering, limitations, evidence and gallery are in native expandable sections within Selected Work, with stable #project-{slug} anchors. Experience is part of the document. The sticky header is measured for anchor offset and hero fit; a separate normal-flow #contact marker avoids using a sticky element as the scroll target. Keep existing visual composition, CSS/GSAP/Lenis motion, form, and foreground footer geometry. No new dependencies or generated media. Reduced-motion users retain native instant anchors. Remove retired inner pages, prototype and design-system routes, unused components/assets/styles/translations; keep historical records and reviewed content. Old URLs return 404 (the site has not launched). Production still excludes unapproved projects/locale copies and career content; noindex remains until release approval. The five curated selected projects are the visible work scope; the future/archive source records are retained for later selection. Tests must verify in-document navigation and disclosure behavior as well as the production publication gates. Browser QA and unused npm dependency removal still require the existing dependency handoff; never hand-edit the lockfile.

### Owner correction and release preparation

PPATK role is Full-Stack Developer Intern; two projects, M-Natsir and one under NDA without confidential details. Use the legacy PDA. entrance pattern adapted to current theme; mark the current chapter in direct anchor navigation; custom PDA. favicon. Prepare SEO and security release gates, keep static single-page output and current choreography. See RELEASE.md.
