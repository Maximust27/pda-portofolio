import type { ProjectRecord } from "../types";

export const marketplaceKampus = {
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
    "No online payment, real-time capability, public deployment or user outcomes verified.",
    "Owner confirmed primary-contributor and full-stack responsibility on 2026-12-07. Specific team context, permission, claims and media remain subject to review; this is not sole-authorship or formal team-lead confirmation.",
    "Owner-authorized legacy portfolio screenshots copied at pinned revision 5a2d2e1; visible image content and metadata chunks reviewed. Project-level release approval, unverified displayed metrics, demo-data context and third-party rights remain subject to review. Only selected images included; project remains draft."
  ],
  "status": "published",
  "repositoryUrl": "https://github.com/Maximust27/marketplace-kampus",
  "evidenceReviewed": true,
  "role": "Full-stack developer · Primary contributor",
  "teamContext": null,
  "publishedLocales": ["en", "id", "de", "ja"],
  "selected": true,
  "featured": false,
  "assets": [
    {
      "src": "/images/projects/marketplace-kampus/landing.webp",
      "width": 1200,
      "height": 647,
      "alt": {
        "en": "CampusHub marketplace homepage",
        "id": "Halaman utama marketplace CampusHub",
        "de": "CampusHub-Marktplatz-Startseite",
        "ja": "CampusHub マーケットプレイスのトップページ"
      },
      "caption": {
        "en": "CampusHub marketplace homepage",
        "id": "Halaman utama marketplace CampusHub",
        "de": "CampusHub-Marktplatz-Startseite",
        "ja": "CampusHub マーケットプレイスのトップページ"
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
} satisfies ProjectRecord;
