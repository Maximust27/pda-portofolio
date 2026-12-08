import type { Locale } from "./locales";

export function localizedPath(locale: Locale) {
  return `/${locale}`;
}

export function sectionIds({ hasWork, hasCareer }: { hasWork: boolean; hasCareer: boolean }) {
  const ids: ("work" | "about" | "experience" | "contact")[] = [];
  if (hasWork) ids.push("work");
  ids.push("about");
  if (hasCareer) ids.push("experience");
  ids.push("contact");
  return ids;
}

export const projectId = (slug: string) => `project-${slug}`;
export const projectAnchor = (slug: string) => `#${projectId(slug)}`;
