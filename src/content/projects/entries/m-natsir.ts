import type { ProjectRecord } from "../types";

export const mNatsir = {
  "slug": "m-natsir",
  "title": "M-Natsir",
  "problemGroup": "content-publishing",
  "domain": "Content publishing / CMS",
  "repository": "M-Natsir",
  "revision": "757fb9279ef8eb5a413cf5e64f9b60f531738cb0",
  "stack": [
    "PHP",
    "Laravel 13",
    "Livewire 4",
    "Blade",
    "Tailwind CSS 4",
    "Vite",
    "Pest"
  ],
  "placement": "home",
  "featureCandidate": false,
  "score": {
    "problem": 4,
    "technical": 5,
    "evidence": 5
  },
  "commitSample": {
    "reviewed": 20,
    "accountAuthored": 20
  },
  "evidence": [
    {
      "path": "composer.json",
      "url": "https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/composer.json",
      "description": "Framework constraints."
    },
    {
      "path": "package.json",
      "url": "https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/package.json",
      "description": "Frontend tooling."
    },
    {
      "path": "routes/web.php",
      "url": "https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/routes/web.php",
      "description": "Public content, admin authentication, robots and sitemap routes."
    },
    {
      "path": "tests/Feature/TechnicalSeoTest.php",
      "url": "https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/tests/Feature/TechnicalSeoTest.php",
      "description": "Written tests for canonical URLs, pagination, sitemap and indexing policy."
    },
    {
      "path": "tests/Feature/AdminContentCrudTest.php",
      "url": "https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/tests/Feature/AdminContentCrudTest.php",
      "description": "Written tests for content editor, publish workflow, search and recoverable deletion."
    },
    {
      "path": "docs/performance.md",
      "url": "https://github.com/Maximust27/M-Natsir/blob/757fb9279ef8eb5a413cf5e64f9b60f531738cb0/docs/performance.md",
      "description": "Performance strategy and measurement instructions, not verified measurements."
    }
  ],
  "assetCandidates": [
    {
      "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/m-natsir.webp",
      "purpose": "legacy homepage cover",
      "review": "pending"
    }
  ],
  "reviewNotes": [
    "Confirm client/owner permission and exact personal responsibilities.",
    "Do not copy article text, portraits, CV or other third-party materials into this repository.",
    "No measured Lighthouse/CWV, search ranking, or deployment outcome verified.",
    "Owner confirmed primary-contributor and full-stack responsibility on 2026-12-07. Specific team context, permission, claims and media remain subject to review; this is not sole-authorship or formal team-lead confirmation.",
    "Owner-authorized legacy portfolio screenshots copied at pinned revision 5a2d2e1; visible image content and metadata chunks reviewed. Project-level release approval, unverified displayed metrics, demo-data context and third-party rights remain subject to review. Only selected images included; project remains draft."
  ],
  "status": "published",
  "repositoryUrl": "https://github.com/Maximust27/M-Natsir",
  "evidenceReviewed": true,
  "role": "Full-stack developer · Primary contributor",
  "teamContext": null,
  "publishedLocales": ["en", "id", "de", "ja"],
  "selected": true,
  "featured": false,
  "assets": [
    {
      "src": "/images/projects/m-natsir/landing.webp",
      "width": 1200,
      "height": 648,
      "alt": {
        "en": "Financial Intelligence Hub homepage",
        "id": "Halaman utama Financial Intelligence Hub",
        "de": "Startseite des Financial Intelligence Hub",
        "ja": "Financial Intelligence Hub のトップページ"
      },
      "caption": {
        "en": "Financial Intelligence Hub homepage",
        "id": "Halaman utama Financial Intelligence Hub",
        "de": "Startseite des Financial Intelligence Hub",
        "ja": "Financial Intelligence Hub のトップページ"
      },
      "publicationApproved": true
    }
  ],
  "publicationApproved": true,
  "contributionConfirmed": true,
  "translationReviewedLocales": ["en", "id", "de", "ja"],
  "demoUrl": null,
  "copy": {
    "en": {
      "summary": "Content website and administration CMS",
      "problem": "A content site needs both discoverable public pages and a maintainable publishing workflow.",
      "solution": "Public articles, topics, library and media pages are paired with a protected administration area.",
      "engineering": "The repository includes canonical URL, pagination, robots and sitemap tests, plus content administration and performance documentation.",
      "limitations": "Publishing permission, measured performance and actual search visibility remain unverified."
    },
    "id": {
      "summary": "Website konten dan CMS administrasi",
      "problem": "Website konten membutuhkan halaman publik yang mudah ditemukan serta alur publikasi yang dapat dikelola.",
      "solution": "Halaman artikel, topik, perpustakaan, dan media dipadukan dengan area administrasi terlindungi.",
      "engineering": "Repo memuat kode pengujian canonical URL, pagination, robots, sitemap, serta dokumentasi administrasi konten dan performa.",
      "limitations": "Izin publikasi, hasil pengukuran performa, dan visibilitas pencarian belum terverifikasi."
    },
    "de": {
      "summary": "Content-Website mit Administrations-CMS",
      "problem": "Eine Content-Website benötigt auffindbare öffentliche Seiten und einen wartbaren Veröffentlichungsprozess.",
      "solution": "Artikel, Themen, Bibliothek und Medien werden mit einem geschützten Administrationsbereich kombiniert.",
      "engineering": "Das Repository enthält Tests für kanonische URLs, Seitennavigation, robots und Sitemap sowie Dokumentation zu Verwaltung und Performance.",
      "limitations": "Veröffentlichungsrechte, gemessene Performance und tatsächliche Sichtbarkeit in der Suche sind noch nicht verifiziert."
    },
    "ja": {
      "summary": "コンテンツサイトと管理CMS",
      "problem": "コンテンツサイトには、見つけやすい公開ページと保守しやすい公開管理フローが必要です。",
      "solution": "記事、トピック、ライブラリ、メディアの公開ページと保護された管理領域を組み合わせています。",
      "engineering": "canonical URL、ページネーション、robots、サイトマップのテストコードと、コンテンツ管理・パフォーマンスの文書があります。",
      "limitations": "公開許可、実測パフォーマンス、検索での実際の可視性は未確認です。"
    }
  }
} satisfies ProjectRecord;
