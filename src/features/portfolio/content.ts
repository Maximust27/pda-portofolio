import { statSync, realpathSync } from "node:fs";
import { resolve, sep } from "node:path";
import { notFound } from "next/navigation";
import { getPublishedProjects, getSelectedProjects, type ProjectRecord } from "@/content/projects";
import { profile } from "@/content/profile";
import { getPreviewProjects } from "@/features/portfolio-preview/projects";
import { routing, type Locale } from "@/i18n/routing";
import type { LocalizedPath } from "@/i18n/paths";

export type LocalMedia = { src: string; width: number; height: number; alt: string; caption: string };
export const isInternalReview = () => process.env.NODE_ENV === "development";

// Fail closed on missing files or links leaving public/. Dimensions and
// sanitization are checked when approved derivatives are prepared.
function assertLocalMedia(src: string, width: number, height: number, prefix: string) {
  if (!src.startsWith(prefix) || !/^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg|avif)$/.test(src) ||
      !Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) {
    throw new Error(`[portfolio media] Invalid approved asset: ${src}`);
  }
  const root = realpathSync(resolve(process.cwd(), "public"));
  const file = realpathSync(resolve(root, src.slice(1)));
  if (!file.startsWith(root + sep) || !statSync(file).isFile()) throw new Error(`[portfolio media] Invalid local file: ${src}`);
}

function verifyAssets(projects: readonly ProjectRecord[]) {
  projects.forEach((project) => project.assets.forEach((asset) => assertLocalMedia(asset.src, asset.width, asset.height, "/images/projects/")));
  return projects;
}

export function getPortfolioProjects(locale: Locale) {
  return verifyAssets(isInternalReview() ? getPreviewProjects() : getPublishedProjects(locale));
}
export function getHomeProjects(locale: Locale) {
  return verifyAssets(isInternalReview() ? getPreviewProjects() : getSelectedProjects(locale));
}
export function getPortfolioProject(locale: Locale, slug: string) {
  const project = getPortfolioProjects(locale).find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}
export function projectPath(slug: string): LocalizedPath {
  return `/work/${slug}`;
}
export function projectLocalePaths(slug: string): Record<Locale, LocalizedPath> {
  return Object.fromEntries(routing.locales.map((locale) => {
    const entries = getPortfolioProjects(locale);
    return [locale, entries.some((project) => project.slug === slug) ? projectPath(slug) : entries.length ? "/work" : "/"];
  })) as Record<Locale, LocalizedPath>;
}
export function workLocalePaths(): Record<Locale, LocalizedPath> {
  return Object.fromEntries(routing.locales.map((locale) => [locale, getPortfolioProjects(locale).length ? "/work" : "/"])) as Record<Locale, LocalizedPath>;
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
