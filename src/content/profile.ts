import type { Locale } from "../i18n/locales";

export type ApprovedPortrait = {
  src: `/images/profile/${string}`;
  // Optional silhouette aligned to this exact approved photograph.
  heroMask?: `/images/profile/${string}.svg`;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  publicationApproved: true;
};

// Only a final, owner-approved derivative belongs in the public repository.
// Keep original photos, EXIF and draft résumés outside Git.
export const profile: { name: string; github: string; linkedin: string; contactEmail: string; portrait: ApprovedPortrait | null } = {
  name: "Pradipa D Ahnaf",
  github: "https://github.com/Maximust27",
  linkedin: "https://www.linkedin.com/in/pradipa-d-ahnaf-6794a9347",
  contactEmail: "pradipaanf16@gmail.com",
  portrait: {
    src: "/images/profile/portrait.webp",
    heroMask: "/images/profile/portrait-mask.svg",
    width: 960,
    height: 1280,
    alt: {
      en: "Studio portrait of Pradipa D Ahnaf",
      id: "Potret studio Pradipa D Ahnaf",
      de: "Studioporträt von Pradipa D Ahnaf",
      ja: "Pradipa D Ahnaf のスタジオポートレート",
    },
    publicationApproved: true,
  },
};
