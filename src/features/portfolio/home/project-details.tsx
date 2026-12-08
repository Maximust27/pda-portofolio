import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ProjectRecord } from "@/content/projects";
import type { LocalMedia } from "@/content/media-types";
import type { Locale } from "@/i18n/routing";

// Server-rendered, native disclosure: no modal, separate route or client state.
export async function ProjectDetails({ project, locale, media, review }: {
  project: ProjectRecord; locale: Locale; media: readonly LocalMedia[]; review: boolean;
}) {
  const [p, t] = await Promise.all([
    getTranslations({ locale, namespace: "prototype" }),
    getTranslations({ locale, namespace: "pages" }),
  ]);
  const copy = project.copy[locale];
  const chapters = [
    ...(project.contributionConfirmed && project.role
      ? [{ title: t("projectRole"), body: project.role }]
      : review ? [{ title: p("contribution"), body: p("contributionBody") }] : []),
    { title: p("engineering"), body: copy.engineering },
    { title: p("limitations"), body: copy.limitations },
  ];
  return (
    <details className="pda-case-disclosure">
      <summary className="pda-case-summary type-control">{t("caseStudy")}<ChevronDown aria-hidden="true" /></summary>
      <div className="pda-case-content pda-stack" data-gap="loose">
        {chapters.map(chapter => <div key={chapter.title} className="pda-stack" data-gap="tight">
          <h4 className="type-label">{chapter.title}</h4>
          <p className="type-body">{chapter.body}</p>
        </div>)}
        <div className="pda-stack" data-gap="tight">
          <h4 className="type-label">{p("evidence")}</h4>
          <ul className="pda-evidence-list pda-stack" data-gap="tight">
            {project.evidence.map(item => <li key={item.path}><a className="pda-link type-small" href={item.url}>{item.path}</a></li>)}
          </ul>
          <a className="pda-deck-link pda-link type-control" href={project.repositoryUrl}>{p("source")}<ArrowUpRight aria-hidden="true" /></a>
        </div>
        {media.length > 0 && <div className="pda-stack" data-gap="tight">
          <h4 className="type-label">{t("gallery")}</h4>
          {media.map(asset => <figure className="pda-case-image" key={asset.src}>
            <Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} sizes="(max-width: 767px) 90vw, 40vw" />
            <figcaption className="type-caption text-secondary-text">{asset.caption}</figcaption>
          </figure>)}
        </div>}
      </div>
    </details>
  );
}
