import { ArrowUpRight } from "lucide-react";
import { Stack } from "@/components/layout/primitives";
import type { ProjectRecord } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

export function ProjectIndex({ projects, locale, featuredHref, caseLabel, sourceLabel }: {
  projects: readonly ProjectRecord[];
  locale: Locale;
  featuredHref: string;
  caseLabel: string;
  sourceLabel: string;
}) {
  return (
    <ol className="pda-project-index">
      {projects.map((project, index) => {
        const featured = project.featureCandidate;
        const href = featured ? featuredHref : project.repositoryUrl;
        return (
          <li key={project.slug}>
            <a href={href} className="pda-project-row pda-transition">
              <span className="type-code text-secondary-text">{String(index + 1).padStart(2, "0")}</span>
              <Stack gap="tight" className="pda-project-row-copy">
                <h3 className="type-h2">{project.title}</h3>
                <p className="type-small text-secondary-text">{project.copy[locale].summary}</p>
              </Stack>
              <span className="pda-project-row-stack type-caption text-secondary-text">{project.stack.slice(1, 4).join(" / ")}</span>
              <span className="pda-project-row-action type-control">
                <span>{featured ? caseLabel : sourceLabel}</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
