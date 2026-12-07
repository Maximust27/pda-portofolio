import type { ProjectRecord } from "../types";

export const pdaPortfolio = {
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
} satisfies ProjectRecord;
