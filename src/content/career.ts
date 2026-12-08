import type { Locale } from "../i18n/locales";

type LocalText = Record<Locale, string>;
type CareerEntry = {
  id: string;
  group: "work" | "education" | "organization" | "certification" | "competition";
  organization: string;
  role: LocalText;
  from: string;
  to?: string;
  description?: LocalText;
};

// Owner-provided ATS CV is a historical snapshot, not a verified current CV.
// Keep only public-safe professional facts. No phone, exact address, grades,
// raw CV, unverified outcome percentages or formal awards inferred from events.
// Owner explicitly approved the existing public career copy in all four locales.
export const careerReviewedLocales: readonly Locale[] = ["en", "id", "de", "ja"];
export const careerEntries: readonly CareerEntry[] = [
  {
    "id": "ppatk",
    "group": "work",
    "organization": "Pusat Pelaporan dan Analisis Transaksi Keuangan (PPATK)",
    "role": {
      "en": "Full-Stack Developer Intern",
      "id": "Full-Stack Developer — Magang",
      "de": "Praktikum als Full-Stack-Entwickler",
      "ja": "フルスタック開発インターン"
    },
    "from": "2026-08",
    "to": "2026-12",
    "description": {
      "en": "Developed two projects as a full-stack developer: M-Natsir and one project covered by a non-disclosure agreement (NDA). Details of the confidential project are not disclosed.",
      "id": "Mengembangkan dua proyek sebagai full-stack developer: M-Natsir dan satu proyek yang terikat non-disclosure agreement (NDA). Detail proyek rahasia tidak dipublikasikan.",
      "de": "Entwicklung von zwei Projekten als Full-Stack-Entwickler: M-Natsir und ein Projekt unter einer Geheimhaltungsvereinbarung (NDA). Details des vertraulichen Projekts werden nicht veröffentlicht.",
      "ja": "フルスタック開発者として2件のプロジェクトを開発。M-Natsirと秘密保持契約（NDA）の対象となる1件のプロジェクト。機密プロジェクトの詳細は公開していません。"
    }
  },
  {
    "id": "pnc",
    "group": "education",
    "organization": "Politeknik Negeri Cilacap",
    "role": {
      "en": "D3 Diploma in Informatics Engineering",
      "id": "D3 Teknik Informatika",
      "de": "D3-Diplomstudium Informatik",
      "ja": "情報工学 D3 ディプロマ課程"
    },
    "from": "2024-08",
    "description": {
      "en": "Academic study in informatics, with participation in relevant workshops and academic team projects.",
      "id": "Studi teknik informatika serta partisipasi dalam workshop dan proyek akademik tim.",
      "de": "Informatikstudium mit Teilnahme an fachbezogenen Workshops und akademischen Teamprojekten.",
      "ja": "情報工学の学習、関連ワークショップおよび学内チームプロジェクトへの参加。"
    }
  },
  {
    "id": "sma",
    "group": "education",
    "organization": "SMA Al-Irsyad Cilacap",
    "role": {
      "en": "High school — Mathematics and Natural Sciences",
      "id": "SMA — MIPA",
      "de": "Oberschule – Mathematik und Naturwissenschaften",
      "ja": "高等学校・数学／自然科学"
    },
    "from": "2021-06",
    "to": "2024-06"
  },
  {
    "id": "protic",
    "group": "organization",
    "organization": "Progaming Technology Informatics Club (PROTIC)",
    "role": {
      "en": "Web team member",
      "id": "Anggota Web",
      "de": "Mitglied des Webteams",
      "ja": "ウェブチームメンバー"
    },
    "from": "2025-09",
    "description": {
      "en": "Worked on login, static loading, and admin dashboard for a company-profile website.",
      "id": "Menangani login, static loading, dan admin dashboard untuk website company profile.",
      "de": "Arbeit an Login, statischem Ladebildschirm und Admin-Dashboard für eine Unternehmensprofil-Website.",
      "ja": "企業紹介ウェブサイトのログイン、ローディング画面、管理ダッシュボードを担当。"
    }
  },
  {
    "id": "himatris",
    "group": "organization",
    "organization": "Himpunan Mahasiswa Komputer dan Bisnis (HIMATRIS)",
    "role": {
      "en": "Interests and talents division member",
      "id": "Anggota Minat dan Bakat",
      "de": "Mitglied des Bereichs Interessen und Talente",
      "ja": "興味・才能支援部門メンバー"
    },
    "from": "2024-09",
    "description": {
      "en": "Supported student events through event security coordination, learning-center activities and committee administration.",
      "id": "Mendukung kegiatan mahasiswa melalui koordinasi keamanan acara, Learning Center, dan administrasi kepanitiaan.",
      "de": "Unterstützung studentischer Veranstaltungen durch Sicherheitskoordination, Lernzentrumsaktivitäten und Ausschussverwaltung.",
      "ja": "学生行事の安全管理、ラーニングセンター活動、実行委員会の運営を支援。"
    }
  },
  {
    "id": "ccna-intro",
    "group": "certification",
    "organization": "Cisco Networking Academy",
    "role": {
      "en": "CCNA: Introduction to Networks",
      "id": "CCNA: Introduction to Networks",
      "de": "CCNA: Introduction to Networks",
      "ja": "CCNA: Introduction to Networks"
    },
    "from": "2025-07"
  },
  {
    "id": "os-basics",
    "group": "certification",
    "organization": "Cisco Networking Academy",
    "role": {
      "en": "Operating System Basics (Windows & Linux)",
      "id": "Operating System Basics (Windows & Linux)",
      "de": "Operating System Basics (Windows & Linux)",
      "ja": "Operating System Basics (Windows & Linux)"
    },
    "from": "2025-07"
  },
  {
    "id": "it-essentials",
    "group": "certification",
    "organization": "Cisco Networking Academy",
    "role": {
      "en": "IT Essentials",
      "id": "IT Essentials",
      "de": "IT Essentials",
      "ja": "IT Essentials"
    },
    "from": "2025-01"
  },
  {
    "id": "itase",
    "group": "competition",
    "organization": "Telkom University Purwokerto",
    "role": {
      "en": "Web Development Competition — ITASE 6.0",
      "id": "Web Development Competition — ITASE 6.0",
      "de": "Web Development Competition – ITASE 6.0",
      "ja": "Web Development Competition – ITASE 6.0"
    },
    "from": "2025-12"
  },
  {
    "id": "uinic",
    "group": "competition",
    "organization": "UIN Sunan Kalijaga Yogyakarta",
    "role": {
      "en": "Web Development Competition — UINIC 7.0",
      "id": "Web Development Competition — UINIC 7.0",
      "de": "Web Development Competition – UINIC 7.0",
      "ja": "Web Development Competition – UINIC 7.0"
    },
    "from": "2025-10"
  }
];

export function canViewCareer(locale: Locale) {
  return process.env.NODE_ENV === "development" || careerReviewedLocales.includes(locale);
}
