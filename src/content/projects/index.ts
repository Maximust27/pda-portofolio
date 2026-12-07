import { localeCodes, type Locale } from "../../i18n/locales";
import { projectCatalog, type ProjectRecord } from "./catalog";

export type { ProjectCopy, ProjectRecord } from "./catalog";

function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`[project catalog] ${message}`);
}

function isHttpsUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateProjects(records: readonly ProjectRecord[]) {
  const slugs = new Set<string>();
  const published = records.filter((project) => project.status === "published");
  for (const project of records) {
    const { slug } = project;
    invariant(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug), `invalid slug: ${slug}`);
    invariant(!slugs.has(slug), `duplicate slug: ${slug}`);
    slugs.add(slug);
    invariant(/^[a-f0-9]{40}$/.test(project.revision), `missing evidence revision: ${slug}`);
    invariant(isHttpsUrl(project.repositoryUrl), `invalid repository URL: ${slug}`);
    invariant(!project.demoUrl || isHttpsUrl(project.demoUrl), `invalid demo URL: ${slug}`);
    invariant(project.evidence.length > 0 && project.evidence.every((item) => isHttpsUrl(item.url)), `missing source evidence: ${slug}`);
    invariant(project.assetCandidates.every((item) => isHttpsUrl(item.sourceUrl)), `invalid asset candidate: ${slug}`);
    invariant(project.stack.length > 0 && new Set(project.stack).size === project.stack.length, `invalid stack: ${slug}`);
    invariant(!project.score || Object.values(project.score).every((value) => Number.isInteger(value) && value >= 0 && value <= 5), `invalid score: ${slug}`);
    for (const locale of localeCodes) {
      const copy = project.copy[locale];
      invariant(copy && [copy.summary, copy.problem, copy.solution, copy.engineering, copy.limitations].every((text) => text.trim().length > 0), `missing copy: ${slug}/${locale}`);
    }
    invariant(new Set(project.publishedLocales).size === project.publishedLocales.length && project.publishedLocales.every((locale) => localeCodes.includes(locale)), `invalid published locales: ${slug}`);
    invariant(new Set(project.translationReviewedLocales).size === project.translationReviewedLocales.length && project.translationReviewedLocales.every((locale) => localeCodes.includes(locale)), `invalid reviewed locales: ${slug}`);
    for (const asset of project.assets) {
      invariant(asset.src.startsWith("/images/projects/") && !asset.src.includes("..") && !asset.src.includes("\\") && !asset.src.includes("?") && !asset.src.includes("#"), `unapproved asset path: ${slug}`);
      invariant(Number.isInteger(asset.width) && asset.width > 0 && Number.isInteger(asset.height) && asset.height > 0 && asset.publicationApproved, `invalid asset: ${slug}`);
      invariant(localeCodes.every((locale) => asset.alt[locale]?.trim() && asset.caption[locale]?.trim()), `missing localized asset description: ${slug}`);
    }
    if (project.status !== "published") {
      invariant(!project.featured && !project.selected && project.publishedLocales.length === 0, `draft/archive exposed: ${slug}`);
      continue;
    }
    invariant(project.evidenceReviewed && project.publicationApproved && project.contributionConfirmed && project.role?.trim(), `missing publication approval or contribution: ${slug}`);
    invariant(project.publishedLocales.length > 0 && project.publishedLocales.every((locale) => project.translationReviewedLocales.includes(locale)), `unreviewed publication locale: ${slug}`);
    invariant(project.assets.length > 0, `missing approved media: ${slug}`);
    invariant(!project.featured || project.selected, `featured project is not selected: ${slug}`);
  }
  if (published.length > 0) {
    invariant(published.filter((project) => project.featured).length === 1, "exactly one featured published project required");
    const selected = published.filter((project) => project.selected);
    invariant(selected.length <= 5 && new Set(selected.map((project) => project.problemGroup)).size === selected.length, "Home selection exceeds five or repeats a problem group");
  }
}

// Fail closed when invalid content is loaded. File validation is separate.
validateProjects(projectCatalog);

// No draft records or unapproved assets may be passed to public page components.
export function selectPublishedProjects(records: readonly ProjectRecord[], locale: Locale) {
  return records.filter(project => project.status === "published" && project.publishedLocales.includes(locale));
}
export function getPublishedProjects(locale: Locale) {
  return selectPublishedProjects(projectCatalog, locale);
}
export function getReviewProjects() {
  if (process.env.NODE_ENV !== "development") throw new Error("[project catalog] Review data is development-only");
  return projectCatalog.filter(project => project.placement === "home");
}
export function getSelectedProjects(locale: Locale) {
  return getPublishedProjects(locale).filter((project) => project.selected);
}
export function getFeaturedProject(locale: Locale) {
  return getSelectedProjects(locale).find((project) => project.featured);
}
export function getPublishedProject(locale: Locale, slug: string) {
  return getPublishedProjects(locale).find((project) => project.slug === slug);
}
export function getPublishedProjectParams() {
  return localeCodes.flatMap((locale) => getPublishedProjects(locale).map(({ slug }) => ({ locale, slug })));
}
