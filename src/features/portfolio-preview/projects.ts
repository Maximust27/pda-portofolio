import { notFound } from "next/navigation";
import { projectCatalog } from "@/content/projects/catalog";
import { validateProjects } from "@/content/projects";

// Internal-only data access. Public pages must use the published selectors.
export function getPreviewProjects() {
  if (process.env.NODE_ENV !== "development") notFound();
  validateProjects(projectCatalog);
  return projectCatalog.filter((project) => project.placement === "home");
}

export function getPreviewProject(slug: string) {
  const project = getPreviewProjects().find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}
