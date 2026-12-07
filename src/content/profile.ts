import type { Locale } from "@/i18n/routing";

export type ApprovedPortrait = {
  src: `/images/profile/${string}`;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  publicationApproved: true;
};

// Only a final, owner-approved derivative belongs in the public repository.
// Keep original photos, EXIF and draft résumés outside Git.
export const profile: { name: string; github: string; portrait: ApprovedPortrait | null } = {
  name: "Pradipa D Ahnaf",
  github: "https://github.com/Maximust27",
  portrait: null,
};
