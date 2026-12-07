import type { ProjectRecord } from "../types";

export const flowmerce = {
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
    "Verify availability of every screenshot, fictional demo data, and permission; no live demo or measured business outcome verified.",
    "Owner confirmed primary-contributor and full-stack responsibility on 2026-12-07. Specific team context, permission, claims and media remain subject to review; this is not sole-authorship or formal team-lead confirmation."
  ],
  "status": "draft",
  "repositoryUrl": "https://github.com/Maximust27/Flowmerce",
  "evidenceReviewed": true,
  "role": "Full-stack developer · Primary contributor",
  "teamContext": null,
  "publishedLocales": [],
  "selected": false,
  "featured": false,
  "assets": [],
  "publicationApproved": false,
  "contributionConfirmed": true,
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
} satisfies ProjectRecord;
