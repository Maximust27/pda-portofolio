import type { Locale } from "../../i18n/locales";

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
