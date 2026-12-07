import type { Locale } from "@/i18n/routing";

export type PublicationStatus = "draft" | "published" | "archived";
export type CandidatePlacement = "home" | "archive" | "future";

export type ProjectCopy = {
  summary: string;
  problem: string;
  solution: string;
  engineering: string;
  limitations: string;
};

export type ProjectRecord = {
  slug: string;
  title: string;
  status: PublicationStatus;
  problemGroup: string;
  domain: string;
  repository: string;
  revision: string;
  repositoryUrl: string;
  demoUrl: string | null;
  stack: readonly string[];
  role: string | null;
  teamContext: string | null;
  placement: CandidatePlacement;
  featureCandidate: boolean;
  selected: boolean;
  featured: boolean;
  score: { problem: number; technical: number; evidence: number } | null;
  commitSample: { reviewed: number; accountAuthored: number } | null;
  evidenceReviewed: boolean;
  evidence: readonly { path: string; url: string; description: string }[];
  publicationApproved: boolean;
  contributionConfirmed: boolean;
  translationReviewedLocales: readonly Locale[];
  publishedLocales: readonly Locale[];
  assetCandidates: readonly { sourceUrl: string; purpose: string; review: "pending" }[];
  assets: readonly {
    src: string;
    width: number;
    height: number;
    alt: Record<Locale, string>;
    caption: Record<Locale, string>;
    publicationApproved: true;
  }[];
  reviewNotes: readonly string[];
  copy: Record<Locale, ProjectCopy>;
};

