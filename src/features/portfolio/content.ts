import { assertLocalMedia } from "@/content/media-validation";
import { getSelectedProjects, getReviewProjects, type ProjectRecord } from "@/content/projects";
import { profile } from "@/content/profile";
import { routing, type Locale } from "@/i18n/routing";

import type { LocalMedia } from "@/content/media-types";
export const isInternalReview = () => process.env.NODE_ENV === "development";

function verifyAssets(projects: readonly ProjectRecord[]) {
  projects.forEach((project) => project.assets.forEach((asset) => assertLocalMedia(asset.src, asset.width, asset.height, "/images/projects/")));
  return projects;
}

export function getHomeProjects(locale: Locale) {
  return verifyAssets(isInternalReview() ? getReviewProjects() : getSelectedProjects(locale));
}
export function getProjectMedia(project: ProjectRecord, locale: Locale): LocalMedia[] {
  return project.assets.map(({ src, width, height, alt, caption }) => ({ src, width, height, alt: alt[locale], caption: caption[locale] }));
}
export function getPortrait(locale: Locale): LocalMedia | null {
  const portrait = profile.portrait;
  if (!portrait?.publicationApproved) return null;
  if (!routing.locales.every((locale) => portrait.alt[locale]?.trim())) throw new Error("[portfolio media] Missing localized portrait alt text");
  assertLocalMedia(portrait.src, portrait.width, portrait.height, "/images/profile/");
  return { src: portrait.src, width: portrait.width, height: portrait.height, alt: portrait.alt[locale], caption: "" };
}
