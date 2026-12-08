import type { ProjectRecord } from "../types";

export const sipandu = {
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
    "Review screenshots for child/health/personal data and use fictional demo records only.",
    "Owner confirmed primary-contributor and full-stack responsibility on 2026-12-07. Specific team context, permission, claims and media remain subject to review; this is not sole-authorship or formal team-lead confirmation.",
    "Owner-authorized legacy portfolio screenshots copied at pinned revision 5a2d2e1; visible image content and metadata chunks reviewed. Project-level release approval, unverified displayed metrics, demo-data context and third-party rights remain subject to review. Only selected images included; project remains draft."
  ],
  "status": "published",
  "repositoryUrl": "https://github.com/Maximust27/SIPANDU",
  "evidenceReviewed": true,
  "role": "Full-stack developer · Primary contributor",
  "teamContext": null,
  "publishedLocales": ["en", "id", "de", "ja"],
  "selected": true,
  "featured": false,
  "assets": [
    {
      "src": "/images/projects/sipandu/landing.png",
      "width": 1902,
      "height": 945,
      "alt": {
        "en": "SIPANDU landing page",
        "id": "Halaman utama SIPANDU",
        "de": "SIPANDU-Startseite",
        "ja": "SIPANDU ランディングページ"
      },
      "caption": {
        "en": "SIPANDU landing page — archived interface screenshot; figures shown are not verified outcomes.",
        "id": "Halaman utama SIPANDU — screenshot antarmuka terdahulu; angka yang tampil bukan hasil terverifikasi.",
        "de": "SIPANDU-Startseite — früherer Screenshot; angezeigte Kennzahlen sind keine bestätigten Ergebnisse.",
        "ja": "SIPANDU ランディングページ（以前の画面。表示数値は検証済みの成果ではありません。）"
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
} satisfies ProjectRecord;