export const projectCatalog: readonly ProjectRecord[] = [
  {
    "slug": "flowmerce",
    "title": "Flowmerce",
    "problemGroup": "retail-operations",
    "domain": "Retail / business operations",
    "repository": "Flowmerce",
    "revision": "8c5eea7cfce7c5bac36385129207a89975f2dfbf",
    "stack": [
      "PHP",
      "Laravel 13",
      "Livewire 3",
      "Blade",
      "Tailwind CSS 4",
      "Vite",
      "Eloquent"
    ],
    "placement": "home",
    "featureCandidate": true,
    "score": {
      "problem": 5,
      "technical": 5,
      "evidence": 4
    },
    "commitSample": {
      "reviewed": 20,
      "accountAuthored": 20
    },
    "evidence": [
      {
        "path": "composer.json",
        "url": "https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/composer.json",
        "description": "Backend and Livewire version constraints."
      },
      {
        "path": "package.json",
        "url": "https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/package.json",
        "description": "Frontend and build-tool version constraints."
      },
      {
        "path": "routes/web.php",
        "url": "https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/routes/web.php",
        "description": "Role-specific admin and cashier routes."
      },
      {
        "path": "app/Livewire/Pos/Terminal.php",
        "url": "https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/app/Livewire/Pos/Terminal.php",
        "description": "Cart operations, checkout transaction, locked product rows and order/transaction records."
      },
      {
        "path": "app/Livewire/InventoryManager.php",
        "url": "https://github.com/Maximust27/Flowmerce/blob/8c5eea7cfce7c5bac36385129207a89975f2dfbf/app/Livewire/InventoryManager.php",
        "description": "Product validation and inventory CRUD."
      }
    ],
    "assetCandidates": [
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/landing.webp",
        "purpose": "landing",
        "review": "pending"
      },
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/dashboard.webp",
        "purpose": "dashboard",
        "review": "pending"
      },
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/inventory.webp",
        "purpose": "inventory",
        "review": "pending"
      },
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/finance.webp",
        "purpose": "finance",
        "review": "pending"
      },
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/pos.webp",
        "purpose": "pos",
        "review": "pending"
      },
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/ai-assistant.webp",
        "purpose": "ai-assistant",
        "review": "pending"
      },
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/flowmerce/tables-qr.webp",
        "purpose": "tables-qr",
        "review": "pending"
      }
    ],
    "reviewNotes": [
      "Confirm personal responsibilities and team context.",
      "Review checkout authorization, concurrency and failure paths through tests before making reliability claims.",
      "Verify availability of every screenshot, fictional demo data, and permission; no live demo or measured business outcome verified."
    ],
    "status": "draft",
    "repositoryUrl": "https://github.com/Maximust27/Flowmerce",
    "evidenceReviewed": true,
    "role": null,
    "teamContext": null,
    "publishedLocales": [],
    "selected": false,
    "featured": false,
    "assets": [],
    "publicationApproved": false,
    "contributionConfirmed": false,
    "translationReviewedLocales": [],
    "demoUrl": null,
    "copy": {
      "en": {
        "summary": "Inventory, sales and point-of-sale management",
        "problem": "Small retailers need connected inventory, checkout and transaction workflows.",
        "solution": "The application brings product management, warehouse operations and checkout into a Laravel workspace with admin and cashier areas.",
        "engineering": "Checkout uses a database transaction and product row locks while recording orders and transaction entries.",
        "limitations": "Review concurrency, authorization and tests before claiming production readiness."
      },
      "id": {
        "summary": "Manajemen inventaris, penjualan, dan kasir",
        "problem": "Usaha ritel kecil membutuhkan alur inventaris, kasir, dan transaksi yang saling terhubung.",
        "solution": "Aplikasi menyatukan pengelolaan produk, gudang, dan kasir dalam Laravel dengan area admin dan kasir.",
        "engineering": "Checkout menggunakan transaksi database dan penguncian baris produk saat membuat catatan pesanan dan transaksi.",
        "limitations": "Tinjau konkurensi, otorisasi, dan pengujian sebelum menyatakan kesiapan produksi."
      },
      "de": {
        "summary": "Bestands-, Verkaufs- und Kassensystem",
        "problem": "Kleine Handelsbetriebe benötigen zusammenhängende Abläufe für Bestand, Kasse und Transaktionen.",
        "solution": "Die Laravel-Anwendung verbindet Produktverwaltung, Lager und Kasse mit Bereichen für Administration und Kassenpersonal.",
        "engineering": "Der Checkout verwendet eine Datenbanktransaktion und Zeilensperren für Produkte und legt Bestell- und Transaktionsdatensätze an.",
        "limitations": "Nebenläufigkeit, Berechtigungen und Tests müssen vor Aussagen zur Produktionsreife geprüft werden."
      },
      "ja": {
        "summary": "在庫・販売・POS管理",
        "problem": "小規模な小売事業では、在庫管理、会計、取引記録を連携させる必要があります。",
        "solution": "Laravelのアプリケーションで商品管理、倉庫管理、POSを統合し、管理者とレジ担当者の領域を設けています。",
        "engineering": "チェックアウトではデータベーストランザクションと商品行のロックを用いて、注文と取引の記録を作成します。",
        "limitations": "本番運用への適合性を述べる前に、並行処理、権限管理、テストの確認が必要です。"
      }
    }
  },
  {
    "slug": "sipandu",
    "title": "SIPANDU Platform",
    "problemGroup": "community-health",
    "domain": "Community health",
    "repository": "SIPANDU",
    "revision": "200111c292b18fae36a607e2b8c491dfd5ee332c",
    "stack": [
      "PHP",
      "Laravel 12",
      "Inertia.js 2",
      "React 18",
      "Tailwind CSS 3",
      "Vite",
      "Eloquent"
    ],
    "placement": "home",
    "featureCandidate": false,
    "score": {
      "problem": 5,
      "technical": 4,
      "evidence": 4
    },
    "commitSample": {
      "reviewed": 12,
      "accountAuthored": 12
    },
    "evidence": [
      {
        "path": "composer.json",
        "url": "https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/composer.json",
        "description": "Laravel and Inertia version constraints."
      },
      {
        "path": "package.json",
        "url": "https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/package.json",
        "description": "React and frontend tooling."
      },
      {
        "path": "routes/web.php",
        "url": "https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/routes/web.php",
        "description": "User, health-volunteer and administrator route groups; child records, queues and administration."
      },
      {
        "path": "app/Http/Controllers/User/ChildController.php",
        "url": "https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/app/Http/Controllers/User/ChildController.php",
        "description": "Child registration, validation, user-scoped lookup and measurement recording."
      },
      {
        "path": "app/Http/Controllers/Kader/ScheduleQueueController.php",
        "url": "https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/app/Http/Controllers/Kader/ScheduleQueueController.php",
        "description": "Schedule creation and queue state actions."
      },
      {
        "path": "tests/Feature/SipanduAppTest.php",
        "url": "https://github.com/Maximust27/SIPANDU/blob/200111c292b18fae36a607e2b8c491dfd5ee332c/tests/Feature/SipanduAppTest.php",
        "description": "Written feature tests for authentication, role access and CRUD; not executed in this audit."
      }
    ],
    "assetCandidates": [
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/img2.png",
        "purpose": "legacy project cover",
        "review": "pending"
      }
    ],
    "reviewNotes": [
      "Confirm personal scope and intended user context.",
      "Do not claim clinical accuracy or medical outcomes; no deployment or test execution verified.",
      "Review screenshots for child/health/personal data and use fictional demo records only."
    ],
    "status": "draft",
    "repositoryUrl": "https://github.com/Maximust27/SIPANDU",
    "evidenceReviewed": true,
    "role": null,
    "teamContext": null,
    "publishedLocales": [],
    "selected": false,
    "featured": false,
    "assets": [],
    "publicationApproved": false,
    "contributionConfirmed": false,
    "translationReviewedLocales": [],
    "demoUrl": null,
    "copy": {
      "en": {
        "summary": "Community health and child growth platform",
        "problem": "Community health workflows need organized child records, measurements and appointment queues.",
        "solution": "Separate areas for users, health volunteers and administrators support registration, measurements, scheduling and management.",
        "engineering": "Laravel role middleware, Inertia/React pages and controllers handle role-specific records and queue actions; feature tests are present.",
        "limitations": "Clinical accuracy, production use and test results are not verified."
      },
      "id": {
        "summary": "Platform kesehatan masyarakat dan pertumbuhan anak",
        "problem": "Alur layanan kesehatan masyarakat membutuhkan catatan anak, pengukuran, dan antrean yang terorganisir.",
        "solution": "Area pengguna, kader, dan admin mendukung pendaftaran, pengukuran, penjadwalan, serta pengelolaan.",
        "engineering": "Middleware peran Laravel, halaman Inertia/React, dan controller menangani data sesuai peran serta aksi antrean; tersedia kode feature test.",
        "limitations": "Akurasi klinis, penggunaan produksi, dan hasil pengujian belum terverifikasi."
      },
      "de": {
        "summary": "Plattform für gemeindenahe Gesundheit und kindliche Entwicklung",
        "problem": "Gesundheitsangebote in Gemeinden benötigen strukturierte Kinderakten, Messwerte und Terminwarteschlangen.",
        "solution": "Getrennte Bereiche für Nutzende, Gesundheitshelfende und Administration unterstützen Registrierung, Messungen, Termine und Verwaltung.",
        "engineering": "Laravel-Rollenmiddleware, Inertia-/React-Seiten und Controller behandeln rollenspezifische Daten und Warteschlangen; Feature-Tests liegen im Code vor.",
        "limitations": "Klinische Genauigkeit, produktiver Einsatz und Testergebnisse sind nicht verifiziert."
      },
      "ja": {
        "summary": "地域保健・子どもの成長記録プラットフォーム",
        "problem": "地域保健の業務では、子どもの記録、測定値、予約待ちの管理が必要です。",
        "solution": "利用者、地域保健スタッフ、管理者の領域を分け、登録、測定、予約、管理を支援します。",
        "engineering": "Laravelのロール別ミドルウェア、InertiaとReactの画面、コントローラーが権限別データと待ち行列操作を扱います。機能テストのコードもあります。",
        "limitations": "臨床的な正確性、本番利用、テスト結果は未確認です。"
      }
    }
  },
  {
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
      "No measured Lighthouse/CWV, search ranking, or deployment outcome verified."
    ],
    "status": "draft",
    "repositoryUrl": "https://github.com/Maximust27/M-Natsir",
    "evidenceReviewed": true,
    "role": null,
    "teamContext": null,
    "publishedLocales": [],
    "selected": false,
    "featured": false,
    "assets": [],
    "publicationApproved": false,
    "contributionConfirmed": false,
    "translationReviewedLocales": [],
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
  },
  {
    "slug": "edutalent",
    "title": "EduTalent Holistic",
    "problemGroup": "education-progress",
    "domain": "Education technology",
    "repository": "EduTalent",
    "revision": "f92fa655bb7833ffa410edf8d70844a682885ad6",
    "stack": [
      "PHP",
      "Laravel 12",
      "Inertia.js 2",
      "React 18",
      "Recharts",
      "Tailwind CSS 3",
      "Vite",
      "Eloquent"
    ],
    "placement": "home",
    "featureCandidate": false,
    "score": {
      "problem": 4,
      "technical": 4,
      "evidence": 3
    },
    "commitSample": {
      "reviewed": 9,
      "accountAuthored": 9
    },
    "evidence": [
      {
        "path": "composer.json",
        "url": "https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/composer.json",
        "description": "Backend and Inertia version constraints."
      },
      {
        "path": "package.json",
        "url": "https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/package.json",
        "description": "React and Recharts dependency evidence."
      },
      {
        "path": "routes/web.php",
        "url": "https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/routes/web.php",
        "description": "Grade, talent, user and schedule endpoints."
      },
      {
        "path": "app/Http/Controllers/DashboardController.php",
        "url": "https://github.com/Maximust27/EduTalent/blob/f92fa655bb7833ffa410edf8d70844a682885ad6/app/Http/Controllers/DashboardController.php",
        "description": "Role-specific dashboard handling, grade/talent updates and schedule overlap checks."
      }
    ],
    "assetCandidates": [
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/img1.png",
        "purpose": "legacy project cover",
        "review": "pending"
      }
    ],
    "reviewNotes": [
      "Confirm contribution and team context.",
      "Review role authorization, schedule validation and written test coverage before making stronger claims.",
      "Use fictional student data in all images; no educational outcome measured."
    ],
    "status": "draft",
    "repositoryUrl": "https://github.com/Maximust27/EduTalent",
    "evidenceReviewed": true,
    "role": null,
    "teamContext": null,
    "publishedLocales": [],
    "selected": false,
    "featured": false,
    "assets": [],
    "publicationApproved": false,
    "contributionConfirmed": false,
    "translationReviewedLocales": [],
    "demoUrl": null,
    "copy": {
      "en": {
        "summary": "Academic and extracurricular progress management",
        "problem": "Schools need to organize academic grades, activity records and schedules across different roles.",
        "solution": "Role-specific dashboards support grades, extracurricular records, users and scheduling.",
        "engineering": "The central controller handles dashboard data, grade/talent updates and schedule overlap checks; Recharts is a declared dependency.",
        "limitations": "Review authorization, data privacy and test coverage; educational outcomes are not measured."
      },
      "id": {
        "summary": "Pengelolaan perkembangan akademik dan ekstrakurikuler",
        "problem": "Sekolah perlu mengelola nilai, catatan kegiatan, dan jadwal untuk berbagai peran.",
        "solution": "Dashboard berdasarkan peran mendukung nilai, catatan ekstrakurikuler, pengguna, dan jadwal.",
        "engineering": "Controller utama menangani data dashboard, pembaruan nilai dan talenta, serta pemeriksaan benturan jadwal; Recharts tercantum sebagai dependency.",
        "limitations": "Tinjau otorisasi, privasi data, dan cakupan pengujian; hasil pendidikan belum diukur."
      },
      "de": {
        "summary": "Verwaltung schulischer und außerschulischer Entwicklung",
        "problem": "Schulen müssen Noten, Aktivitäten und Zeitpläne für unterschiedliche Rollen organisieren.",
        "solution": "Rollenspezifische Dashboards unterstützen Noten, außerschulische Aktivitäten, Nutzerverwaltung und Stundenplanung.",
        "engineering": "Der zentrale Controller verarbeitet Dashboard-Daten, Noten und Talente sowie Zeitüberschneidungen; Recharts ist als Abhängigkeit angegeben.",
        "limitations": "Berechtigungen, Datenschutz und Testabdeckung müssen geprüft werden; Bildungsergebnisse wurden nicht gemessen."
      },
      "ja": {
        "summary": "学業・課外活動の進捗管理",
        "problem": "学校では、成績、活動記録、スケジュールを役割ごとに整理する必要があります。",
        "solution": "役割別ダッシュボードで成績、課外活動記録、利用者、スケジュールを管理します。",
        "engineering": "中心となるコントローラーがダッシュボードデータ、成績・才能記録の更新、予定の重複確認を処理します。Rechartsは依存関係に記載されています。",
        "limitations": "権限管理、データのプライバシー、テスト範囲の確認が必要です。教育上の成果は未測定です。"
      }
    }
  },
  {
    "slug": "marketplace-kampus",
    "title": "Marketplace Kampus",
    "problemGroup": "campus-marketplace",
    "domain": "Two-sided marketplace",
    "repository": "marketplace-kampus",
    "revision": "9c6e550694c725f177f42a5d8516f7bdfaf29908",
    "stack": [
      "PHP",
      "Laravel 13",
      "Livewire 4"
    ],
    "placement": "home",
    "featureCandidate": false,
    "score": {
      "problem": 4,
      "technical": 3,
      "evidence": 3
    },
    "commitSample": {
      "reviewed": 7,
      "accountAuthored": 7
    },
    "evidence": [
      {
        "path": "composer.json",
        "url": "https://github.com/Maximust27/marketplace-kampus/blob/9c6e550694c725f177f42a5d8516f7bdfaf29908/composer.json",
        "description": "Framework and Livewire version constraints."
      },
      {
        "path": "routes/web.php",
        "url": "https://github.com/Maximust27/marketplace-kampus/blob/9c6e550694c725f177f42a5d8516f7bdfaf29908/routes/web.php",
        "description": "Product listing, cart, order, inbox and authentication routes."
      }
    ],
    "assetCandidates": [
      {
        "sourceUrl": "https://github.com/Maximust27/Maximust27.github.io/blob/5a2d2e1735b42b1207cee5fbea2487ca91cb8ec0/src/campushub.webp",
        "purpose": "legacy homepage cover",
        "review": "pending"
      }
    ],
    "reviewNotes": [
      "Owner selected for Home. Distinguish the two-sided campus marketplace (listing, cart, orders, messaging) from Flowmerce's retail inventory and point-of-sale operations.",
      "Review checkout, messaging and contribution scope in more detail before publication.",
      "No online payment, real-time capability, public deployment or user outcomes verified."
    ],
    "status": "draft",
    "repositoryUrl": "https://github.com/Maximust27/marketplace-kampus",
    "evidenceReviewed": true,
    "role": null,
    "teamContext": null,
    "publishedLocales": [],
    "selected": false,
    "featured": false,
    "assets": [],
    "publicationApproved": false,
    "contributionConfirmed": false,
    "translationReviewedLocales": [],
    "demoUrl": null,
    "copy": {
      "en": {
        "summary": "Campus marketplace",
        "problem": "A campus community needs a way to list and discover goods and communicate about orders.",
        "solution": "The application includes product, cart, order and inbox routes alongside account access.",
        "engineering": "Laravel and Livewire organize marketplace functionality into distinct components.",
        "limitations": "Payment integration, real-time behavior, personal scope and actual outcomes require further evidence."
      },
      "id": {
        "summary": "Marketplace lingkungan kampus",
        "problem": "Komunitas kampus membutuhkan sarana untuk menawarkan dan menemukan barang serta berkomunikasi mengenai pesanan.",
        "solution": "Aplikasi memuat rute produk, keranjang, pesanan, dan kotak pesan serta akses akun.",
        "engineering": "Laravel dan Livewire mengorganisasi fungsi marketplace ke dalam komponen terpisah.",
        "limitations": "Integrasi pembayaran, perilaku real-time, kontribusi personal, dan hasil aktual memerlukan bukti tambahan."
      },
      "de": {
        "summary": "Marktplatz für den Campus",
        "problem": "Eine Campusgemeinschaft benötigt Möglichkeiten, Waren anzubieten, zu finden und sich über Bestellungen auszutauschen.",
        "solution": "Die Anwendung umfasst Routen für Produkte, Warenkorb, Bestellungen, Postfach und Kontozugang.",
        "engineering": "Laravel und Livewire strukturieren Marktplatzfunktionen in Komponenten.",
        "limitations": "Zahlungsintegration, Echtzeitverhalten, eigener Beitrag und tatsächliche Ergebnisse benötigen weitere Nachweise."
      },
      "ja": {
        "summary": "キャンパス向けマーケットプレイス",
        "problem": "キャンパス内で商品を出品・検索し、注文についてやり取りする仕組みが必要です。",
        "solution": "商品、カート、注文、メッセージ、アカウントへのルートがあります。",
        "engineering": "LaravelとLivewireでマーケットプレイスの機能をコンポーネントに分けています。",
        "limitations": "決済連携、リアルタイム動作、担当範囲、実際の成果は追加確認が必要です。"
      }
    }
  },
  {
    "slug": "pda-portfolio",
    "title": "PDA.",
    "problemGroup": "developer-portfolio",
    "domain": "Creative web engineering",
    "repository": "pda-portofolio",
    "revision": "2bf9a71bc896c371adc00b207232326b68bd7e74",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "next-intl"
    ],
    "placement": "future",
    "featureCandidate": false,
    "score": null,
    "commitSample": null,
    "evidence": [
      {
        "path": "docs/PDA_MASTER_BLUEPRINT.md",
        "url": "https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/docs/PDA_MASTER_BLUEPRINT.md",
        "description": "Design and implementation goals."
      },
      {
        "path": "docs/FOUNDATION_STATUS.md",
        "url": "https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/docs/FOUNDATION_STATUS.md",
        "description": "Implemented foundation and known pending validation."
      },
      {
        "path": "src/app/[locale]/layout.tsx",
        "url": "https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/src/app/[locale]/layout.tsx",
        "description": "Locale layout and static params configuration."
      },
      {
        "path": "src/styles/tokens.css",
        "url": "https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/src/styles/tokens.css",
        "description": "Global visual tokens."
      },
      {
        "path": "src/components/ui/dropdown.tsx",
        "url": "https://github.com/Maximust27/pda-portofolio/blob/2bf9a71bc896c371adc00b207232326b68bd7e74/src/components/ui/dropdown.tsx",
        "description": "Reusable interaction primitive."
      }
    ],
    "assetCandidates": [],
    "reviewNotes": [
      "Case study only after the site is implemented and reviewed.",
      "Document actual human/agent collaboration, architectural decisions and verified performance, not planned features as outcomes."
    ],
    "status": "draft",
    "repositoryUrl": "https://github.com/Maximust27/pda-portofolio",
    "evidenceReviewed": true,
    "role": null,
    "teamContext": null,
    "publishedLocales": [],
    "selected": false,
    "featured": false,
    "assets": [],
    "publicationApproved": false,
    "contributionConfirmed": false,
    "translationReviewedLocales": [],
    "demoUrl": null,
    "copy": {
      "en": {
        "summary": "Multilingual creative engineering portfolio",
        "problem": "A software engineering portfolio should communicate evidence of work to international audiences.",
        "solution": "The in-progress website establishes shared design tokens, four locale routes and a persistent appearance preference.",
        "engineering": "Next.js and TypeScript provide the foundation; reusable layout and UI primitives share CSS tokens.",
        "limitations": "The full creative experience, case study, performance and deployment are not complete."
      },
      "id": {
        "summary": "Portofolio creative engineering multibahasa",
        "problem": "Portofolio software engineering perlu menyampaikan bukti karya kepada audiens internasional.",
        "solution": "Website dalam pengembangan ini membangun design tokens bersama, empat rute bahasa, dan preferensi tampilan yang persisten.",
        "engineering": "Next.js dan TypeScript menjadi fondasi; layout serta UI reusable menggunakan token CSS yang sama.",
        "limitations": "Pengalaman kreatif penuh, case study, performa, dan deployment belum selesai."
      },
      "de": {
        "summary": "Mehrsprachiges Portfolio für Creative Engineering",
        "problem": "Ein Software-Engineering-Portfolio soll Arbeitsnachweise einem internationalen Publikum vermitteln.",
        "solution": "Die Website in Entwicklung etabliert gemeinsame Designtokens, vier Sprachrouten und eine gespeicherte Darstellungspräferenz.",
        "engineering": "Next.js und TypeScript bilden die Grundlage; wiederverwendbare Layout- und UI-Komponenten nutzen CSS-Tokens.",
        "limitations": "Die vollständige kreative Erfahrung, Fallstudie, Performance und Bereitstellung sind noch nicht abgeschlossen."
      },
      "ja": {
        "summary": "多言語のクリエイティブエンジニアリング・ポートフォリオ",
        "problem": "ソフトウェアエンジニアのポートフォリオでは、国際的な閲覧者に実績の根拠を伝える必要があります。",
        "solution": "開発中のサイトは共通のデザイントークン、4言語のルート、保存される外観設定を整備しています。",
        "engineering": "Next.jsとTypeScriptを基盤に、レイアウトとUIコンポーネントがCSSトークンを共有しています。",
        "limitations": "クリエイティブ体験全体、ケーススタディ、パフォーマンス検証、デプロイは未完了です。"
      }
    }
  }
] satisfies readonly ProjectRecord[];
