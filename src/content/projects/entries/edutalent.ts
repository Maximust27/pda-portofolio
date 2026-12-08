import type { ProjectRecord } from "../types";

export const edutalent = {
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
    "Use fictional student data in all images; no educational outcome measured.",
    "Owner confirmed primary-contributor and full-stack responsibility on 2026-12-07. Specific team context, permission, claims and media remain subject to review; this is not sole-authorship or formal team-lead confirmation.",
    "Owner-authorized legacy portfolio screenshots copied at pinned revision 5a2d2e1; visible image content and metadata chunks reviewed. Project-level release approval, unverified displayed metrics, demo-data context and third-party rights remain subject to review. Only selected images included; project remains draft."
  ],
  "status": "published",
  "repositoryUrl": "https://github.com/Maximust27/EduTalent",
  "evidenceReviewed": true,
  "role": "Full-stack developer · Primary contributor",
  "teamContext": null,
  "publishedLocales": ["en", "id", "de", "ja"],
  "selected": true,
  "featured": false,
  "assets": [
    {
      "src": "/images/projects/edutalent/landing.png",
      "width": 1904,
      "height": 944,
      "alt": {
        "en": "EduTalent landing page",
        "id": "Halaman utama EduTalent",
        "de": "EduTalent-Startseite",
        "ja": "EduTalent ランディングページ"
      },
      "caption": {
        "en": "EduTalent landing page — archived interface screenshot; figures shown are not verified outcomes.",
        "id": "Halaman utama EduTalent — screenshot antarmuka terdahulu; angka yang tampil bukan hasil terverifikasi.",
        "de": "EduTalent-Startseite — früherer Screenshot; angezeigte Kennzahlen sind keine bestätigten Ergebnisse.",
        "ja": "EduTalent ランディングページ（以前の画面。表示数値は検証済みの成果ではありません。）"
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
} satisfies ProjectRecord;
